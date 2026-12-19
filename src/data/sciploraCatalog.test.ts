import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCIPLORA_EPISODES,
  SCIPLORA_PLAYLISTS,
  SCIPLORA_SOCIAL_LINKS,
  buildPlaylistEmbedUrl,
  buildVideoEmbedUrl,
  filterEpisodes,
  validateWebExportUrl,
} from './sciploraCatalog';

test('catalog contains real SciPlora playlists, episodes, and social links', () => {
  assert.equal(SCIPLORA_PLAYLISTS.length, 4);
  assert.ok(SCIPLORA_EPISODES.length >= 25);
  const socialById = Object.fromEntries(SCIPLORA_SOCIAL_LINKS.map((s) => [s.id, s.url]));
  assert.equal(socialById.youtube, 'https://www.youtube.com/@SciPlora');
  assert.equal(socialById.instagram, 'https://www.instagram.com/sci.plora/');
  assert.equal(socialById.tiktok, 'https://www.tiktok.com/@sciplora');
  assert.equal(socialById.facebook, 'https://www.facebook.com/profile.php?id=61596518292975');
});

test('filterEpisodes filters by topic and bilingual search query', () => {
  const skyOnly = filterEpisodes(SCIPLORA_EPISODES, 'Space & Sky', '');
  assert.ok(skyOnly.length > 0);
  assert.ok(skyOnly.every((e) => e.topic === 'Space & Sky'));

  const rainbow = filterEpisodes(SCIPLORA_EPISODES, 'All', 'pelangi');
  assert.equal(rainbow.length, 1);
  assert.equal(rainbow[0].videoId, 'I0DbgSHS4is');

  const englishMatch = filterEpisodes(SCIPLORA_EPISODES, 'All', 'dinosaur');
  assert.equal(englishMatch.length, 1);
  assert.equal(englishMatch[0].videoId, 'virnwO5S14c');
});

test('embed URL builders generate clean YouTube embed links', () => {
  assert.equal(
    buildPlaylistEmbedUrl('PLdSTzQAnGqKw'),
    'https://www.youtube.com/embed/videoseries?list=PLdSTzQAnGqKw&rel=0&modestbranding=1'
  );
  assert.equal(
    buildVideoEmbedUrl('7HY22txAOaI'),
    'https://www.youtube.com/embed/7HY22txAOaI?autoplay=1&rel=0&modestbranding=1'
  );
});

test('validateWebExportUrl accepts relative build paths and https URLs, rejects empty/unsafe', () => {
  assert.equal(validateWebExportUrl('./game/index.html').valid, true);
  assert.equal(validateWebExportUrl('/sciplora-game/index.html').valid, true);
  assert.equal(validateWebExportUrl('https://itch.io/embed/12345').valid, true);
  assert.equal(validateWebExportUrl('   ').valid, false);
  assert.equal(validateWebExportUrl('javascript:alert(1)').valid, false);
});
