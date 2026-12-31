import type { FeatureCollection, Point } from 'geojson'
import type { Map } from 'maplibre-gl'
import type { AdministrativeData } from '@/lib/administrative-boundaries'
import { MAP_STOPS } from '@/lib/sacred-map-data'

const lines = 'administrative-boundaries'
const labels = 'administrative-labels'
const clearance = 'administrative-marker-clearance'
const markerAreas: FeatureCollection<Point, { index: number }> = {
  type: 'FeatureCollection',
  features: MAP_STOPS.map((stop, index) => ({
    type: 'Feature', geometry: { type: 'Point', coordinates: stop.center }, properties: { index },
  })),
}

export function addAdministrativeLayers(map: Map, data: AdministrativeData) {
  if (!map.getSource(lines)) map.addSource(lines, { type: 'geojson', data: data.lines, tolerance: 0 })
  if (!map.getSource(labels)) map.addSource(labels, { type: 'geojson', data: data.labels })
  if (!map.getSource(clearance)) map.addSource(clearance, { type: 'geojson', data: markerAreas })
  if (!map.hasImage(clearance)) map.addImage(clearance, { width: 36, height: 36, data: new Uint8Array(36 * 36 * 4) })
  if (!map.getLayer(lines)) map.addLayer({
    id: lines, type: 'line', source: lines,
    layout: { 'line-join': 'round', 'line-cap': 'round' },
    paint: {
      'line-color': '#ead8af',
      'line-opacity': ['interpolate', ['linear'], ['zoom'], 2, 0.35, 7, 0.62],
      'line-width': ['interpolate', ['linear'], ['zoom'], 2, 0.55, 8, 1.2],
    },
  }, 'trail-glow')
  if (!map.getLayer(labels)) map.addLayer({
    id: labels, type: 'symbol', source: labels, minzoom: 4,
    filter: ['step', ['zoom'], ['<=', ['get', 'minZoom'], 4],
      5, ['<=', ['get', 'minZoom'], 5], 6, ['<=', ['get', 'minZoom'], 6], 7, true],
    layout: {
      'text-field': ['get', 'name'],
      'text-font': ['sans-serif'],
      'text-size': ['interpolate', ['linear'], ['zoom'], 4, 11, 8, 14],
      'text-padding': 4,
      'text-max-width': 15,
      'symbol-sort-key': ['get', 'minZoom'],
    },
    paint: { 'text-color': '#f1e3c5', 'text-opacity': 0.92, 'text-halo-color': '#151711', 'text-halo-width': 1.25 },
  }, 'trail-glow')
  // MapLibre places higher symbol layers first. Reserve space for the HTML markers.
  if (!map.getLayer(clearance)) map.addLayer({
    id: clearance, type: 'symbol', source: clearance,
    layout: { 'icon-image': clearance, 'icon-overlap': 'always', 'icon-padding': 2 },
  }, 'trail-glow')
}

export function updateAdministrativeMarkerClearance(map: Map, lastMarker: number) {
  if (map.getLayer(clearance)) map.setFilter(clearance, ['<=', ['get', 'index'], lastMarker])
}
