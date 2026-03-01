import { useEffect, useState } from 'react';
import * as PIXI from 'pixi.js';
import { ScrollShadow } from '@nextui-org/react';
import SpineRenderer from './SpineRenderer';
import BottomButtons from '@/components/controls/BottomButtons';
import { useSpriteContext, useAppContext, useAssetsContext } from '@/context';

interface Props {
  canvasId: string;
}

export default function PixiCanvas({ canvasId }: Props) {
  const [app, setApp] = useState<PIXI.Application | null>(null);
  const { sprites } = useSpriteContext();
  const { setApp: setGlobalApp } = useAppContext();
  const { assets } = useAssetsContext();
  const [expandedSprite, setExpandedSprite] = useState<string | null>(null);

  useEffect(() => {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
    if (!canvas) return;

    const pixiApp = new PIXI.Application({
      background: '0x1099bb',
      antialias: true,
      width: 800,
      height: 500,
      view: canvas,
    });

    setApp(pixiApp);
    setGlobalApp(pixiApp);
  }, [canvasId, setGlobalApp]);

  const handleSpriteClick = (key: string) => {
    setExpandedSprite((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <ScrollShadow hideScrollBar className="h-auto mb-2" size={5}>
        <div className="flex flex-col gap-2 mb-2">
          {app &&
            sprites.map((sprite, i) => (
              <SpineRenderer
                key={`sprite-${i}`}
                character={sprite.asset}
                name={sprite.name}
                app={app}
                isExpanded={expandedSprite === `sprite-${sprite.asset}-${i}`}
                onClick={() => handleSpriteClick(`sprite-${sprite.asset}-${i}`)}
              />
            ))}
          {app &&
            assets.length > 0 &&
            assets[assets.length - 1].name !== '' &&
            assets.map((asset, i) => (
              <SpineRenderer
                key={`asset-${i}`}
                character="ASSET"
                uploadedSpine={asset.spine}
                name={asset.name}
                app={app}
                isExpanded={expandedSprite === `asset-${asset.name}-${i}`}
                onClick={() => handleSpriteClick(`asset-${asset.name}-${i}`)}
              />
            ))}
        </div>
      </ScrollShadow>
      {app && <BottomButtons />}
    </>
  );
}
