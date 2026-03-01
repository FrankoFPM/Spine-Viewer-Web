import type { Application } from 'pixi.js';
import type { Spine } from '@pixi-spine/all-3.8';

// ---- Spine Engine Abstraction ----

/** Supported Spine runtime versions */
export type SpineVersion = '3.8' | '4.0' | '4.1';

/** A loaded spine instance that the app can manipulate */
export interface SpineInstance {
  /** The underlying pixi-spine Spine object (version-specific) */
  raw: Spine | unknown;
  /** All animation names */
  animations: string[];
  /** All skin names */
  skins: string[];
  /** Spine data version string */
  version: string;

  // Transform
  setPosition(x: number, y: number): void;
  setScale(x: number, y: number): void;
  getScale(): { x: number; y: number };
  setAnimation(name: string, loop?: boolean): void;
  setTimeScale(speed: number): void;
  destroy(): void;
}

/**
 * Engine adapter interface — implement one per Spine runtime version.
 * This lets us swap/add versions without touching UI code.
 */
export interface SpineEngine {
  version: SpineVersion;

  /** Load a character from a .skel URL (atlas + png resolved by pixi) */
  loadFromUrl(
    path: string,
    app: Application,
  ): Promise<SpineInstance>;

  /** Load from raw binary + atlas + texture (user uploads) */
  loadFromAssets(
    skelBuffer: ArrayBuffer,
    atlasText: string,
    imageUrl: string,
  ): Promise<SpineInstance>;

  /** Supported version check string (e.g. "3.8") */
  isVersionCompatible(versionString: string): boolean;
}

// ---- App domain types ----

export interface SpriteEntry {
  /** asset key / skin path, null for uploaded assets */
  asset: string | null;
  /** display name */
  name: string;
}

export interface UploadedAsset {
  name: string;
  id: number;
  spine: SpineInstance | null;
}

export interface CharacterData {
  name: string;
  group: string;
  type: string;
  skin: string[];
}

export interface MainDataMap {
  [key: string]: CharacterData;
}
