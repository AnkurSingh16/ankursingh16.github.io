import type { Work as WorkItem } from '../content/types';
import ClipPlayer from './ClipPlayer';

export default function Work({ items }: { items: WorkItem[] }) {
  const projects = items.filter((item) => item.kind === 'project');
  const channels = items.filter((item) => item.kind === 'channel');
  return (
    <section className="make" id="make" aria-labelledby="make-title">
      <div className="wrap">
        <h2 id="make-title">Things I make</h2>
        <p className="lede">I still like building things myself. Here is what I make outside client work.</p>
        {projects.map((item) => (
          <WorkArticle key={item.id} item={item} />
        ))}
        {channels.length > 0 && (
          <div className="channels">
            {channels.map((item) => (
              <WorkArticle key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function WorkArticle({ item }: { item: WorkItem }) {
  const headingId = `make-${item.id}`;
  const wide = item.kind === 'project' && item.clip.width > item.clip.height;
  return (
    <article className={`make-item make-item--${item.kind}${wide ? ' make-item--wide' : ''}`} aria-labelledby={headingId}>
      <ClipPlayer clip={item.clip} name={item.title} />
      <div className="make-text">
        <h3 id={headingId}>{item.title}</h3>
        {item.role && <p className="make-role">{item.role}</p>}
        <p>{item.description}</p>
        <ul className="make-links">
          {item.links.map((link, index) => (
            <li key={link.url}>
              <a
                className={index === 0 ? 'btn btn-light' : 'make-link'}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label}: ${item.title}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
