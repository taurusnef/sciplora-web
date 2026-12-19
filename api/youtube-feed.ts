import { env } from 'node:process';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { YouTubeFeedVideo } from '../src/data/youtubeFeed.ts';
import {
  isValidYouTubeChannelId,
  parseYouTubeAtomFeed,
} from '../src/data/youtubeFeed.ts';

const CHANNEL_HANDLE = env.YOUTUBE_CHANNEL_HANDLE || 'SciPlora';
const CACHE_CONTROL = 'public, s-maxage=900, stale-while-revalidate=3600';
const REQUEST_TIMEOUT_MS = 10_000;

interface YouTubeChannelsResponse {
  items?: Array<{
    contentDetails?: {
      relatedPlaylists?: {
        uploads?: string;
      };
    };
  }>;
}

interface YouTubePlaylistItemsResponse {
  items?: Array<{
    snippet?: {
      title?: string;
      publishedAt?: string;
      resourceId?: {
        videoId?: string;
      };
    };
    contentDetails?: {
      videoId?: string;
      videoPublishedAt?: string;
    };
  }>;
}

async function resolveChannelId(handle: string): Promise<string> {
  const response = await fetch(`https://www.youtube.com/@${encodeURIComponent(handle)}`, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; SciPloraWebsite/1.0)',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Unable to resolve the YouTube channel (HTTP ${response.status}).`);
  }

  const html = await response.text();
  const patterns = [
    /"externalId"\s*:\s*"(UC[A-Za-z0-9_-]{22})"/,
    /"channelId"\s*:\s*"(UC[A-Za-z0-9_-]{22})"/,
    /itemprop=["']channelId["']\s+content=["'](UC[A-Za-z0-9_-]{22})["']/i,
    /youtube\.com\/channel\/(UC[A-Za-z0-9_-]{22})/i,
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1] && isValidYouTubeChannelId(match[1])) {
      return match[1];
    }
  }

  throw new Error('YouTube did not expose a channel ID for the configured handle.');
}

async function fetchYouTubeDataApiVideos(
  channelId: string,
  apiKey: string
): Promise<YouTubeFeedVideo[]> {
  const channelsUrl = new URL('https://www.googleapis.com/youtube/v3/channels');
  channelsUrl.searchParams.set('part', 'contentDetails');
  channelsUrl.searchParams.set('id', channelId);
  channelsUrl.searchParams.set('key', apiKey);

  const channelsResponse = await fetch(channelsUrl, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!channelsResponse.ok) {
    const details = (await channelsResponse.text()).slice(0, 400);
    throw new Error(`YouTube Data API channels.list returned HTTP ${channelsResponse.status}.${details ? ` ${details}` : ''}`);
  }

  const channelsData = await channelsResponse.json() as YouTubeChannelsResponse;
  const uploadsPlaylistId = channelsData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;

  if (!uploadsPlaylistId) {
    throw new Error('YouTube Data API did not return an uploads playlist for this channel.');
  }

  const playlistUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
  playlistUrl.searchParams.set('part', 'snippet,contentDetails');
  playlistUrl.searchParams.set('playlistId', uploadsPlaylistId);
  playlistUrl.searchParams.set('maxResults', '15');
  playlistUrl.searchParams.set('key', apiKey);

  const playlistResponse = await fetch(playlistUrl, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!playlistResponse.ok) {
    const details = (await playlistResponse.text()).slice(0, 400);
    throw new Error(`YouTube Data API playlistItems.list returned HTTP ${playlistResponse.status}.${details ? ` ${details}` : ''}`);
  }

  const playlistData = await playlistResponse.json() as YouTubePlaylistItemsResponse;

  return (playlistData.items ?? []).flatMap((item) => {
    const videoId = item.snippet?.resourceId?.videoId ?? item.contentDetails?.videoId;
    const title = item.snippet?.title?.trim();
    const publishedAt = item.contentDetails?.videoPublishedAt ?? item.snippet?.publishedAt;

    if (
      !videoId ||
      !/^[A-Za-z0-9_-]{11}$/.test(videoId) ||
      !title ||
      !publishedAt ||
      !Number.isFinite(Date.parse(publishedAt))
    ) {
      return [];
    }

    return [{
      videoId,
      title,
      publishedAt,
      url: `https://www.youtube.com/watch?v=${videoId}`,
    }];
  });
}

async function fetchRssVideos(channelId: string): Promise<YouTubeFeedVideo[]> {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;
  const retryDelays = [0, 500, 1500];
  let lastError: Error | null = null;

  for (const delay of retryDelays) {
    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }

    try {
      const response = await fetch(feedUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          Accept: 'application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!response.ok) {
        throw new Error(`YouTube RSS returned HTTP ${response.status}.`);
      }

      const xml = await response.text();
      const videos = parseYouTubeAtomFeed(xml).slice(0, 15);

      if (videos.length === 0) {
        throw new Error('YouTube RSS returned no valid video entries.');
      }

      return videos;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error('Unknown YouTube RSS error.');
      // Retry transient server errors such as 500 and 503, but do not retry
      // malformed feed responses indefinitely.
      if (!/HTTP (429|5\d\d)/.test(lastError.message) && !/fetch failed|timeout/i.test(lastError.message)) {
        break;
      }
    }
  }

  throw lastError ?? new Error('Unable to retrieve the YouTube RSS feed.');
}

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse
): Promise<void> {
  if (request.method !== 'GET') {
    response.statusCode = 405;
    response.setHeader('Allow', 'GET');
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.end(JSON.stringify({ error: 'Method not allowed.' }));
    return;
  }

  try {
    const configuredId = env.YOUTUBE_CHANNEL_ID?.trim();
    const channelId = configuredId && isValidYouTubeChannelId(configuredId)
      ? configuredId
      : await resolveChannelId(CHANNEL_HANDLE);

    const apiKey = env.YOUTUBE_API_KEY?.trim();
    const videos = apiKey
      ? await fetchYouTubeDataApiVideos(channelId, apiKey)
      : await fetchRssVideos(channelId);

    response.statusCode = 200;
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.setHeader('Cache-Control', CACHE_CONTROL);
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.end(JSON.stringify({
      videos,
      source: apiKey ? 'youtube-data-api' : 'youtube-rss',
      checkedAt: new Date().toISOString(),
    }));
  } catch (error) {
    console.error('[SciPlora YouTube feed]', error);
    response.statusCode = 502;
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.end(JSON.stringify({
      error: 'Video terbaru belum dapat dimuat. Silakan coba lagi.',
    }));
  }
}
