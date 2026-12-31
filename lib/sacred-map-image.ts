export const MAP_POPUP_IMAGE_WIDTHS = [224, 448, 640]

export function popupImageSources(slug: string) {
  return {
    sizes: '(max-width: 670px) 194px, 266px',
    srcSet: MAP_POPUP_IMAGE_WIDTHS.map(width => `/map/illustration/${slug}/${width} ${width}w`).join(', '),
  }
}
