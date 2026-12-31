import { useEffect, useRef, useState } from 'react';

interface HeaderProps {
  name: string;
  showWork: boolean;
  showMake: boolean;
}

export default function Header({ name, showWork, showMake }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap">
        <a className="wordmark" href="#top">
          {name}
        </a>
        <button
          ref={menuButton}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav
          id="site-nav"
          className={open ? 'site-nav site-nav--open' : 'site-nav'}
          aria-label="Main"
          onClick={(event) => {
            if ((event.target as Element).closest('a')) setOpen(false);
          }}
        >
          {showWork && <a href="#work">Work with me</a>}
          {showMake && <a href="#make">Things I make</a>}
          <a href="#background">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#writing">Writing</a>
          <a className="btn btn-primary btn-sm" href="#contact">
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  );
}
