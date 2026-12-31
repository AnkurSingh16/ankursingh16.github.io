import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Clip } from '../content/types';
import ClipPlayer from './ClipPlayer';

const clip: Clip = {
  src: '/media/game.mp4',
  poster: '/media/game.jpg',
  width: 540,
  height: 960,
  description: 'A runner on a train roof',
  caption: 'Recorded in the game',
};

let show: (onScreen: boolean) => void;

function stubBrowser({ still = false } = {}) {
  vi.stubGlobal('matchMedia', () => ({ matches: still }));
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: (entries: unknown[]) => void) {
        show = (onScreen) => act(() => callback([{ isIntersecting: onScreen, intersectionRatio: onScreen ? 1 : 0 }]));
      }
      observe() {}
      disconnect() {}
    },
  );
}

beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (this: HTMLMediaElement) {
    this.dispatchEvent(new Event('play'));
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (this: HTMLMediaElement) {
    this.dispatchEvent(new Event('pause'));
  });
  return () => vi.restoreAllMocks();
});

describe('ClipPlayer', () => {
  it('downloads nothing up front, is silent, and describes the clip', () => {
    stubBrowser();
    render(<ClipPlayer clip={clip} name="Game" />);
    const video = screen.getByLabelText<HTMLVideoElement>(clip.description);
    expect(video).toHaveAttribute('preload', 'none');
    expect(video.muted).toBe(true);
    expect(screen.getByText(clip.caption)).toBeInTheDocument();
  });

  it('plays only while it is on screen', () => {
    stubBrowser();
    render(<ClipPlayer clip={clip} name="Game" />);
    expect(screen.getByRole('button', { name: 'Play the Game clip' })).toBeInTheDocument();
    show(true);
    expect(screen.getByRole('button', { name: 'Pause the Game clip' })).toBeInTheDocument();
    show(false);
    expect(screen.getByRole('button', { name: 'Play the Game clip' })).toBeInTheDocument();
  });

  it('stays paused after someone pauses it, even when scrolled back to', async () => {
    stubBrowser();
    render(<ClipPlayer clip={clip} name="Game" />);
    show(true);
    await userEvent.click(screen.getByRole('button', { name: 'Pause the Game clip' }));
    show(false);
    show(true);
    expect(screen.getByRole('button', { name: 'Play the Game clip' })).toBeInTheDocument();
  });

  it('waits for a click when the person prefers less motion', async () => {
    stubBrowser({ still: true });
    render(<ClipPlayer clip={clip} name="Game" />);
    show(true);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Play the Game clip' }));
    expect(screen.getByRole('button', { name: 'Pause the Game clip' })).toBeInTheDocument();
  });

  it('links the caption to the film when there is one', () => {
    stubBrowser();
    render(<ClipPlayer clip={{ ...clip, captionUrl: 'https://example.com/film' }} name="Game" />);
    expect(screen.getByRole('link', { name: clip.caption })).toHaveAttribute('href', 'https://example.com/film');
  });
});
