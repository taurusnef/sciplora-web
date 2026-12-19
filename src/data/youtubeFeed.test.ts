import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidYouTubeChannelId,
  parseYouTubeAtomFeed,
} from './youtubeFeed';

test('parses latest YouTube uploads from an Atom feed', () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <feed xmlns="http://www.w3.org/2005/Atom" xmlns:yt="http://www.youtube.com/xml/schemas/2015">
      <entry>
        <yt:videoId>7HY22txAOaI</yt:videoId>
        <title>Kenapa Warna &amp; Cahaya?</title>
        <published>2026-12-19T08:00:00+00:00</published>
      </entry>
      <entry>
        <yt:videoId>I0DbgSHS4is</yt:videoId>
        <title>Bagaimana Pelangi Terbentuk?</title>
        <published>2026-12-18T08:00:00+00:00</published>
      </entry>
    </feed>`;

  assert.deepEqual(parseYouTubeAtomFeed(xml), [
    {
      videoId: '7HY22txAOaI',
      title: 'Kenapa Warna & Cahaya?',
      publishedAt: '2026-12-19T08:00:00+00:00',
      url: 'https://www.youtube.com/watch?v=7HY22txAOaI',
    },
    {
      videoId: 'I0DbgSHS4is',
      title: 'Bagaimana Pelangi Terbentuk?',
      publishedAt: '2026-12-18T08:00:00+00:00',
      url: 'https://www.youtube.com/watch?v=I0DbgSHS4is',
    },
  ]);
});

test('ignores malformed entries and validates channel IDs', () => {
  const xml = `<feed>
    <entry><yt:videoId>not-a-video</yt:videoId><title>Broken</title><published>today</published></entry>
    <entry><yt:videoId>7HY22txAOaI</yt:videoId><title>Missing date</title></entry>
  </feed>`;

  assert.deepEqual(parseYouTubeAtomFeed(xml), []);
  assert.equal(isValidYouTubeChannelId('UC1234567890123456789012'), true);
  assert.equal(isValidYouTubeChannelId('SciPlora'), false);
});
