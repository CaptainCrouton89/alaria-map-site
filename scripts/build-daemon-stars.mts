/**
 * Writes src/lib/surround/daemonStars.json: one star for each living daemon that the codex ties
 * to a place on the map. "Stars are usually located above places of importance to the daemon who
 * claims them" (plane-time-and-seasons).
 *
 * The place is, in order: one that worships the daemon directly; else the home of a people who
 * worship it, preferring a home the daemon's own entry names, then one shared by the most of its
 * peoples. Daemons with no such place get no star.
 *
 * Run after changing daemon or worship entries: node scripts/build-daemon-stars.mts
 */
import * as fs from 'fs';
import * as path from 'path';
import matter from 'gray-matter';

const REPO = path.resolve(import.meta.dirname, '..');
const ENTITIES = path.join(REPO, 'content/codex/entities');

type Relation = { rel: string; kind: string; target: string };
type Place = { id: string; name: string; coordinates: [number, number]; zoomLevel: number };

const places = new Map<string, Place>(
  JSON.parse(fs.readFileSync(path.join(REPO, 'public/locations.json'), 'utf8')).map((l: Place) => [l.id, l]),
);
const entities = fs.readdirSync(ENTITIES).filter((f) => f.endsWith('.md')).sort().map((f) => {
  const { data, content } = matter(fs.readFileSync(path.join(ENTITIES, f), 'utf8'));
  return {
    id: String(data.id),
    name: String(data.name),
    type: data.entityType as string,
    relations: (data.relations ?? []) as Relation[],
    lore: content.split('<!-- author-notes')[0],
  };
});

const worshippers = new Map<string, string[]>();
const homes = new Map<string, string[]>();
const push = (map: Map<string, string[]>, key: string, value: string) => map.set(key, [...(map.get(key) ?? []), value]);
for (const { id, relations } of entities) {
  for (const { kind, target } of relations) {
    if (kind === 'worships') push(worshippers, String(target), id);
    if (kind === 'inhabitedBy' && places.has(id)) push(homes, String(target), id);
  }
}

const stars = entities.flatMap((daemon) => {
  if (daemon.type !== 'daemon' || /Cohort: *dead/i.test(daemon.lore)) return [];
  const faithful = worshippers.get(daemon.id) ?? [];
  const direct = faithful.filter((id) => places.has(id));
  const candidates = direct.length ? direct : faithful.flatMap((id) => homes.get(id) ?? []);
  if (!candidates.length) return [];
  const score = (id: string) => {
    const { name, zoomLevel } = places.get(id)!;
    const shared = candidates.filter((c) => c === id).length;
    return (daemon.lore.includes(name) ? 100 : 0) + shared * 10 - zoomLevel;
  };
  const place = places.get([...candidates].sort((a, b) => score(b) - score(a))[0])!;
  return [{ id: daemon.id, daemon: daemon.name, place: place.name.replace(/ \(.*\)$/, ''), x: place.coordinates[0], y: place.coordinates[1] }];
});

fs.writeFileSync(path.join(REPO, 'src/lib/surround/daemonStars.json'), `[\n${stars.map((s) => `  ${JSON.stringify(s)}`).join(',\n')}\n]\n`);
console.log(`${stars.length} daemon stars`);
