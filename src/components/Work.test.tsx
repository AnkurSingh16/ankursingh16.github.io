import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { site } from '../content/site';
import { makeContent } from '../test/fixtures';
import Work from './Work';

describe('Work', () => {
  it('shows each project and channel with its links', () => {
    render(<Work items={site.work} />);
    const game = screen.getByRole('article', { name: 'Oi! My Lunch' });
    expect(within(game).getByRole('link', { name: 'Play the game: Oi! My Lunch' })).toHaveAttribute(
      'href',
      'https://ankursingh16.github.io/oi-my-lunch/',
    );
    const elsemetric = screen.getByRole('article', { name: 'Elsemetric' });
    expect(within(elsemetric).getByText('Creator')).toBeInTheDocument();
    expect(within(elsemetric).getByRole('link', { name: 'Watch on YouTube: Elsemetric' })).toBeInTheDocument();
    expect(within(elsemetric).getByRole('link', { name: 'Follow on Instagram: Elsemetric' })).toBeInTheDocument();
  });

  it('gives every link its own name, so two "See the code" links can be told apart', () => {
    render(<Work items={site.work} />);
    const names = screen.getAllByRole('link').map((link) => link.getAttribute('aria-label') ?? link.textContent);
    expect(new Set(names).size).toBe(names.length);
  });

  it('hides the section and its nav link while there is nothing in it', () => {
    render(<App content={makeContent({ work: [] })} />);
    expect(screen.queryByRole('heading', { name: 'Things I make' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Things I make' })).not.toBeInTheDocument();
  });
});
