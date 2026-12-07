import type { CoreInfoData, StatusData } from './types'
import statusJson from './status.json'
import coreInfoJson from './core-info.json'

export { pt } from './pt'
export { en } from './en'

// JSON string literals are widened to `string`; the snapshots are asserted to
// the contract here so a field that drifts from types.ts fails the build.
export const status = statusJson as StatusData
export const coreInfo = coreInfoJson as CoreInfoData

export type { SiteData, StatusData, CoreInfoData, Lang, TabId, TrackId } from './types'
