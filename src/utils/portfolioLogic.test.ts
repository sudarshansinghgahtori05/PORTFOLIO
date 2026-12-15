import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARCHIVE_PROJECTS,
  PINTEREST_ACCOUNTS,
  SOCIAL_CHANNELS,
  VIDEO_SHOWCASE_ITEMS,
} from '../data/portfolioData';
import {
  buildBriefMailtoHref,
  buildBriefSummaryText,
  filterArchiveProjects,
  filterVideoShowcase,
  getSocialChannelById,
  hasBriefErrors,
  mergeUniqueSelections,
  toggleSelection,
  validateProjectBrief,
} from './portfolioLogic';

test('archive filtering separates websites and virtual labs accurately', () => {
  const all = filterArchiveProjects(ARCHIVE_PROJECTS, 'all', '');
  const websites = filterArchiveProjects(ARCHIVE_PROJECTS, 'websites', '');
  const labs = filterArchiveProjects(ARCHIVE_PROJECTS, 'labs', '');

  assert.equal(all.length, 13);
  assert.equal(websites.length, 9);
  assert.equal(labs.length, 4);
});

test('archive search query matches titles and metadata case-insensitively', () => {
  const heerResults = filterArchiveProjects(ARCHIVE_PROJECTS, 'all', 'heer');
  assert.equal(heerResults.length, 1);
  assert.equal(heerResults[0].title, 'Heer — The Wedding Store');

  const physicsLabs = filterArchiveProjects(ARCHIVE_PROJECTS, 'labs', 'bernoulli');
  assert.equal(physicsLabs.length, 2);

  const emptySearch = filterArchiveProjects(ARCHIVE_PROJECTS, 'websites', 'nonexistent-xyz');
  assert.equal(emptySearch.length, 0);
});

test('video showcase filters Reels, Shorts, and Brand edits accurately', () => {
  assert.equal(filterVideoShowcase(VIDEO_SHOWCASE_ITEMS, 'all').length, 3);
  assert.equal(filterVideoShowcase(VIDEO_SHOWCASE_ITEMS, 'reels').length, 1);
  assert.equal(filterVideoShowcase(VIDEO_SHOWCASE_ITEMS, 'shorts').length, 1);
  assert.equal(filterVideoShowcase(VIDEO_SHOWCASE_ITEMS, 'brand').length, 1);
});

test('Pinterest accounts preserve both exact user-supplied profile URLs', () => {
  assert.equal(PINTEREST_ACCOUNTS.length, 2);
  assert.equal(PINTEREST_ACCOUNTS[0].url, 'https://in.pinterest.com/gahtori0383/');
  assert.equal(PINTEREST_ACCOUNTS[1].url, 'https://www.pinterest.com/sudarshansinghgahtori0010/');

  const pinterestChannel = getSocialChannelById(SOCIAL_CHANNELS, 'pinterest');
  assert.equal(pinterestChannel.id, 'pinterest');
  assert.equal(pinterestChannel.externalLinks?.length, 2);
});

test('selection toggling and merging behave without duplicates', () => {
  const added = toggleSelection([], 'Instagram Handling');
  assert.deepEqual(added, ['Instagram Handling']);

  const removed = toggleSelection(added, 'Instagram Handling');
  assert.deepEqual(removed, []);

  const merged = mergeUniqueSelections(['Instagram Handling'], [
    'Instagram Handling',
    'Reels & Shorts Video Editing',
  ]);
  assert.deepEqual(merged, ['Instagram Handling', 'Reels & Shorts Video Editing']);
});

test('project brief validation rejects empty or malformed fields and passes valid briefs', () => {
  const emptyErrors = validateProjectBrief({
    name: '',
    email: 'invalid-email',
    services: [],
    timeline: 'Within 2 weeks',
    details: 'Too short',
  });
  assert.equal(hasBriefErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.services);
  assert.ok(emptyErrors.details);

  const validInput = {
    name: 'Aarav Mehta',
    email: 'aarav@studio.in',
    services: ['Instagram Handling', 'Reels & Shorts Video Editing'],
    timeline: 'Starting next week',
    details: 'Looking for monthly Instagram management plus 12 edited Reels per month.',
  };
  const validErrors = validateProjectBrief(validInput);
  assert.equal(hasBriefErrors(validErrors), false);

  const summary = buildBriefSummaryText(validInput);
  assert.match(summary, /Aarav Mehta/);
  assert.match(summary, /Instagram Handling, Reels & Shorts Video Editing/);

  const mailto = buildBriefMailtoHref('sudarshansinghgahtori05@gmail.com', validInput);
  assert.ok(mailto.startsWith('mailto:sudarshansinghgahtori05@gmail.com?subject='));
  assert.ok(mailto.includes('Instagram%20Handling'));
});
