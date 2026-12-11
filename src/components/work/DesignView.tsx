import { PROJECTS } from '../../data/content'
import BackToFolders from './BackToFolders'
import './design.css'

/** SELECTED WORK › PROJECT —— 三个项目案例，沿用原来的滚动阅读 */
export default function DesignView() {
  return (
    <div className="wv case-view">
      <BackToFolders />
      <div className="case-view__scroll">
        <div className="case-list">
          {PROJECTS.map((project) => (
            <article key={project.no} className="case">
              <header className="case__head">
                <p className="case__no">{project.no}</p>
                <p className="case__kicker">{project.kicker}</p>
                <h2 className="case__title">{project.title}</h2>
                {project.href && (
                  <a className="case__link" href={project.href} target="_blank" rel="noreferrer">
                    {project.hrefLabel ?? '打开链接'} ↗
                  </a>
                )}
              </header>

              <div className="case__media">
                {project.media.map((item) =>
                  item.kind === 'video' ? (
                    <video
                      key={item.src}
                      src={item.src}
                      aria-label={item.alt}
                      controls
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img key={item.src} src={item.src} alt={item.alt} />
                  ),
                )}
              </div>

              <p className="case__summary">{project.summary}</p>
              <ul className="case__points">
                {project.highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <ul className="case__tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
