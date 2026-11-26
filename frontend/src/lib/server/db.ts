import fs from "node:fs";
import path from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { getDbPath } from "./env";
import { runMigrations } from "./migrations";
import { ensureSeeded } from "./seed";

interface SqliteModule {
  DatabaseSync: new (path: string) => DatabaseSync;
}

function loadSqliteModule(): SqliteModule {
  const builtin = (
    process as unknown as {
      getBuiltinModule?: (id: string) => SqliteModule | undefined;
    }
  ).getBuiltinModule?.("node:sqlite");
  if (!builtin?.DatabaseSync) {
    throw new Error("Built-in 'node:sqlite' module is unavailable in this Node runtime.");
  }
  return builtin;
}

function openSqlite(filePath: string): DatabaseSync {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const sqlite = loadSqliteModule();
  const db = new sqlite.DatabaseSync(filePath);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");
  runMigrations(db);
  ensureSeeded(db);
  return db;
}

const instances = new Map<string, DatabaseSync>();

export function getDb(customPath?: string): DatabaseSync {
  const resolvedPath = customPath ?? getDbPath();
  let db = instances.get(resolvedPath);
  if (!db) {
    db = openSqlite(resolvedPath);
    instances.set(resolvedPath, db);
  }
  return db;
}

export function closeDbForPath(customPath: string): void {
  const db = instances.get(customPath);
  if (db) {
    try {
      db.close();
    } catch {
      // Ignore already-closed handles
    }
    instances.delete(customPath);
  }
}

