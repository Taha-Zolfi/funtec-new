import { createHash } from 'node:crypto'
import { features } from './custom/features.js'

// The published copies are Word-style HTML. Match only those snapshots, ignoring
// incidental whitespace. An editor can still replace any field independently.
const fingerprint = (text) => createHash('sha256').update(text.replace(/\s/g, '')).digest('hex')

export const featureFor = (locale, slug) => locale === 'fa' && features.find((item) => item.slug === slug)

export function featureSummary(feature, item) {
  const { original, title, excerpt, image } = feature
  return {
    title: !item || item.title.trim() === original.title ? title : item.title,
    excerpt: !item || fingerprint(item.excerpt || '') === original.excerpt ? excerpt : item.excerpt,
    image: !item || item.image === original.image ? image : item.image,
  }
}

export function usesOriginalBody(feature, story) {
  return (
    !story ||
    (!story.toc.length &&
      !/<(?:a|img|video|audio)\b/i.test(story.html) &&
      fingerprint(story.text) === feature.original.body)
  )
}
