import { useState } from 'react';
import { Button } from '@nextui-org/react';
import BackgroundController from './BackgroundController';
import AddSpriteModal from '@/components/modals/AddSpriteModal';

export default function BottomButtons() {
  const [isHidden, setIsHidden] = useState(true);

  return (
    <div className="mt-auto mb-2 flex flex-col gap-2">
      <BackgroundController isHidden={isHidden} />
      <div className="flex flex-col gap-2 w-[80%] m-auto">
        <Button
          color="primary"
          size="sm"
          className="font-bold text-md"
          onClick={() => setIsHidden((h) => !h)}
        >
          BACKGROUND
        </Button>
        <AddSpriteModal />
      </div>
    </div>
  );
}
