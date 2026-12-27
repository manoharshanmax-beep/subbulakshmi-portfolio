// npm test: counts match the CV
import assert from 'node:assert'
import { createServer } from 'vite'
const s = await createServer({ server: { middlewareMode: true }, logLevel: 'error' })
const load = (m) => s.ssrLoadModule(`/src/data/${m}.js`)
const { publications: p } = await load('publications')
const { engagements: e, formatDate } = await load('engagements')
const d = await load('profile'); const { pages, groups } = await load('site')
assert.equal(p.filter((x) => x.ugc).length, 27)
assert.equal(p.filter((x) => !x.ugc).length, 19)
assert.equal(e.length, 67); e.forEach((x) => assert.ok(!formatDate(x.date).includes('Invalid'), x.date))
assert.equal(d.subjects.length, 12); assert.equal(d.books.length, 10); assert.equal(d.awards.length, 7)
Object.values(groups).forEach(([, , k]) => k.forEach((x) => assert.ok(pages[x], x)))
await s.close(); console.log('ok')
