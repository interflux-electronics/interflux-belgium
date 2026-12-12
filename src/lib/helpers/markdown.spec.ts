import { describe, it, expect } from 'vitest';
import { markdown } from './markdown.ts';

describe('markdown links', () => {
  it('keeps the destination when the label contains parentheses', () => {
    const html = markdown('[EN 61190-1-1(2002)](https://webstore.iec.ch/en/publication/4806)');

    expect(html).toBe(
      '<p class="p"><a href="https://webstore.iec.ch/en/publication/4806" target="_blank" rel="noopener noreferrer">EN 61190-1-1(2002)</a></p>'
    );
  });
});
