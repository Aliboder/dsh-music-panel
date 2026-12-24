// folia/src/utils/foliaIgnore.ts
var normalizePath = (value) => value.replace(/\\/g, "/").replace(/^\.\//, "").replace(/^\/+|\/+$/g, "");
var escapeRegexCharacter = (character) => /[\\^$.*+?()[\]{}|]/.test(character) ? `\\${character}` : character;
var compileGlobBody = (glob) => {
  let result = "";
  for (let index = 0; index < glob.length; index += 1) {
    const character = glob[index];
    if (character === "*") {
      if (glob[index + 1] === "*") {
        index += 1;
        if (glob[index + 1] === "/") {
          index += 1;
          result += "(?:.*/)?";
        } else {
          result += ".*";
        }
      } else {
        result += "[^/]*";
      }
      continue;
    }
    if (character === "?") {
      result += "[^/]";
      continue;
    }
    if (character === "[") {
      const closingIndex = glob.indexOf("]", index + 1);
      if (closingIndex > index + 1) {
        const rawClass = glob.slice(index + 1, closingIndex);
        const normalizedClass = rawClass.startsWith("!") ? `^${rawClass.slice(1)}` : rawClass;
        result += `[${normalizedClass.replace(/\\/g, "\\\\")}]`;
        index = closingIndex;
        continue;
      }
    }
    result += escapeRegexCharacter(character);
  }
  return result;
};
var parseRule = (sourceLine) => {
  let line = sourceLine.replace(/\r$/, "").trim();
  if (!line || line.startsWith("#")) return null;
  const escapedLeadingMarker = line.startsWith("\\#") || line.startsWith("\\!");
  if (escapedLeadingMarker) line = line.slice(1);
  const negated = !escapedLeadingMarker && line.startsWith("!");
  if (negated) line = line.slice(1);
  if (!line) return null;
  const directoryOnly = line.endsWith("/");
  if (directoryOnly) line = line.slice(0, -1);
  const anchored = line.startsWith("/");
  if (anchored) line = line.slice(1);
  const normalizedPattern = normalizePath(line);
  if (!normalizedPattern) return null;
  const patternHasSlash = normalizedPattern.includes("/");
  const body = compileGlobBody(normalizedPattern);
  const matcher = anchored || patternHasSlash ? new RegExp(`^${body}$`) : new RegExp(`(?:^|/)${body}$`);
  return { negated, directoryOnly, matcher };
};
var createFoliaIgnoreMatcher = (contents, baseDirectory = "") => {
  const rules = contents.replace(/^\uFEFF/, "").split("\n").map(parseRule).filter((rule) => Boolean(rule));
  const normalizedBaseDirectory = normalizePath(baseDirectory);
  const getDecision = (relativePath, isDirectory) => {
    const normalizedPath = normalizePath(relativePath);
    const localPath = normalizedBaseDirectory ? normalizedPath.startsWith(`${normalizedBaseDirectory}/`) ? normalizedPath.slice(normalizedBaseDirectory.length + 1) : normalizedPath === normalizedBaseDirectory ? "" : null : normalizedPath;
    if (!localPath) return null;
    let decision = null;
    for (const rule of rules) {
      if (rule.directoryOnly && !isDirectory) continue;
      if (rule.matcher.test(localPath)) decision = !rule.negated;
    }
    return decision;
  };
  return {
    ruleCount: rules.length,
    getDecision,
    isIgnored: (relativePath, isDirectory) => getDecision(relativePath, isDirectory) === true
  };
};
var isIgnoredByFoliaMatchers = (matchers, relativePath, isDirectory) => {
  let ignored = false;
  for (const matcher of matchers) {
    const decision = matcher.getDecision(relativePath, isDirectory);
    if (decision !== null) ignored = decision;
  }
  return ignored;
};

// folia/src/utils/lyrics/formatDetection.ts
var EXPLICIT_FILE_FORMATS = {
  vtt: "vtt",
  ttml: "ttml",
  qrc: "qrc",
  yrc: "yrc",
  krc: "krc"
};
function resolveExplicitFileTimedLyricFormat(fileName) {
  const extension = fileName?.toLowerCase().match(/\.([^.]+)$/)?.[1];
  return extension ? EXPLICIT_FILE_FORMATS[extension] : void 0;
}

// folia/src/utils/lyrics/localLyricFormatOrder.ts
var LOCAL_LYRIC_FILE_FORMATS = ["lrc", "vtt", "ttml", "qrc", "yrc", "krc"];
var DEFAULT_LOCAL_LYRIC_FORMAT_ORDER = LOCAL_LYRIC_FILE_FORMATS;
var isLocalLyricFileFormat = (value) => typeof value === "string" && LOCAL_LYRIC_FILE_FORMATS.includes(value);
var normalizeLocalLyricFormatOrder = (value) => {
  const order = Array.isArray(value) ? value.filter(isLocalLyricFileFormat).filter((format, index, list) => list.indexOf(format) === index) : [];
  DEFAULT_LOCAL_LYRIC_FORMAT_ORDER.forEach((format) => {
    if (!order.includes(format)) {
      order.push(format);
    }
  });
  return order;
};
var isSameLocalLyricFormatOrder = (left, right) => left.length === right.length && left.every((format, index) => format === right[index]);
var getLocalLyricFilePriority = (fileName, order) => {
  const extension = fileName.toLowerCase().split(".").pop() || "";
  if (extension === "fia") {
    return -1;
  }
  const index = isLocalLyricFileFormat(extension) ? order.indexOf(extension) : -1;
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};

// src/folia-adapters/services/localMusicService.ts
var getSnapshotFileKind = () => "audio";
var i18n = { t: (key, { folder }) => folder + ": " + key };

// folia/src/services/localMusicService.ts
var EMBEDDED_METADATA_VERSION = 7;
var LocalFolderUnavailableError = class extends Error {
  constructor(rootFolderName, reason, options) {
    super(i18n.t(reason === "empty" ? "localMusic.folderScanEmpty" : "localMusic.folderUnreadable", { folder: rootFolderName }), options);
    this.rootFolderName = rootFolderName;
    this.reason = reason;
    this.name = "LocalFolderUnavailableError";
  }
  rootFolderName;
  reason;
};
var isUnderAnyPath = (path, parents) => {
  for (const parent of parents) {
    if (path === parent || path.startsWith(`${parent}/`)) return true;
  }
  return false;
};
var graftUnreadableSnapshotBranches = (tree, previousTree, unreadablePaths) => {
  if (unreadablePaths.size === 0 || !previousTree) return tree;
  const previousByPath = /* @__PURE__ */ new Map();
  const indexPrevious = (previous) => {
    previousByPath.set(previous.relativePath, previous);
    previous.children.forEach(indexPrevious);
  };
  indexPrevious(previousTree);
  const graft = (current) => {
    if (unreadablePaths.has(current.relativePath)) return previousByPath.get(current.relativePath) ?? current;
    const children = current.children.map(graft);
    if (children.every((child, index) => child === current.children[index])) return current;
    return { ...current, children, hash: hashSnapshotNode(current.relativePath, current.files, children) };
  };
  return graft(tree);
};
var fileHandleMap = /* @__PURE__ */ new Map();
var KNOWN_AUDIO_EXTENSIONS = /\.(mp3|flac|m4a|wav|ogg|opus|aac|alac|ape|wv|tta|wma|aif|aiff|caf|dsf|dff)$/i;
var IMPORT_CONCURRENCY = 6;
var SNAPSHOT_HASH_SEED = 2166136261;
var PREFERRED_FOLDER_COVER_FILES = ["cover.png", "cover.jpg", "cover.jpeg"];
function getFolderCoverPriority(fileName) {
  return PREFERRED_FOLDER_COVER_FILES.indexOf(fileName.toLowerCase());
}
function getParentRelativePath(relativePath) {
  const lastSlashIndex = relativePath.lastIndexOf("/");
  return lastSlashIndex === -1 ? "" : relativePath.slice(0, lastSlashIndex);
}
function getAudioBasePath(relativePath) {
  return relativePath.replace(KNOWN_AUDIO_EXTENSIONS, "");
}
function getSidecarLyricBasePath(relativePath, kind) {
  const withoutLyricSuffix = kind === "translationLyric" ? relativePath.replace(/\.t\.(lrc|vtt)$/i, "") : relativePath.replace(/\.(lrc|vtt|ttml|qrc|yrc|krc|fia)$/i, "");
  return getAudioBasePath(withoutLyricSuffix);
}
function collectLyricBasePathsAffectedByFormatOrder(files, previousOrder, nextOrder) {
  const pickWinners = (order) => {
    const winners = /* @__PURE__ */ new Map();
    files.forEach((file) => {
      if (file.kind !== "lyric" && file.kind !== "translationLyric") {
        return;
      }
      const key = `${file.kind}:${getSidecarLyricBasePath(file.relativePath, file.kind)}`;
      const priority = getLocalLyricFilePriority(file.name, order);
      const existing = winners.get(key);
      if (!existing || priority < existing.priority) {
        winners.set(key, { relativePath: file.relativePath, priority });
      }
    });
    return winners;
  };
  const previousWinners = pickWinners(previousOrder);
  const affected = /* @__PURE__ */ new Set();
  pickWinners(nextOrder).forEach((winner, key) => {
    if (previousWinners.get(key)?.relativePath !== winner.relativePath) {
      affected.add(key.slice(key.indexOf(":") + 1));
    }
  });
  return affected;
}
function buildFileSignature(relativePath, size, lastModified) {
  return `${relativePath}::${size}::${lastModified}`;
}
function hashString(input) {
  let hash = SNAPSHOT_HASH_SEED;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}
function hashSnapshotNode(relativePath, files, children) {
  const normalizedFiles = files.map((file) => `${file.kind}:${file.relativePath}:${file.size}:${file.lastModified}`).sort().join("|");
  const normalizedChildren = children.map((child) => `${child.relativePath}:${child.hash}`).sort().join("|");
  return hashString(`${relativePath}__${normalizedFiles}__${normalizedChildren}`);
}
async function mapWithConcurrency(items, concurrency, mapper) {
  if (items.length === 0) {
    return [];
  }
  const results = new Array(items.length);
  let nextIndex = 0;
  const worker = async () => {
    while (true) {
      const currentIndex = nextIndex++;
      if (currentIndex >= items.length) {
        return;
      }
      results[currentIndex] = await mapper(items[currentIndex], currentIndex);
    }
  };
  const workerCount = Math.min(concurrency, items.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return results;
}
async function buildSnapshotTree(handle, currentPath, rootFolderName, inheritedIgnoreMatchers, filesByPath = /* @__PURE__ */ new Map(), ignoredFolderPaths = /* @__PURE__ */ new Set(), notes = { unreadablePaths: /* @__PURE__ */ new Set(), ignoreRuleCount: 0 }) {
  const files = [];
  const children = [];
  let relevantFileCount = 0;
  const directoryRelativePath = currentPath === rootFolderName ? "" : currentPath.slice(rootFolderName.length + 1);
  const childEntries = [];
  try {
    for await (const entry of handle.values()) {
      childEntries.push(entry);
    }
  } catch (error) {
    if (currentPath === rootFolderName) {
      throw new LocalFolderUnavailableError(rootFolderName, "unreadable", { cause: error });
    }
    console.warn(`[LocalMusic][Import] Skip unreadable directory "${currentPath}":`, error);
    notes.unreadablePaths.add(currentPath);
    return {
      tree: {
        name: handle.name,
        relativePath: currentPath,
        hash: hashSnapshotNode(currentPath, [], []),
        files: [],
        children: []
      },
      relevantFileCount: 0,
      filesByPath
    };
  }
  childEntries.sort((a, b) => a.name.localeCompare(b.name));
  const ignoreHandle = childEntries.find((entry) => entry.kind === "file" && entry.name === ".foliaignore");
  const localIgnoreMatcher = await loadFoliaIgnoreMatcher(
    ignoreHandle,
    directoryRelativePath,
    handle.name
  );
  const ignoreMatchers = localIgnoreMatcher.ruleCount > 0 ? [...inheritedIgnoreMatchers, localIgnoreMatcher] : inheritedIgnoreMatchers;
  notes.ignoreRuleCount += localIgnoreMatcher.ruleCount;
  for (const entry of childEntries) {
    if (entry.name === ".foliaignore") {
      continue;
    }
    const entryPath = `${currentPath}/${entry.name}`;
    if (entry.kind === "directory" && ignoredFolderPaths.has(entryPath)) {
      children.push({ name: entry.name, relativePath: entryPath, ignored: true, hash: "", files: [], children: [] });
      continue;
    }
    const importRelativePath = entryPath.startsWith(`${rootFolderName}/`) ? entryPath.slice(rootFolderName.length + 1) : entryPath;
    if (isIgnoredByFoliaMatchers(ignoreMatchers, importRelativePath, entry.kind === "directory")) {
      continue;
    }
    if (entry.kind === "directory") {
      const childPath = entryPath;
      try {
        const childResult = await buildSnapshotTree(
          entry,
          childPath,
          rootFolderName,
          ignoreMatchers,
          filesByPath,
          ignoredFolderPaths,
          notes
        );
        children.push(childResult.tree);
        relevantFileCount += childResult.relevantFileCount;
      } catch (error) {
        console.warn(`[LocalMusic][Import] Skip failed child directory "${childPath}":`, error);
        notes.unreadablePaths.add(childPath);
        children.push({ name: entry.name, relativePath: childPath, hash: hashSnapshotNode(childPath, [], []), files: [], children: [] });
      }
      continue;
    }
    const kind = getSnapshotFileKind(entry.name);
    if (kind === "other") {
      continue;
    }
    const fileHandle = entry;
    try {
      const file = await fileHandle.getFile();
      const relativePath = `${currentPath}/${file.name}`;
      const signature = buildFileSignature(relativePath, file.size, file.lastModified);
      files.push({
        name: file.name,
        relativePath,
        kind,
        size: file.size,
        lastModified: file.lastModified,
        signature
      });
      filesByPath.set(relativePath, { handle: fileHandle, file });
      relevantFileCount += 1;
    } catch (error) {
      console.warn(`[LocalMusic][Import] Skip unreadable file "${currentPath}/${entry.name}":`, error);
      notes.unreadablePaths.add(`${currentPath}/${entry.name}`);
    }
  }
  const tree = {
    name: handle.name,
    relativePath: currentPath,
    hash: hashSnapshotNode(currentPath, files, children),
    files,
    children
  };
  return { tree, relevantFileCount, filesByPath };
}
async function loadFoliaIgnoreMatcher(ignoreHandle, baseDirectory, directoryName) {
  if (!ignoreHandle) {
    return createFoliaIgnoreMatcher("", baseDirectory);
  }
  try {
    const ignoreFile = await ignoreHandle.getFile();
    const matcher = createFoliaIgnoreMatcher(await ignoreFile.text(), baseDirectory);
    console.log(`[LocalMusic][Import] Loaded ${matcher.ruleCount} .foliaignore rules from "${directoryName}".`);
    return matcher;
  } catch (error) {
    console.warn(`[LocalMusic][Import] Failed to read .foliaignore from "${directoryName}":`, error);
    return createFoliaIgnoreMatcher("", baseDirectory);
  }
}
function flattenSnapshotFiles(node, target = /* @__PURE__ */ new Map()) {
  node.files.forEach((file) => {
    target.set(file.relativePath, file);
  });
  node.children.forEach((child) => flattenSnapshotFiles(child, target));
  return target;
}
async function collectImportDiffPlan(rootFolderName, dirHandle, existingSongs, previousSnapshot, lyricFormatOrder) {
  const ignoredFolderPaths = previousSnapshot?.ignoredFolderPaths || [];
  const notes = { unreadablePaths: /* @__PURE__ */ new Set(), ignoreRuleCount: 0 };
  const traversalResult = await buildSnapshotTree(dirHandle, rootFolderName, rootFolderName, [], /* @__PURE__ */ new Map(), new Set(ignoredFolderPaths), notes);
  const { unreadablePaths } = notes;
  const snapshot = {
    rootFolderName,
    scannedAt: Date.now(),
    ignoredFolderPaths,
    lyricFormatOrder,
    tree: graftUnreadableSnapshotBranches(traversalResult.tree, previousSnapshot?.tree, unreadablePaths)
  };
  const currentFiles = flattenSnapshotFiles(snapshot.tree);
  const previousFiles = previousSnapshot ? flattenSnapshotFiles(previousSnapshot.tree) : /* @__PURE__ */ new Map();
  const existingSongsByPath = new Map(existingSongs.map((song) => [song.filePath, song]));
  const currentAudioPaths = /* @__PURE__ */ new Set();
  const changedAudioPaths = /* @__PURE__ */ new Set();
  const changedLyricBasePaths = /* @__PURE__ */ new Set();
  const lyricFileChangedBasePaths = /* @__PURE__ */ new Set();
  const changedCoverFolders = /* @__PURE__ */ new Set();
  const audioPathsByBasePath = /* @__PURE__ */ new Map();
  const audioPathsByFolder = /* @__PURE__ */ new Map();
  const appendToGroup = (groups, key, value) => {
    const group = groups.get(key);
    if (group) {
      group.push(value);
    } else {
      groups.set(key, [value]);
    }
  };
  const lyricCandidates = /* @__PURE__ */ new Map();
  const translationLyricCandidates = /* @__PURE__ */ new Map();
  const coverCandidates = /* @__PURE__ */ new Map();
  currentFiles.forEach((file) => {
    const previousFile = previousFiles.get(file.relativePath);
    const hasChanged = !previousFile || previousFile.signature !== file.signature || previousFile.kind !== file.kind;
    if (file.kind === "audio") {
      currentAudioPaths.add(file.relativePath);
      appendToGroup(audioPathsByBasePath, getAudioBasePath(file.relativePath), file.relativePath);
      appendToGroup(audioPathsByFolder, getParentRelativePath(file.relativePath), file.relativePath);
      if (hasChanged || !existingSongsByPath.has(file.relativePath)) {
        changedAudioPaths.add(file.relativePath);
      }
      return;
    }
    if (hasChanged && (file.kind === "lyric" || file.kind === "translationLyric")) {
      const basePath = getSidecarLyricBasePath(file.relativePath, file.kind);
      changedLyricBasePaths.add(basePath);
      lyricFileChangedBasePaths.add(basePath);
    }
    if (file.kind === "cover" && hasChanged) {
      changedCoverFolders.add(getParentRelativePath(file.relativePath));
    }
  });
  const previousLyricFormatOrder = normalizeLocalLyricFormatOrder(previousSnapshot?.lyricFormatOrder);
  if (previousSnapshot && !isSameLocalLyricFormatOrder(previousLyricFormatOrder, lyricFormatOrder)) {
    collectLyricBasePathsAffectedByFormatOrder(Array.from(currentFiles.values()), previousLyricFormatOrder, lyricFormatOrder).forEach((basePath) => changedLyricBasePaths.add(basePath));
  }
  const previousAudioPaths = Array.from(previousFiles.values()).filter((file) => file.kind === "audio").map((file) => file.relativePath);
  previousAudioPaths.forEach((relativePath) => {
    if (!currentAudioPaths.has(relativePath)) {
      const removedSong = existingSongsByPath.get(relativePath);
      if (removedSong) {
        existingSongsByPath.delete(relativePath);
      }
    }
  });
  changedLyricBasePaths.forEach((basePath) => {
    audioPathsByBasePath.get(basePath)?.forEach((audioPath) => changedAudioPaths.add(audioPath));
  });
  previousFiles.forEach((file) => {
    if (file.kind === "cover" && !currentFiles.has(file.relativePath)) {
      changedCoverFolders.add(getParentRelativePath(file.relativePath));
    }
  });
  changedCoverFolders.forEach((folderPath) => {
    audioPathsByFolder.get(folderPath)?.forEach((audioPath) => changedAudioPaths.add(audioPath));
  });
  const changedEntries = [];
  const keptUnreadableSongs = unreadablePaths.size > 0 ? existingSongs.filter((song) => isUnderAnyPath(song.filePath, unreadablePaths)) : [];
  const keptUnreadableSongIds = new Set(keptUnreadableSongs.map((song) => song.id));
  const reusedSongs = [...keptUnreadableSongs];
  const removedSongs = existingSongs.filter((song) => !currentAudioPaths.has(song.filePath) && !keptUnreadableSongIds.has(song.id));
  const allRelevantFiles = Array.from(currentFiles.values()).sort((a, b) => a.relativePath.localeCompare(b.relativePath));
  for (const snapshotFile of allRelevantFiles) {
    const traversedFile = traversalResult.filesByPath.get(snapshotFile.relativePath);
    if (!traversedFile) {
      if (!isUnderAnyPath(snapshotFile.relativePath, unreadablePaths)) {
        console.warn(`[LocalMusic][Import] Missing traversed file handle for "${snapshotFile.relativePath}".`);
      }
      continue;
    }
    const pathSegments = snapshotFile.relativePath.split("/");
    const fileName = pathSegments[pathSegments.length - 1];
    const folderName = pathSegments.slice(0, -1).join("/");
    if (snapshotFile.kind === "lyric" || snapshotFile.kind === "translationLyric") {
      const baseName = getSidecarLyricBasePath(snapshotFile.relativePath, snapshotFile.kind);
      const priority = getLocalLyricFilePriority(snapshotFile.name, lyricFormatOrder);
      const format = resolveExplicitFileTimedLyricFormat(snapshotFile.name);
      if (snapshotFile.kind === "translationLyric") {
        const existingTranslationLyric = translationLyricCandidates.get(baseName);
        if (!existingTranslationLyric || priority < existingTranslationLyric.priority) {
          translationLyricCandidates.set(baseName, { file: traversedFile.file, priority });
        }
      } else {
        const existingLyric = lyricCandidates.get(baseName);
        if (!existingLyric || priority < existingLyric.priority) {
          lyricCandidates.set(baseName, { file: traversedFile.file, priority, format });
        }
      }
      continue;
    }
    if (snapshotFile.kind === "cover") {
      const folderKey = getParentRelativePath(snapshotFile.relativePath);
      const priority = getFolderCoverPriority(snapshotFile.name);
      const existingCover = coverCandidates.get(folderKey);
      if (!existingCover || priority < existingCover.priority) {
        coverCandidates.set(folderKey, { file: traversedFile.file, priority });
      }
      continue;
    }
    if (snapshotFile.kind !== "audio") {
      continue;
    }
    const existingSong = existingSongsByPath.get(snapshotFile.relativePath);
    if (existingSong && keptUnreadableSongIds.has(existingSong.id)) continue;
    if (changedAudioPaths.has(snapshotFile.relativePath) || !existingSong || existingSong.embeddedMetadataVersion !== EMBEDDED_METADATA_VERSION || existingSong.localCoverNeedsAssetMigration) {
      changedEntries.push({
        handle: traversedFile.handle,
        file: traversedFile.file,
        folderName,
        relativePath: snapshotFile.relativePath,
        sidecarLyricFilesChanged: lyricFileChangedBasePaths.has(getAudioBasePath(snapshotFile.relativePath))
      });
      continue;
    }
    fileHandleMap.set(existingSong.id, traversedFile.handle);
    existingSong.fileHandle = traversedFile.handle;
    existingSong.fileSize = snapshotFile.size;
    existingSong.fileLastModified = snapshotFile.lastModified;
    existingSong.fileSignature = snapshotFile.signature;
    reusedSongs.push(existingSong);
  }
  return {
    changedEntries,
    reusedSongs,
    removedSongs,
    ignoreRuleCount: notes.ignoreRuleCount,
    totalAudioFiles: currentAudioPaths.size,
    relevantFileCount: traversalResult.relevantFileCount,
    lrcMap: new Map(Array.from(lyricCandidates.entries()).map(([baseName, value]) => [baseName, { file: value.file, format: value.format }])),
    tlrcMap: new Map(Array.from(translationLyricCandidates.entries()).map(([baseName, value]) => [baseName, value.file])),
    coverMap: new Map(Array.from(coverCandidates.entries()).map(([folderKey, value]) => [folderKey, value.file])),
    snapshot
  };
}
var QUIET_PERIOD_MS = 1500;
var MAX_BATCH_DELAY_MS = 2e4;
function createWatchTimers(flushWatch) {
  const clearWatchTimers = (watch) => {
    if (watch.quietTimer) {
      clearTimeout(watch.quietTimer);
      watch.quietTimer = null;
    }
    if (watch.maxTimer) {
      clearTimeout(watch.maxTimer);
      watch.maxTimer = null;
    }
  };
  const scheduleWatchFlush = (watch) => {
    if (watch.quietTimer) clearTimeout(watch.quietTimer);
    watch.quietTimer = setTimeout(() => flushWatch(watch), QUIET_PERIOD_MS);
    if (!watch.maxTimer) {
      watch.maxTimer = setTimeout(() => flushWatch(watch), MAX_BATCH_DELAY_MS);
    }
  };
  return { clearWatchTimers, scheduleWatchFlush };
}

// folia/src/services/lyricPrematch.ts
var LYRIC_PREMATCH_TTL_MS = 30 * 6e4;
var anything = () => true;
var createLyricPrematchStore = (deps) => {
  const ttlMs = deps.ttlMs ?? LYRIC_PREMATCH_TTL_MS;
  const entries = /* @__PURE__ */ new Map();
  const isStale = (entry) => entry.state === "fulfilled" && deps.now() - entry.startedAt >= ttlMs;
  const usable = (entry, fingerprint) => entry !== void 0 && entry.fingerprint === fingerprint && entry.state !== "rejected" && !isStale(entry);
  const begin = (songKey, fingerprint, run, byPlay, isHit = anything) => {
    let promise;
    try {
      promise = run();
    } catch (error) {
      promise = Promise.reject(error instanceof Error ? error : new Error(String(error)));
    }
    const entry = { fingerprint, startedAt: deps.now(), promise, state: "pending", taken: byPlay, byPlay, isHit };
    entries.set(songKey, entry);
    promise.then(
      (found) => {
        if (!entry.isHit(found)) {
          entry.state = "rejected";
          if (entries.get(songKey) === entry) entries.delete(songKey);
          return;
        }
        entry.state = "fulfilled";
        if (entry.taken && entries.get(songKey) === entry) entries.delete(songKey);
      },
      () => {
        entry.state = "rejected";
        if (entries.get(songKey) === entry) entries.delete(songKey);
      }
    );
    return entry;
  };
  return {
    start: (songKey, fingerprint, run, isHit) => {
      const existing = entries.get(songKey);
      if (existing?.taken) return;
      if (usable(existing, fingerprint)) return;
      begin(songKey, fingerprint, run, false, isHit);
    },
    take: async (songKey, fingerprint, run) => {
      const join = (entry) => {
        entry.taken = true;
        if (entry.state === "fulfilled" && entries.get(songKey) === entry) entries.delete(songKey);
        return entry.promise;
      };
      const existing = entries.get(songKey);
      if (usable(existing, fingerprint)) {
        try {
          const found = await join(existing);
          if (existing.isHit(found)) return found;
        } catch {
        }
        const again = entries.get(songKey);
        if (usable(again, fingerprint) && again.byPlay) return await join(again);
      }
      return await begin(songKey, fingerprint, run, true).promise;
    },
    retain: (songKeys) => {
      const kept = new Set(songKeys);
      entries.forEach((entry, songKey) => {
        if (!entry.taken && !kept.has(songKey)) entries.delete(songKey);
      });
    },
    clear: () => entries.clear(),
    view: () => [...entries].map(([songKey, entry]) => ({
      songKey,
      fingerprint: entry.fingerprint,
      state: entry.state,
      taken: entry.taken,
      stale: isStale(entry)
    }))
  };
};
var store = createLyricPrematchStore({ now: () => Date.now() });
var startLyricPrematch = store.start;
var takeLyricMatch = store.take;
var retainLyricPrematches = store.retain;
var clearLyricPrematches = store.clear;
var lyricPrematchView = store.view;

// folia/src/utils/legacyTagTextRepair.ts
var GB2312_BYTE_MIN = 161;
var GB2312_BYTE_MAX = 254;
var CJK_TEXT_PATTERN = /[　-〿぀-ヿ㐀-鿿豈-﫿＀-￯]/u;
var gbkDecoder;
var getGbkDecoder = () => {
  if (gbkDecoder === void 0) {
    try {
      gbkDecoder = new TextDecoder("gbk", { fatal: true });
    } catch {
      gbkDecoder = null;
    }
  }
  return gbkDecoder;
};
var isGb2312Byte = (code) => code >= GB2312_BYTE_MIN && code <= GB2312_BYTE_MAX;
var repairLatin1DecodedGbkText = (text) => {
  let hasHighByte = false;
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    if (code < 128) continue;
    if (code > 255) return text;
    if (!isGb2312Byte(code) || !isGb2312Byte(text.charCodeAt(index + 1))) return text;
    hasHighByte = true;
    index += 1;
  }
  if (!hasHighByte) return text;
  const decoder = getGbkDecoder();
  if (!decoder) return text;
  const bytes = new Uint8Array(text.length);
  for (let index = 0; index < text.length; index += 1) {
    bytes[index] = text.charCodeAt(index);
  }
  try {
    const decoded = decoder.decode(bytes);
    return CJK_TEXT_PATTERN.test(decoded) ? decoded : text;
  } catch {
    return text;
  }
};
var hasLegacyId3Tags = (tagTypes) => tagTypes?.some((tagType) => tagType === "ID3v1" || tagType.startsWith("ID3v2")) ?? false;

// folia/src/utils/localLibraryWatchRecords.ts
var RELEVANT_EXTENSIONS = /* @__PURE__ */ new Set([
  "mp3",
  "flac",
  "m4a",
  "wav",
  "ogg",
  "opus",
  "aac",
  "alac",
  "ape",
  "wv",
  "tta",
  "wma",
  "aif",
  "aiff",
  "caf",
  "dsf",
  "dff",
  "lrc",
  "vtt",
  "ttml",
  "qrc",
  "yrc",
  "krc",
  "fia",
  "png",
  "jpg",
  "jpeg"
]);
var IGNORED_EXTENSIONS = /* @__PURE__ */ new Set(["tmp", "temp", "part", "partial", "crdownload", "download", "bak"]);
var isObserverErrorRecord = (record) => record.type === "errored";
var isRelevantLocalLibraryChange = (record) => {
  if (isObserverErrorRecord(record)) return false;
  if (record.type === "unknown") return true;
  const components = record.relativePathComponents;
  if (!components || components.length === 0) return true;
  const name = components[components.length - 1];
  if (!name || name.startsWith(".") || name.startsWith("~")) return false;
  const dotIndex = name.lastIndexOf(".");
  if (dotIndex <= 0) return true;
  const extension = name.slice(dotIndex + 1).toLowerCase();
  if (IGNORED_EXTENSIONS.has(extension)) return false;
  return RELEVANT_EXTENSIONS.has(extension);
};

// folia/src/utils/navidromeScrobble.ts
var FALLBACK_SCROBBLE_THRESHOLD_SECONDS = 60;
var getNavidromeScrobbleThresholdSeconds = (durationMs) => {
  if (!Number.isFinite(durationMs) || durationMs <= 0) {
    return FALLBACK_SCROBBLE_THRESHOLD_SECONDS;
  }
  return Math.min(FALLBACK_SCROBBLE_THRESHOLD_SECONDS, durationMs / 1e3 * 0.5);
};

// folia/src/components/song-notes/songNotesModel.ts
var SONG_NOTE_MAX_TEXT = 1e4;
var SONG_NOTE_MAX_TAG_LENGTH = 64;
var normalizeTagName = (raw) => {
  const name = raw.replace(/^[#＃\s]+/u, "").replace(/\s+/gu, " ").trim();
  if (!name) return null;
  return Array.from(name).slice(0, SONG_NOTE_MAX_TAG_LENGTH).join("");
};
var tagKeyOf = (name) => name.toLocaleLowerCase();
var normalizeCommentText = (raw) => Array.from(raw.trim()).slice(0, SONG_NOTE_MAX_TEXT).join("");
var normalizeCommentAt = (at) => {
  if (typeof at !== "number" || !Number.isFinite(at) || at < 0) return void 0;
  return Math.round(at * 10) / 10;
};
var isKeepableComment = (text, at) => text.length > 0 || at !== void 0;

// folia/src/services/nowPlayingProvider.ts
var NOW_PLAYING_WS_URL = "ws://localhost:9863/api/ws/lyric";
var NOW_PLAYING_RECONNECT_DELAY_MS = 2e3;
var areTracksEqual = (left, right) => left?.id === right?.id && left?.title === right?.title && left?.artist === right?.artist && left?.album === right?.album && left?.coverUrl === right?.coverUrl && left?.durationMs === right?.durationMs;
var areLyricsEqual = (left, right) => left?.source === right?.source && left?.title === right?.title && left?.artist === right?.artist && left?.durationMs === right?.durationMs && left?.hasLyric === right?.hasLyric && left?.hasTranslatedLyric === right?.hasTranslatedLyric && left?.hasKaraokeLyric === right?.hasKaraokeLyric && left?.lrc === right?.lrc && left?.translatedLyric === right?.translatedLyric && left?.karaokeLyric === right?.karaokeLyric;
var decodeXmlEntities = (value) => {
  return value.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&#10;|&#x0A;/gi, "\n").replace(/&#13;|&#x0D;/gi, "\r");
};
var extractQrcLyricContent = (value) => {
  const trimmed = value.trim();
  if (!trimmed.startsWith("<?xml") && !trimmed.includes("<Lyric_")) {
    return value;
  }
  const contentMatch = trimmed.match(/LyricContent="([\s\S]*?)"\s*\/?>/i);
  if (!contentMatch?.[1]) {
    return value;
  }
  return decodeXmlEntities(contentMatch[1]).replace(/\r\n/g, "\n");
};
var clampProgressMs = (value) => {
  const numericValue = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numericValue)) {
    return 0;
  }
  return Math.max(0, Math.floor(numericValue));
};
var normalizeDurationMs = (value) => {
  const numericValue = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numericValue)) {
    return 0;
  }
  const safeValue = Math.max(0, numericValue);
  if (safeValue > 0 && safeValue < 1e4) {
    return Math.floor(safeValue * 1e3);
  }
  return Math.floor(safeValue);
};
var resolveSnapshotDurationMs = (snapshot) => {
  return snapshot.track?.durationMs || snapshot.lyric?.durationMs || 0;
};
var normalizePauseStateProgressMs = (value, snapshot, statePercent) => {
  const numericValue = typeof value === "number" ? value : Number(value);
  const numericPercent = typeof statePercent === "number" ? statePercent : Number(statePercent);
  const durationMs = resolveSnapshotDurationMs(snapshot);
  if (!Number.isFinite(numericValue)) {
    if (Number.isFinite(numericPercent) && durationMs > 0) {
      return Math.max(0, Math.min(durationMs, Math.floor(durationMs * numericPercent)));
    }
    return 0;
  }
  const safeValue = Math.max(0, numericValue);
  if (durationMs > 0) {
    const durationSeconds = durationMs / 1e3;
    if (safeValue <= durationSeconds + 1) {
      return Math.min(durationMs, Math.floor(safeValue * 1e3));
    }
  }
  return Math.floor(safeValue);
};
var normalizeNowPlayingTrack = (raw) => {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  const track = raw;
  const title = typeof track.title === "string" ? track.title.trim() : "";
  const artist = typeof track.author === "string" ? track.author.trim() : "";
  const album = typeof track.album === "string" ? track.album.trim() : "";
  const coverUrl = typeof track.cover === "string" ? track.cover.trim() : "";
  const durationMs = normalizeDurationMs(track.duration);
  const idValue = track.id;
  const id = idValue === void 0 || idValue === null ? null : String(idValue);
  if (!title && !artist && !album && !coverUrl && durationMs === 0 && !id) {
    return null;
  }
  return {
    id,
    title: title || "Now Playing",
    artist: artist || "Now Playing",
    album: album || "",
    coverUrl: coverUrl || null,
    durationMs: durationMs || null
  };
};
var normalizeNowPlayingLyricPayload = (raw) => {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  const lyric = raw;
  const lrc = typeof lyric.lrc === "string" ? lyric.lrc : "";
  const translatedLyric = typeof lyric.translatedLyric === "string" ? lyric.translatedLyric : "";
  const karaokeLyric = typeof lyric.karaokeLyric === "string" ? extractQrcLyricContent(lyric.karaokeLyric) : "";
  const hasUsableLyric = Boolean(lrc.trim() || translatedLyric.trim() || karaokeLyric.trim());
  if (!hasUsableLyric && !lyric.hasLyric && !lyric.hasKaraokeLyric) {
    return null;
  }
  return {
    source: typeof lyric.source === "string" ? lyric.source.trim().toLowerCase() : null,
    title: typeof lyric.title === "string" ? lyric.title.trim() : "",
    artist: typeof lyric.author === "string" ? lyric.author.trim() : "",
    durationMs: normalizeDurationMs(lyric.duration) || null,
    hasLyric: Boolean(lyric.hasLyric || lrc.trim()),
    hasTranslatedLyric: Boolean(lyric.hasTranslatedLyric || translatedLyric.trim()),
    hasKaraokeLyric: Boolean(lyric.hasKaraokeLyric || karaokeLyric.trim()),
    lrc: lrc || null,
    translatedLyric: translatedLyric || null,
    karaokeLyric: karaokeLyric || null
  };
};
var NowPlayingProvider = class {
  callbacks;
  debug;
  wsUrl;
  socket = null;
  reconnectTimer = null;
  stopped = true;
  lastPreciseProgressMs = 0;
  lastPreciseProgressAtMs = 0;
  snapshot = {
    connectionStatus: "disabled",
    track: null,
    lyric: null,
    isPaused: true,
    progressMs: 0
  };
  constructor(callbacks = {}, options = {}) {
    this.callbacks = callbacks;
    this.debug = callbacks.debug === true;
    this.wsUrl = options.wsUrl ?? NOW_PLAYING_WS_URL;
  }
  getSnapshot() {
    return this.snapshot;
  }
  start() {
    this.stopped = false;
    this.clearReconnectTimer();
    this.openSocket();
  }
  stop({ reset = true } = {}) {
    this.stopped = true;
    this.clearReconnectTimer();
    if (this.socket) {
      this.socket.onopen = null;
      this.socket.onclose = null;
      this.socket.onerror = null;
      this.socket.onmessage = null;
      this.socket.close();
      this.socket = null;
    }
    if (reset) {
      this.snapshot = {
        connectionStatus: "disabled",
        track: null,
        lyric: null,
        isPaused: true,
        progressMs: 0
      };
      this.lastPreciseProgressMs = 0;
      this.lastPreciseProgressAtMs = 0;
      this.callbacks.onTrack?.(null);
      this.callbacks.onLyric?.(null);
      this.callbacks.onPauseState?.(true);
      this.callbacks.onProgress?.({ progressMs: 0, isReplay: true, quality: "precise" });
      this.callbacks.onConnectionStatusChange?.("disabled");
    }
  }
  openSocket() {
    if (this.stopped || this.socket) {
      return;
    }
    this.updateConnectionStatus("connecting");
    const socket = new WebSocket(this.wsUrl);
    this.socket = socket;
    socket.onopen = () => {
      this.updateConnectionStatus("connected");
    };
    socket.onmessage = (event) => {
      this.handleMessage(event.data);
    };
    socket.onerror = () => {
      this.updateConnectionStatus("error");
    };
    socket.onclose = () => {
      this.socket = null;
      if (this.stopped) {
        return;
      }
      this.updateConnectionStatus("error");
      this.scheduleReconnect();
    };
  }
  handleMessage(rawData) {
    if (typeof rawData !== "string") {
      if (this.debug) {
        console.log("[NowPlaying][ws] Received non-string payload:", rawData);
      }
      return;
    }
    let payload;
    try {
      payload = JSON.parse(rawData);
    } catch (error) {
      console.warn("[NowPlaying] Failed to parse websocket payload", error);
      if (this.debug) {
        console.log("[NowPlaying][ws] Raw payload text:", rawData);
      }
      return;
    }
    if (this.debug) {
      console.log("[NowPlaying][ws] Incoming event:", payload.event, payload.data);
    }
    switch (payload.event) {
      case "Track": {
        const track = normalizeNowPlayingTrack(payload.data);
        if (this.debug) {
          console.log("[NowPlaying][ws] Normalized track:", track);
        }
        if (areTracksEqual(this.snapshot.track, track)) {
          break;
        }
        this.snapshot = {
          ...this.snapshot,
          track
        };
        if (track) {
          this.callbacks.onTrack?.(track);
        }
        break;
      }
      case "Lyric": {
        const lyric = normalizeNowPlayingLyricPayload(payload.data);
        if (this.debug) {
          console.log("[NowPlaying][ws] Normalized lyric payload:", lyric);
        }
        if (areLyricsEqual(this.snapshot.lyric, lyric)) {
          break;
        }
        this.snapshot = {
          ...this.snapshot,
          lyric
        };
        this.callbacks.onLyric?.(lyric);
        break;
      }
      case "PlayerPauseState": {
        const playerState = payload.data && typeof payload.data === "object" ? payload.data : null;
        const isPaused = Boolean(playerState?.isPaused);
        const coarseProgressMs = normalizePauseStateProgressMs(
          playerState?.seekbarCurrentPosition,
          this.snapshot,
          playerState?.statePercent
        );
        const hasRecentPreciseProgress = Date.now() - this.lastPreciseProgressAtMs <= 5e3;
        const progressMs = hasRecentPreciseProgress ? this.lastPreciseProgressMs : coarseProgressMs;
        if (this.debug) {
          console.log("[NowPlaying][ws] Pause state update:", {
            raw: playerState,
            isPaused,
            coarseProgressMs,
            usedRecentPreciseProgress: hasRecentPreciseProgress,
            progressMs
          });
        }
        this.snapshot = {
          ...this.snapshot,
          isPaused,
          progressMs
        };
        this.callbacks.onPauseState?.(isPaused);
        this.callbacks.onProgress?.({
          progressMs,
          isReplay: false,
          quality: hasRecentPreciseProgress ? "precise" : "coarse"
        });
        break;
      }
      case "PlayerProgress": {
        const data = payload.data;
        const progressMs = clampProgressMs(data?.progress);
        this.lastPreciseProgressMs = progressMs;
        this.lastPreciseProgressAtMs = Date.now();
        if (this.debug) {
          console.log("[NowPlaying][ws] Progress update:", {
            raw: data,
            progressMs
          });
        }
        this.snapshot = {
          ...this.snapshot,
          progressMs
        };
        this.callbacks.onProgress?.({ progressMs, isReplay: false, quality: "precise" });
        break;
      }
      case "PlayerProgressReplay": {
        if (this.debug) {
          console.log("[NowPlaying][ws] Replay progress reset");
        }
        this.lastPreciseProgressMs = 0;
        this.lastPreciseProgressAtMs = Date.now();
        this.snapshot = {
          ...this.snapshot,
          progressMs: 0
        };
        this.callbacks.onProgress?.({ progressMs: 0, isReplay: true, quality: "precise" });
        break;
      }
      default:
        if (this.debug) {
          console.log("[NowPlaying][ws] Unhandled event:", payload.event, payload.data);
        }
        break;
    }
  }
  scheduleReconnect() {
    this.clearReconnectTimer();
    this.reconnectTimer = globalThis.setTimeout(() => {
      this.reconnectTimer = null;
      this.openSocket();
    }, NOW_PLAYING_RECONNECT_DELAY_MS);
  }
  clearReconnectTimer() {
    if (this.reconnectTimer !== null) {
      globalThis.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }
  updateConnectionStatus(status) {
    if (this.debug) {
      console.log("[NowPlaying][ws] Connection status:", status);
    }
    this.snapshot = {
      ...this.snapshot,
      connectionStatus: status
    };
    this.callbacks.onConnectionStatusChange?.(status);
  }
};

// src/folia-build/local-library.ts
async function planImport(handle, songs, previous) {
  try {
    return await collectImportDiffPlan("root", handle, songs, previous, normalizeLocalLyricFormatOrder([]));
  } finally {
    fileHandleMap.clear();
  }
}
export {
  EMBEDDED_METADATA_VERSION,
  IMPORT_CONCURRENCY,
  NowPlayingProvider,
  createFoliaIgnoreMatcher,
  createLyricPrematchStore,
  createWatchTimers,
  getFolderCoverPriority,
  getNavidromeScrobbleThresholdSeconds,
  hasLegacyId3Tags,
  isIgnoredByFoliaMatchers,
  isKeepableComment,
  isRelevantLocalLibraryChange,
  mapWithConcurrency,
  normalizeCommentAt,
  normalizeCommentText,
  normalizeTagName,
  planImport,
  repairLatin1DecodedGbkText,
  tagKeyOf
};
