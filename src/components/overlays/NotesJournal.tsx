import { useEffect, useRef, useState } from 'react'
import { NOTES, PRODUCT_COVER, PRODUCTS, type NotePiece } from '../../data/notes'
import { useStore } from '../../store'
import CloseButton from './CloseButton'
import './notes.css'

type Selection = { kind: 'note'; id: string } | { kind: 'table' }

function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={index}>{part.slice(2, -2)}</strong>
    }
    return <span key={index}>{part.replaceAll('**', '')}</span>
  })
}

function NoteBody({ pieces }: { pieces: NotePiece[] }) {
  return (
    <>
      {pieces.map((piece, index) => {
        if (piece.kind === 'h') {
          return (
            <h4 key={index} className="nj__h">
              <Rich text={piece.text} />
            </h4>
          )
        }
        if (piece.kind === 'li') {
          return (
            <p key={index} className="nj__li">
              <Rich text={piece.text} />
            </p>
          )
        }
        if (piece.kind === 'img') {
          return (
            <figure key={index} className="nj__figure">
              <img
                src={piece.src}
                alt={piece.alt}
                onError={(event) => {
                  event.currentTarget.closest('figure')?.setAttribute('hidden', '')
                }}
              />
            </figure>
          )
        }
        return (
          <p key={index}>
            <Rich text={piece.text} />
          </p>
        )
      })}
    </>
  )
}

function ProductTable() {
  return (
    <div className="nj__tableWrap">
      <table className="nj__table">
        <thead>
          <tr>
            <th>名称</th>
            <th>领域</th>
            <th>受众</th>
            <th>核心功能</th>
            <th>解决的痛点</th>
            <th>一句话总结</th>
          </tr>
        </thead>
        <tbody>
          {PRODUCTS.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.domain.join('、')}</td>
              <td>{item.audience.join('、')}</td>
              <td>
                <Rich text={item.feature} />
              </td>
              <td>
                <Rich text={item.pain} />
              </td>
              <td>
                <Rich text={item.summary} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * 左边是画，点开后右边滚动阅读对应笔记。
 * 产品灵感保持原来的一整张表，不拆成单张卡片。
 */
export default function NotesJournal() {
  const closeOverlay = useStore((s) => s.closeOverlay)
  const [selection, setSelection] = useState<Selection>({ kind: 'note', id: NOTES[0].id })
  const pageRef = useRef<HTMLElement>(null)
  const note = selection.kind === 'note' ? NOTES.find((item) => item.id === selection.id) : undefined

  useEffect(() => {
    pageRef.current?.scrollTo({ top: 0 })
  }, [selection])

  return (
    <div className="wv nj">
      <button type="button" className="wv__back" onClick={() => closeOverlay()}>
        <span>←</span> 返回
      </button>
      <CloseButton />
      <aside className="nj__rail" aria-label="画册">
        <p className="nj__brand">AI产品追踪笔记</p>
        <div className="nj__prints">
          {NOTES.map((item) => {
            const on = selection.kind === 'note' && selection.id === item.id
            return (
              <button
                key={item.id}
                type="button"
                className="nj__print"
                data-on={on ? '' : undefined}
                onClick={() => setSelection({ kind: 'note', id: item.id })}
              >
                <span className="nj__mat">
                  {item.cover ? (
                    <img src={item.cover} alt="" />
                  ) : (
                    <span className="nj__paper" style={{ background: item.wash }}>
                      <em>{item.kicker}</em>
                      <strong>
                        {item.emoji ? `${item.emoji} ` : ''}
                        {item.title}
                      </strong>
                    </span>
                  )}
                </span>
                <b>{item.title}</b>
                {item.date && <i>{item.date}</i>}
              </button>
            )
          })}
          <button
            type="button"
            className="nj__print"
            data-on={selection.kind === 'table' ? '' : undefined}
            onClick={() => setSelection({ kind: 'table' })}
          >
            <span className="nj__mat">
              <img src={PRODUCT_COVER} alt="" />
            </span>
            <b>产品灵感</b>
            <i>整张表</i>
          </button>
        </div>
      </aside>
      <article ref={pageRef} className="nj__page" aria-live="polite">
        {note && (
          <>
            <p className="nj__kicker">{note.kicker}</p>
            <h3 className="nj__title">
              {note.emoji ? `${note.emoji} ` : ''}
              {note.title}
            </h3>
            {note.date && <p className="nj__date">{note.date}</p>}
            <NoteBody pieces={note.pieces} />
          </>
        )}
        {selection.kind === 'table' && (
          <>
            <p className="nj__kicker">TABLE</p>
            <h3 className="nj__title">产品灵感</h3>
            <ProductTable />
          </>
        )}
      </article>
    </div>
  )
}
