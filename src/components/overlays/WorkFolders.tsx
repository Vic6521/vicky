import { lazy, Suspense } from 'react'
import { useStore, type WorkView } from '../../store'
import CloseButton from './CloseButton'
import GlassFolder from './GlassFolder'
import './overlay.css'

/** 项目作品：纸艺单页，三个项目各自成页。 */
const ProjectGallery = lazy(() => import('../work/foldwild/FoldwildStudio'))
const AwardsGallery = lazy(() => import('./AwardsGallery'))
const VideoList = lazy(() => import('../work/VideoList'))
const WebsiteCarousel = lazy(() => import('../work/WebsiteCarousel'))

export default function WorkFolders() {
  const workView = useStore((s) => s.workView)
  const setWorkView = useStore((s) => s.setWorkView)

  if (workView) {
    return (
      <Suspense fallback={<div className="wv wv--loading" />}>
        {workView === 'design' && <ProjectGallery />}
        {workView === 'photograph' && <AwardsGallery nested />}
        {workView === 'video' && <VideoList />}
        {workView === 'website' && <WebsiteCarousel />}
      </Suspense>
    )
  }

  return (
    <div className="ov">
      <CloseButton />
      <GlassFolder onOpen={() => setWorkView('design' as WorkView)} />
    </div>
  )
}
