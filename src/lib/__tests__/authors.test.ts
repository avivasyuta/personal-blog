import { describe, it, expect } from 'vitest';
import { getAuthor } from '../authors';

describe('getAuthor', () => {
  it('resolves a known author id', () => {
    expect(getAuthor('denis-kolpakov')).toEqual({
      name: 'Denis Kolpakov',
      url: 'https://www.linkedin.com/in/tifongod/',
    });
  });

  it('falls back to the blog owner when the id is missing', () => {
    expect(getAuthor(undefined).name).toBe('Aleksei Ivasiuta');
  });

  it('falls back to the blog owner for an unknown id', () => {
    expect(getAuthor('someone-else').name).toBe('Aleksei Ivasiuta');
  });
});
