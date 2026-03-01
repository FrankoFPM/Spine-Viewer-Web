import * as PIXI from 'pixi.js';
import '@pixi-spine/all-3.8';
import {
  Spine,
  SkeletonBinary,
  TextureAtlas,
  AtlasAttachmentLoader,
} from '@pixi-spine/all-3.8';
import type { SpineEngine, SpineInstance, SpineVersion } from '@/types';
import { DEFAULT_ANIMATION } from '@/constants';

/** Wraps a pixi-spine 3.8 Spine object into our SpineInstance interface */
function wrapSpine(spine: Spine): SpineInstance {
  return {
    raw: spine,
    animations: spine.state.data.skeletonData.animations.map((a) => a.name),
    skins: spine.spineData.skins.map((s) => s.name),
    version: spine.spineData.version,

    setPosition(x, y) {
      spine.x = x;
      spine.y = y;
    },
    setScale(x, y) {
      spine.scale.set(x, y);
    },
    getScale() {
      return { x: spine.scale.x, y: spine.scale.y };
    },
    setAnimation(name, loop = true) {
      spine.state.setAnimation(0, name, loop);
    },
    setTimeScale(speed) {
      spine.state.timeScale = speed;
    },
    destroy() {
      spine.destroy();
    },
  };
}

function setDefaultAnimation(spine: Spine): void {
  if (spine.state.hasAnimation(DEFAULT_ANIMATION)) {
    spine.state.setAnimation(0, DEFAULT_ANIMATION, true);
  } else {
    const first = spine.state.data.skeletonData.animations[0]?.name;
    if (first) spine.state.setAnimation(0, first, true);
  }
}

export class Spine38Engine implements SpineEngine {
  version: SpineVersion = '3.8';

  async loadFromUrl(path: string, app: PIXI.Application): Promise<SpineInstance> {
    // Validate the resource first
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const content = await response.text();
    if (content.length < 1000 || content.includes('html')) {
      throw new Error('Resource is empty or invalid');
    }

    const resource = await PIXI.Assets.load(path);
    const spine = new Spine(resource.spineData);
    spine.scale.set(0.5);
    spine.x = app.screen.width / 2;
    spine.y = app.screen.height / 1.2;
    setDefaultAnimation(spine);

    return wrapSpine(spine);
  }

  async loadFromAssets(
    skelBuffer: ArrayBuffer,
    atlasText: string,
    imageUrl: string,
  ): Promise<SpineInstance> {
    const spineAtlas = new TextureAtlas(atlasText, (_line, callback) => {
      callback(PIXI.BaseTexture.from(imageUrl));
    });
    const loader = new AtlasAttachmentLoader(spineAtlas);
    const binary = new SkeletonBinary(loader);
    const data = binary.readSkeletonData(new Uint8Array(skelBuffer));
    const spine = new Spine(data);

    if (!this.isVersionCompatible(spine.spineData.version)) {
      const ver = spine.spineData.version;
      spine.destroy();
      throw new Error(`Incompatible version: ${ver}`);
    }

    spine.scale.set(0.5);
    setDefaultAnimation(spine);

    return wrapSpine(spine);
  }

  isVersionCompatible(versionString: string): boolean {
    return versionString.includes('3.8');
  }
}
