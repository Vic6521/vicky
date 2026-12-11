import { useEffect } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import backPanel from '../../assets/glass-folder/back-panel.svg'
import frontGlass from '../../assets/glass-folder/front-glass.svg'
import starOutline from '../../assets/glass-folder/star.svg'
import clickPulse from '../../assets/glass-folder/click-pulse.svg'
import cursor from '../../assets/glass-folder/cursor.svg'
import stickerStar from '../../assets/glass-folder/sticker-star.png'
import stickerMushroom from '../../assets/glass-folder/sticker-mushroom.png'
import stickerBadge from '../../assets/glass-folder/sticker-90s.png'
import './glass-folder.css'

export default function GlassFolder({ onOpen }: { onOpen: () => void }) {
  const reduced = useReducedMotion()

  useEffect(() => {
    const id = 'gf-fonts'
    if (!document.getElementById(id)) {
      const link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href =
        'https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=DM+Mono&family=Inter:wght@400;600&display=swap'
      document.head.appendChild(link)
    }
    for (const src of ['/foldwild/s1.webp', '/foldwild/s2.webp', '/foldwild/s3.webp', '/foldwild/s4.webp', '/foldwild/s5.webp']) {
      const img = new Image()
      img.src = src
    }
  }, [])

  return (
    <div className={reduced ? 'gf-stage is-still' : 'gf-stage'}>
      <div className="gf-world">
        <button type="button" className="gf-folder" aria-label="项目作品" onClick={onOpen}>
          <img className="gf-back" src={backPanel} alt="" />
          <div className="gf-clip">
            <div className="gf-file gf-file--1">
              <img src="/mine/spectra.jpg" alt="" />
              <p className="gf-file__name">Spectra</p>
              <p className="gf-file__meta">论文光谱</p>
            </div>
            <div className="gf-file gf-file--2">
              <img src="/mine/tutu.webp" alt="" />
              <p className="gf-file__name">兔小萌</p>
              <p className="gf-file__meta">产品策划</p>
            </div>
            <div className="gf-file gf-file--3">
              <img src="/mine/helix.jpg" alt="" />
              <p className="gf-file__name">Helix</p>
              <p className="gf-file__meta">学习规划</p>
            </div>
          </div>
          <div className="gf-frost" />
          <img className="gf-glass" src={frontGlass} alt="" />
          <div className="gf-label">
            <p>Works</p>
            <span>2026</span>
          </div>
          <div className="gf-stickers">
            <img className="gf-star-outline" src={starOutline} alt="" />
            <img className="gf-sticker gf-sticker--star" src={stickerStar} alt="" />
            <span className="gf-sticker gf-sticker--mushroom">
              <img src={stickerMushroom} alt="" />
            </span>
            <span className="gf-sticker gf-sticker--badge">
              <img src={stickerBadge} alt="" />
            </span>
          </div>
        </button>
        <img className="gf-pulse" src={clickPulse} alt="" />
        <img className="gf-cursor" src={cursor} alt="" />
      </div>
    </div>
  )
}
