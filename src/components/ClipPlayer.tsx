import { useEffect, useRef, useState } from 'react';
import type { Clip } from '../content/types';
import { prefersStill, useOnScreen } from '../lib/motion';

/**
 * A silent loop that plays only while it is on screen. Nothing downloads until then, it never
 * starts by itself for people who asked for less motion or data, and it can always be paused.
 */
export default function ClipPlayer({ clip, name }: { clip: Clip; name: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [wanted, setWanted] = useState(() => !prefersStill());
  const [playing, setPlaying] = useState(false);
  const onScreen = useOnScreen(video, 0.35);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (wanted && onScreen) {
      // Browsers may refuse, for example in low power mode. The still image and button remain.
      element.play()?.catch(() => {});
    } else {
      element.pause();
    }
  }, [wanted, onScreen]);

  function toggle() {
    const element = video.current;
    if (!element) return;
    if (playing) {
      setWanted(false);
    } else {
      setWanted(true);
      element.play()?.catch(() => {});
    }
  }

  return (
    <figure className="clip">
      <div className="clip-frame" style={{ aspectRatio: `${clip.width} / ${clip.height}` }}>
        <video
          ref={video}
          src={clip.src}
          poster={clip.poster}
          width={clip.width}
          height={clip.height}
          aria-label={clip.description}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <button type="button" className="clip-toggle" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} the ${name} clip`}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>
      </div>
      <figcaption>
        {clip.captionUrl ? (
          <>
            From{' '}
            <a href={clip.captionUrl} target="_blank" rel="noopener noreferrer">
              {clip.caption}
            </a>
          </>
        ) : (
          clip.caption
        )}
      </figcaption>
    </figure>
  );
}
