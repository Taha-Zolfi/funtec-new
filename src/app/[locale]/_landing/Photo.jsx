import Image from 'next/image'
import { cache } from 'react'
import sharp from 'sharp'

// Only generate tiny previews for bundled photographs during server rendering.
// The full image still goes through Next's original srcset and quality settings.
const preview = cache(async (src) => {
  if (!/^\/[\w-]+\.(webp|jpg|png)$/.test(src)) return
  try {
    const data = await sharp(process.cwd() + '/public' + src)
      .resize(10, 10, { fit: 'inside' })
      .webp()
      .toBuffer()
    return 'data:image/webp;base64,' + data.toString('base64')
  } catch {
    // Missing and newly uploaded images should still use the standard loader.
    return undefined
  }
})

export default async function Photo({ src, alt, ...props }) {
  const blurDataURL = await preview(src)
  return <Image {...props} src={src} alt={alt} placeholder={blurDataURL ? 'blur' : 'empty'} blurDataURL={blurDataURL} />
}
