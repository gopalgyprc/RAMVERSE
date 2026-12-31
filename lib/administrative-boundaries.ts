import type { Feature, FeatureCollection, MultiLineString, Point } from 'geojson'

export const BOUNDARY_FOLDER = '/geography/administrative'
const files = ['india.geojson', 'sri-lanka.geojson']

export type BoundaryLine = Feature<MultiLineString, Record<string, never>>
export type BoundaryLabel = Feature<Point, { name: string; minZoom: number }>
export type AdministrativeData = {
  lines: FeatureCollection<MultiLineString, BoundaryLine['properties']>
  labels: FeatureCollection<Point, BoundaryLabel['properties']>
}

export function combineBoundaries(collections: { features: (BoundaryLine | BoundaryLabel)[] }[]): AdministrativeData {
  const features = collections.flatMap(collection => collection.features)
  const lines = features.filter((feature): feature is BoundaryLine => feature.geometry.type === 'MultiLineString')
  const labels = features.filter((feature): feature is BoundaryLabel => feature.geometry.type === 'Point')
  return {
    lines: { type: 'FeatureCollection', features: lines },
    labels: { type: 'FeatureCollection', features: labels },
  }
}

let pending: Promise<AdministrativeData> | undefined
export function loadAdministrativeBoundaries() {
  pending ??= Promise.all(files.map(async file => {
    const response = await fetch(`${BOUNDARY_FOLDER}/${file}`)
    if (!response.ok) throw Error(`Could not load ${file}`)
    return response.json()
  })).then(combineBoundaries).catch(error => {
    pending = undefined
    throw error
  })
  return pending
}
