// From Uiverse.io by ashif_6672 - https://uiverse.io/ashif_6672/rare-bat-68
// MIT License, Copyright (c) ashif_6672 (Ashif)
import './uv-soft.css'

export default function UvSoftCard() {
  return (
    <div className="uv-soft">
      <svg className="uv-soft__filter" aria-hidden="true">
        <filter id="uv-soft-noise">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.9"
            numOctaves="2"
            seed="1"
            stitchTiles="stitch"
            result="turbulence"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="turbulence"
            scale="30"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div className="uv-soft__card" />
      <div className="uv-soft__title">
        Less
        <br />
        but better
      </div>
      <div className="uv-soft__desc">
        Everything you need,
        <br />
        nothing more.
      </div>
    </div>
  )
}
