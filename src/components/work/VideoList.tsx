import { useEffect, useRef } from 'react'
import { VIDEOS } from '../../data/content'
import BackToFolders from './BackToFolders'
import { releaseImages } from './imageSources'
import './video.css'

/** SELECTED WORK › VIDEO 影像作品 */
export default function VideoList() {
  const rootRef = useRef<HTMLDivElement>(null)

  // 关闭栏目时断开封面图引用
  useEffect(() => {
    const root = rootRef.current
    return () => releaseImages(root)
  }, [])

  return (
    <div ref={rootRef} className="wv vl">
      <BackToFolders />
      <div className="vl__scroll">
        <div className="vl__inner">
          {VIDEOS.map((v) => (
            <article key={v.no} className="vl__item">
              <div className="vl__meta">
                <span className="vl__no">{v.no} ·</span>
                <h2 className="vl__title">{v.en}</h2>
                <p className="vl__cn">{v.cn}</p>
                <p className="vl__desc">{v.desc}</p>
              </div>
              <div className="vl__cover">
                <video
                  src={v.src}
                  aria-label={`${v.cn} 影像`}
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              </div>
            </article>
          ))}
          <div className="vl__end">— END —</div>
        </div>
      </div>
    </div>
  )
}
