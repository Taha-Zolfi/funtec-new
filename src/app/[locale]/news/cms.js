import { publicLink } from '../../../lib/utils.js'
import sanitizeHtml from 'sanitize-html'

// Pasted Word content contains inline styles, empty paragraphs, and sometimes
// a second page title. Keep editorial markup but use the journal's typography.
const plain = (html) =>
  sanitizeHtml(html || '', { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()

export function prepareStory(content, title = '') {
  const toc = []
  const clean = sanitizeHtml(content || '', {
    allowedTags: [...sanitizeHtml.defaults.allowedTags, 'img', 'video', 'source', 'audio', 'track'],
    allowedAttributes: {
      a: ['href', 'title'],
      img: ['src', 'alt', 'width', 'height', 'loading'],
      video: ['controls', 'src', 'poster', 'preload'],
      source: ['src', 'type'],
      track: ['src', 'srclang', 'kind', 'label'],
      audio: ['controls', 'src'],
      th: ['colspan', 'rowspan', 'scope'],
      td: ['colspan', 'rowspan'],
    },
    transformTags: {
      a: (tagName, attribs) => ({ tagName, attribs: { ...attribs, href: publicLink(attribs.href) } }),
      main: 'div',
      article: 'div',
      nav: 'div',
      aside: 'div',
      img: sanitizeHtml.simpleTransform('img', { loading: 'lazy' }),
      video: sanitizeHtml.simpleTransform('video', { controls: '', preload: 'none' }),
    },
    allowProtocolRelative: false,
  })
    .replace(/<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, '')
    .replace(/^\s*<h1>(.*?)<\/h1>/s, (original, heading) => {
      // Only remove a pasted copy of the headline. Keep other section titles.
      const text = plain(heading)
      const headline = plain(title)
      return text === headline || (text.length > 40 && text.slice(0, 40) === headline.slice(0, 40)) ? '' : original
    })
    .replace(/<(\/?)h1>/g, '<$1h2>')
    .replace(/<table>/g, '<div class="table-scroll"><table>')
    .replace(/<\/table>/g, '</table></div>')
    .replace(/<(h[23])>(.*?)<\/\1>/gs, (match, tag, body) => {
      const title = plain(body)
      if (!title) return ''
      const id = 'heading-' + toc.length
      toc.push({ id, title, tag })
      return '<' + tag + ' id="' + id + '">' + body + '</' + tag + '>'
    })
  return {
    html: clean,
    toc: toc.some((item) => item.tag === 'h2') ? toc.filter((item) => item.tag === 'h2') : toc,
    text: plain(clean.replace(/<\//g, ' </')),
  }
}

export function description(text) {
  const value = plain(text)
  if (value.length < 161) return value
  const short = value.slice(0, 157).replace(/\s+\S*$/, '')
  return short.replace(/[،؛.]+$/, '') + '…'
}
