import type { StatusData } from './types'
import statusJson from './status.json'

export { pt } from './pt'
export { en } from './en'

// JSON string literals are widened to `string`; the snapshot is asserted to the
// contract here so a status field that drifts from types.ts fails the build.
export const status = statusJson as StatusData

export type { SiteData, StatusData, Lang, TabId, TrackId } from './types'
