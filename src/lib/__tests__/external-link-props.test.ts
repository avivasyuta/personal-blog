import { describe, it, expect } from 'vitest';
import { externalLinkProps } from '../utils';

describe('externalLinkProps', () => {
  it('opens a link to another site in a new tab', () => {
    expect(externalLinkProps('https://booply.ivasiuta.dev')).toEqual({ target: '_blank', rel: 'noopener' });
  });

  it('keeps a link within the site in the same tab', () => {
    expect(externalLinkProps('/projects/meetbell')).toEqual({});
  });
});
