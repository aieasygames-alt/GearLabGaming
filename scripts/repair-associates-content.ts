import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { normalizePurchaseLinks } from '../src/affiliate'
import { correctPublicContent } from '../src/content-corrections'
import { COLLECTIONS } from '../src/constants'

const apply = process.argv.includes('--apply')
const snapshotIndex = process.argv.indexOf('--snapshot')
const snapshot = snapshotIndex >= 0 ? process.argv[snapshotIndex + 1] : undefined
if (snapshotIndex >= 0 && !snapshot) throw new Error('--snapshot requires a JSON file')
if (snapshot && apply) throw new Error('Offline snapshots cannot be applied to a remote database')
const directory = `.wrangler/seo-backups/associates-${Date.now()}`
mkdirSync(directory, { recursive: true })
const query = `SELECT id, collection_id, slug, title, data, updated_at FROM content WHERE collection_id IN ('${COLLECTIONS.products}', '${COLLECTIONS.articles}')`
function queryRemote(command: string): any[] {
  const output = execFileSync('npx', ['wrangler', 'd1', 'execute', 'DB', '--env', 'production', '--remote', '--command', command, '--json'], { encoding: 'utf8' })
  return JSON.parse(output.slice(output.indexOf('[')))[0].results
}
const rows: any[] = snapshot ? JSON.parse(readFileSync(snapshot, 'utf8')) : queryRemote(query)
writeFileSync(`${directory}/before.json`, JSON.stringify(rows, null, 2))
const quote = (value: unknown) => `'${String(value).replaceAll("'", "''")}'`
const changes = rows.flatMap(row => {
  const data = typeof row.data === 'string' ? JSON.parse(row.data) : row.data
  const corrected = correctPublicContent({ slug: row.slug, title: row.title, data })
  if (row.collection_id === COLLECTIONS.products) {
    corrected.data.affiliateLinks = normalizePurchaseLinks(corrected.data.affiliateLinks, corrected.slug)
  }
  if (corrected.slug === row.slug && corrected.title === row.title && JSON.stringify(corrected.data) === JSON.stringify(data)) return []
  if (corrected.slug !== row.slug && rows.some(other => other.id !== row.id && other.slug === corrected.slug && other.collection_id === row.collection_id)) throw new Error(`Slug collision: ${corrected.slug}`)
  return [{ row, slug: corrected.slug, title: corrected.title, data: JSON.stringify(corrected.data) }]
})
writeFileSync(`${directory}/planned.json`, JSON.stringify(changes, null, 2))
console.log(`${changes.length} content records need correction. Backup and plan: ${directory}`)
if (!apply) {
  console.log('PREVIEW ONLY. No remote writes. Review planned.json before using --apply.')
  process.exit(0)
}
// Each write uses the full original data as well as the timestamp; stop on concurrent edits.
for (const change of changes) {
  const { row } = change
  const current = queryRemote(`SELECT slug, data, title, updated_at FROM content WHERE id=${quote(row.id)}`)[0]
  if (!current || current.slug !== row.slug || current.data !== row.data || current.title !== row.title || current.updated_at !== row.updated_at) {
    throw new Error(`Concurrent edit detected: ${row.slug}; stopped. Earlier verified writes, if any, remain applied.`)
  }
  if (change.slug !== row.slug && queryRemote(`SELECT id FROM content WHERE collection_id=${quote(row.collection_id)} AND slug=${quote(change.slug)}`).length) throw new Error(`Remote slug collision: ${change.slug}`)
  const sql = `UPDATE content SET slug=${quote(change.slug)}, title=${quote(change.title)}, data=${quote(change.data)}, updated_at=${Math.floor(Date.now() / 1000)} WHERE id=${quote(row.id)} AND slug=${quote(row.slug)} AND title=${quote(row.title)} AND data=${quote(row.data)} AND updated_at=${Number(row.updated_at)}`
  writeFileSync(`${directory}/${row.id.replace(/[^a-zA-Z0-9_-]/g, '_')}.sql`, sql)
  queryRemote(sql)
  const verified = queryRemote(`SELECT slug, title, data FROM content WHERE id=${quote(row.id)}`)[0]
  if (verified?.slug !== change.slug || verified?.title !== change.title || verified?.data !== change.data) throw new Error(`Read-back mismatch: ${row.slug}`)
  console.log(`Verified: ${row.slug}`)
}
console.log('All planned updates verified. No price history records were deleted.')
