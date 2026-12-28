import { createContext, useContext } from 'react'

export const Language = createContext(null)
export const useLang = () => useContext(Language)

// Adapt the site's image and link components to the single local document.
export default function LocalElement({ href, src, alt, fill, priority, sizes, ...props }) {
  if (href) {
    const route = href.startsWith('/map?stop=') ? '#map/' + href.split('=')[1] : href.replace('/map/', '#place/')
    return <a href={route} {...props} />
  }
  if (!offlineImages[src]) throw Error('Missing image ' + src)
  return <img src={offlineImages[src]} alt={alt} {...props} style={fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%' } : undefined} />
}
