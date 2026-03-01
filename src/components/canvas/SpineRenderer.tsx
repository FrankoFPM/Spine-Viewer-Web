import { useEffect, useState } from 'react';
import type { Application } from 'pixi.js';
import type { SpineInstance } from '@/types';
import { createEngine } from '@/engine';
import { setupDrag } from '@/hooks';
import { useToastContext } from '@/context';
import { toast } from 'react-toastify';
import { ASSETS_PATH } from '@/constants';
import SpriteCard from '@/components/ui/SpriteCard';

interface Props {
  character: string | null;
  name: string;
  app: Application;
  isExpanded: boolean;
  onClick: () => void;
  uploadedSpine?: SpineInstance | null;
}

export default function SpineRenderer({
  character,
  name,
  app,
  isExpanded,
  onClick,
  uploadedSpine,
}: Props) {
  const [spine, setSpine] = useState<SpineInstance | null>(null);
  const [visible, setVisible] = useState(true);
  const { toastId } = useToastContext();
  const engine = createEngine();

  useEffect(() => {
    if (!app) return;

    // Remote asset loading
    if (character && character !== 'ASSET') {
      const path = `${ASSETS_PATH}${character}.skel`;
      engine
        .loadFromUrl(path, app)
        .then((instance) => {
          setupDrag(instance);
          const raw = instance.raw as any;
          app.stage.addChild(raw);

          toast.update(toastId!, {
            render: 'Spine rendered successfully',
            type: 'success',
            isLoading: false,
            autoClose: 2500,
          });

          setSpine(instance);
        })
        .catch((err: Error) => {
          toast.update(toastId!, {
            render: err.message,
            type: 'error',
            isLoading: false,
            autoClose: 2500,
          });
        });
    }

    // Uploaded asset
    if (uploadedSpine) {
      uploadedSpine.setPosition(app.screen.width / 2, app.screen.height / 1.2);
      uploadedSpine.setScale(0.5, 0.5);
      setupDrag(uploadedSpine);
      const raw = uploadedSpine.raw as any;
      app.stage.addChild(raw);

      toast.update(toastId!, {
        render: 'Spine rendered successfully',
        type: 'success',
        isLoading: false,
        autoClose: 2500,
      });

      setSpine(uploadedSpine);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [app, character, uploadedSpine]);

  const handleRemove = () => setVisible(false);

  if (!spine || !visible) return null;

  return (
    <SpriteCard
      spine={spine}
      name={name}
      skin={character ?? name}
      isExpanded={isExpanded}
      onClick={onClick}
      onRemove={handleRemove}
    />
  );
}
