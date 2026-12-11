import { PHOTOS } from '../../data/content'
import BackToFolders from '../work/BackToFolders'
import CloseButton from './CloseButton'
import './awards.css'

/**
 * 获奖情况。每张奖状只出现一次，按原图比例完整放进视口，打开就能同时看见全部。
 * `nested` 时从作品文件夹进来，左上角返回文件夹；否则是奖杯热点自己的浮层。
 */
export default function AwardsGallery({ nested = false }: { nested?: boolean }) {
  const wide = PHOTOS.filter((photo) => !photo.tall)
  const tall = PHOTOS.filter((photo) => photo.tall)

  return (
    <div className="wv aw">
      {nested ? <BackToFolders /> : <CloseButton />}
      <h3 className="aw__heading">获奖情况</h3>
      <div className="aw__board">
        <div className="aw__wide">
          {wide.map((photo) => (
            <figure key={photo.src} className="aw__card">
              <img src={photo.src} alt={photo.alt} />
            </figure>
          ))}
        </div>
        <div className="aw__tall">
          {tall.map((photo) => (
            <figure key={photo.src} className="aw__card">
              <img src={photo.src} alt={photo.alt} />
            </figure>
          ))}
        </div>
      </div>
    </div>
  )
}
