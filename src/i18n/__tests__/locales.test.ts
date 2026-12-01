import { describe, it, expect } from 'vitest';
import { localeFromPathname, localizedAlternates, localizedPath, unlocalizedPath } from '../locales';

describe('localizedPath', () => {
  it('keeps English at the root', () => {
    expect(localizedPath('en', '/')).toBe('/');
    expect(localizedPath('en', '/blog')).toBe('/blog');
  });

  it('puts Russian under /ru', () => {
    expect(localizedPath('ru', '/')).toBe('/ru');
    expect(localizedPath('ru', '/blog/two-sum')).toBe('/ru/blog/two-sum');
  });
});

describe('localeFromPathname', () => {
  it('reads the language from the prefix', () => {
    expect(localeFromPathname('/ru')).toBe('ru');
    expect(localeFromPathname('/ru/projects')).toBe('ru');
  });

  it('falls back to English', () => {
    expect(localeFromPathname('/')).toBe('en');
    expect(localeFromPathname('/projects')).toBe('en');
    expect(localeFromPathname('/rust-post')).toBe('en');
  });
});

describe('unlocalizedPath', () => {
  it('drops the language prefix', () => {
    expect(unlocalizedPath('/ru')).toBe('/');
    expect(unlocalizedPath('/ru/projects/meetbell')).toBe('/projects/meetbell');
    expect(unlocalizedPath('/blog')).toBe('/blog');
  });
});

describe('localizedAlternates', () => {
  it('lists the page in every language', () => {
    expect(localizedAlternates('ru', '/blog')).toEqual({
      canonical: '/ru/blog',
      languages: { en: '/blog', ru: '/ru/blog', 'x-default': '/blog' },
    });
  });
});
