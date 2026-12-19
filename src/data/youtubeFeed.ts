export interface YouTubeFeedVideo {
  videoId: string;
  title: string;
  publishedAt: string;
  url: string;
}

function decodeXml(value: string): string {
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (entity, code: string) => {
    const lower = code.toLowerCase();

    if (lower === 'amp') return '&';
    if (lower === 'lt') return '<';
    if (lower === 'gt') return '>';
    if (lower === 'quot') return '"';
    if (lower === 'apos') return "'";

    const numeric = lower.startsWith('#x')
      ? Number.parseInt(lower.slice(2), 16)
      : Number.parseInt(lower.slice(1), 10);

    if (!Number.isFinite(numeric) || numeric < 0 || numeric > 0x10ffff) {
      return entity;
    }

    try {
      return String.fromCodePoint(numeric);
    } catch {
      return entity;
    }
  });
}

function readTag(entry: string, tagName: string): string {
  const escapedName = tagName.replace(/[.*+?^\${}()|[\]\\]/g, '\\$&');
  const match = entry.match(new RegExp(
    `<(?:[\\w-]+:)?${escapedName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/(?:[\\w-]+:)?${escapedName}\\s*>`,
    'i'
  ));

  return match ? decodeXml(match[1].trim()) : '';
}

export function parseYouTubeAtomFeed(xml: string): YouTubeFeedVideo[] {
  const entries = xml.match(/<entry\\b[^>]*>[\\s\\S]*?<\\/entry>/gi) ?? [];
  const videos: YouTubeFeedVideo[] = [];

  for (const entry of entries) {
    const videoId = readTag(entry, 'videoId');
    const title = readTag(entry, 'title');
    const publishedAt = readTag(entry, 'published') || readTag(entry, 'updated');

    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId) || !title || !Number.isFinite(Date.parse(publishedAt))) {
      continue;
    }

    videos.push({
      videoId,
      title,
      publishedAt,
      url: `https://www.youtube.com/watch?v=${videoId}`,
    });
  }

  return videos;
}

export function isValidYouTubeChannelId(value: string): boolean {
  return /^UC[A-Za-z0-9_-]{22}$/.test(value);
}
