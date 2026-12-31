import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { site } from './site';
import { TOPICS } from './types';

/** Every string anywhere in the content, with the path it was found at. */
function allStrings(value: unknown, path = 'site'): Array<[string, string]> {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, i) => allStrings(item, `${path}[${i}]`));
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([key, item]) => allStrings(item, `${path}.${key}`));
  return [];
}

describe('site content', () => {
  it('has no placeholder text left in it', () => {
    const placeholders = allStrings(site).filter(([, text]) => /\[[^\]]+\]|TODO|YOUR[ _-][A-Z]|[Ll]orem ipsum/.test(text));
    expect(placeholders).toEqual([]);
  });

  it('uses https for every web link', () => {
    const links = allStrings(site).filter(([path]) => /url|links\.(linkedin|medium|github|credly|youtube)$/i.test(path));
    expect(links.length).toBeGreaterThan(0);
    for (const [path, url] of links) {
      expect(url, path).toMatch(/^https:\/\//);
    }
  });

  it('gives every offer a unique id and a topic the contact form knows', () => {
    const ids = site.offers.map((offer) => offer.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const offer of site.offers) {
      expect(TOPICS).toContain(offer.topic);
    }
  });

  it('backs the drawn result with the same figures as the role highlights', () => {
    const highlights = site.roles.flatMap((role) => role.highlights).join(' ');
    expect(site.results?.statement).toContain(`more than ${site.results?.before} a month to near zero`);
    expect(highlights).toContain(`more than ${site.results?.before} a month to near zero`);
    expect(highlights).toContain('25+ engineers across 15 digital and identity platforms');
    expect(highlights).toContain('US$600K in vendor savings');
  });

  it('has a clip and still image on disk for every project and channel', () => {
    expect(site.work.length).toBeGreaterThan(0);
    for (const { clip, links } of site.work) {
      expect(existsSync(join(process.cwd(), 'public', clip.src)), clip.src).toBe(true);
      expect(existsSync(join(process.cwd(), 'public', clip.poster)), clip.poster).toBe(true);
      expect(links.length).toBeGreaterThan(0);
    }
  });

  it('has at least one offer switched on', () => {
    expect(site.offers.some((offer) => offer.enabled)).toBe(true);
  });

  it('keeps an offer with id "mentoring", which the hero button links to', () => {
    expect(site.offers.find((offer) => offer.id === 'mentoring')?.enabled).toBe(true);
  });
});
