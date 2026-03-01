import type { SpineInstance } from '@/types';
import type { Spine } from '@pixi-spine/all-3.8';

/**
 * Makes a spine instance draggable on the pixi stage.
 * Works with any SpineInstance regardless of engine version.
 */
export function setupDrag(instance: SpineInstance): void {
  const spine = instance.raw as Spine;
  spine.eventMode = 'dynamic';
  spine.cursor = 'pointer';

  let dragging = false;
  let data: any = null;
  const offset = { x: 0, y: 0 };

  spine.on('pointerdown', function (this: Spine, event: any) {
    dragging = true;
    data = event.data;
    const pos = data.getLocalPosition(this.parent);
    offset.x = this.x - pos.x;
    offset.y = this.y - pos.y;
  });

  spine.on('globalpointermove', function (this: Spine) {
    if (dragging && data) {
      const pos = data.getLocalPosition(this.parent);
      this.x = pos.x + offset.x;
      this.y = pos.y + offset.y;
    }
  });

  spine.on('pointerup', function () {
    dragging = false;
    data = null;
  });
}
