/**
 * GitHub Pages 项目站挂在 /仓库名/ 下。源码里的资源都写成站点根路径
 * （/mine、/assets、/foldwild）。这里在请求发出前补上 base，本地 base 为 /
 * 时什么都不做。
 */
const raw = import.meta.env.BASE_URL
const prefix = !raw || raw === '/' ? '' : raw.replace(/\/$/, '')

function needs(pathname: string) {
  return pathname.startsWith('/') && !pathname.startsWith('//') && !pathname.startsWith(`${prefix}/`)
}

function rewrite(url: string) {
  if (!prefix) return url
  if (needs(url)) return prefix + url
  try {
    const parsed = new URL(url, window.location.origin)
    if (parsed.origin === window.location.origin && needs(parsed.pathname)) {
      return prefix + parsed.pathname + parsed.search + parsed.hash
    }
  } catch {
    /* 不是 URL */
  }
  return url
}

type SrcHost = { prototype: { src: string } }

function installSrc(Ctor: SrcHost) {
  const desc = Object.getOwnPropertyDescriptor(Ctor.prototype, 'src')
  if (!desc?.get || !desc.set) return
  Object.defineProperty(Ctor.prototype, 'src', {
    configurable: true,
    enumerable: desc.enumerable,
    get: desc.get,
    set(this: { src: string }, value: string) {
      desc.set!.call(this, typeof value === 'string' ? rewrite(value) : value)
    },
  })
}

if (prefix && !('__publicBase' in window)) {
  Object.defineProperty(window, '__publicBase', { value: prefix })

  const origFetch = window.fetch.bind(window)
  window.fetch = (input, init) => {
    if (typeof input === 'string') return origFetch(rewrite(input), init)
    if (input instanceof URL) return origFetch(rewrite(input.href), init)
    if (input instanceof Request) {
      const next = rewrite(input.url)
      if (next !== input.url) return origFetch(new Request(next, input), init)
    }
    return origFetch(input, init)
  }

  installSrc(HTMLImageElement)
  installSrc(HTMLVideoElement)
  installSrc(HTMLSourceElement)
  installSrc(HTMLAudioElement)

  const origOpen = XMLHttpRequest.prototype.open
  XMLHttpRequest.prototype.open = function (
    method: string,
    url: string | URL,
    async?: boolean,
    username?: string | null,
    password?: string | null,
  ) {
    const next = typeof url === 'string' ? rewrite(url) : rewrite(url.href)
    return origOpen.call(this, method, next, async ?? true, username, password)
  }

  const origSet = Element.prototype.setAttribute
  const assetEl = (el: Element) =>
    el instanceof HTMLImageElement ||
    el instanceof HTMLVideoElement ||
    el instanceof HTMLSourceElement ||
    el instanceof HTMLAudioElement ||
    el instanceof HTMLLinkElement
  Element.prototype.setAttribute = function (name: string, value: string) {
    if ((name === 'src' || name === 'href') && assetEl(this)) {
      return origSet.call(this, name, rewrite(value))
    }
    return origSet.call(this, name, value)
  }
}
