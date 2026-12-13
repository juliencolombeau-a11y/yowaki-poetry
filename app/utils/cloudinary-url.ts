export function cloudinaryImageUrl(url: string, width: number) {
  const marker = '/upload/'
  const markerIndex = url.indexOf(marker)
  if (markerIndex === -1) {
    return url
  }

  const base = url.slice(0, markerIndex + marker.length)
  const rest = url.slice(markerIndex + marker.length)
  return `${base}f_auto,q_auto,c_limit,w_${width}/${rest}`
}
