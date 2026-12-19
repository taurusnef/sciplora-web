import { env } from 'node:process';
import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  isValidYouTubeChannelId,
  parseYouTubeAtomFeed,
} from '../src/data/youtubeFeed.ts';

const CHANNEL_HANDLE = env.YOUTUBE_CHANNEL_HANDLE || 'SciPlora';
const CACHE_CONTROL = 'public, s-maxage=900, stale-while-revalidate=3600';

async function resolveChannelId(handle: string): Promise<string> {
  const response = await fetch(`https://www.youtube.com/@${encodeURIComponent(handle)}`, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; SciPloraWebsite/1.0)',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    signal: AbortSignal.timeout(10_000),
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

    const feedResponse = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; SciPloraWebsite/1.0)',
          Accept: 'application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
        },
        signal: AbortSignal.timeout(10_000),
      }
    );

    if (!feedResponse.ok) {
      throw new Error(`YouTube RSS returned HTTP ${feedResponse.status}.`);
    }

    const xml = await feedResponse.text();
    const videos = parseYouTubeAtomFeed(xml).slice(0, 15);

    response.statusCode = 200;
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.setHeader('Cache-Control', CACHE_CONTROL);
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.end(JSON.stringify({
      videos,
      source: 'youtube-rss',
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
