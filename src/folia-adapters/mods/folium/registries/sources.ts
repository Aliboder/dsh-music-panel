// 替身上游：src/mods/folium/registries/sources.ts
// 保留上游的定义校验。每份内置 bundle 只认领 mod.json 中的一个本地 id，
// 对外 id 由 DSH 装配时决定（例如 kugou → kugouLite）。
import { isFoliumText } from './sourceText'

export interface SourceManifest {
  folium: number
  id: string
  sources: { id: string }[]
}

export interface FoliumSourceDef {
  id: string
  capabilities: Record<string, unknown>
  [key: string]: unknown
}

/* The definition as a mod hands it: checked field by field, for it is a mod's JavaScript, whatever its types say. */
const checkDefinition = (value: unknown): FoliumSourceDef => {
    if (typeof value !== 'object' || value === null) throw new TypeError('sources.register requires a source definition');
    const def = value as Record<string, unknown>;
    if (typeof def.id !== 'string' || !def.id) throw new TypeError('sources.register: id must be the id of a source in mod.json');
    if (!isFoliumText(def.displayName)) throw new TypeError('sources.register: displayName must be a FoliumText');
    if (def.shortName !== undefined && !isFoliumText(def.shortName)) throw new TypeError('sources.register: shortName must be a FoliumText');
    if (typeof def.capabilities !== 'object' || def.capabilities === null) throw new TypeError('sources.register: capabilities must be an object');
    return value as FoliumSourceDef;
};

export function createSourceRegistration(manifest: SourceManifest) {
  if (manifest.folium !== 2 || manifest.sources.length !== 1 || !manifest.sources[0].id) {
    throw new Error('Expected one Folium 2 source in ' + manifest.id + '/mod.json')
  }
  const id = manifest.sources[0].id
  let definition: FoliumSourceDef | undefined
  return {
    register(definitions: unknown[]) {
      if (definition || definitions.length !== 1) throw new Error('Expected exactly one registration for ' + id)
      const def = checkDefinition(definitions[0])
      if (def.id !== id) throw new Error('Source id does not match ' + manifest.id + '/mod.json')
      if (!Object.keys(def.capabilities).length) throw new Error('No capabilities registered for ' + id)
      definition = def
    },
    registered() {
      if (!definition) throw new Error('No source registered for ' + id)
      return definition
    },
  }
}
