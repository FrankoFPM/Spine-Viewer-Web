import type { SpineEngine, SpineVersion } from '@/types';
import { Spine38Engine } from './spine-3.8';

/** Registry of available spine engine adapters */
const engines: Map<SpineVersion, SpineEngine> = new Map();

/** Register a new engine adapter */
export function registerEngine(engine: SpineEngine): void {
  engines.set(engine.version, engine);
}

/** Get an engine by version */
export function getEngine(version: SpineVersion): SpineEngine | undefined {
  return engines.get(version);
}

/** Get the default engine (currently 3.8) */
export function createEngine(): SpineEngine {
  return getEngine('3.8')!;
}

/** List supported version strings */
export function getSupportedVersions(): SpineVersion[] {
  return Array.from(engines.keys());
}

// Auto-register bundled engines
registerEngine(new Spine38Engine());

/*
 * To add a new Spine version:
 * 1. Create src/engine/spine-X.Y.ts implementing SpineEngine
 * 2. Import and call registerEngine() here
 * That's it — the rest of the app uses the abstraction.
 */
