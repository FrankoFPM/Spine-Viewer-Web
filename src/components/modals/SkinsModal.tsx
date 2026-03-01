import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from '@nextui-org/react';
import { useSpriteContext, useToastContext } from '@/context';
import { toast } from 'react-toastify';
import { resolveSkinLabel } from '@/constants';
import type { CharacterData } from '@/types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  base: CharacterData;
  onOpenChange: () => void;
}

export default function SkinsModal({ isOpen, onClose, name, base, onOpenChange }: Props) {
  const { addSprite } = useSpriteContext();
  const { setToastId } = useToastContext();

  const handleSelect = (skin: string) => {
    addSprite({ asset: skin, name });
    onClose();
    onOpenChange();
    setToastId(toast.loading('Please wait...'));
  };

  const factionClass = base.group.toLowerCase().replace(' ', '-').replace('@', 'a');

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onClose}
      backdrop="blur"
      className="bg-opacity-60"
      classNames={{
        backdrop: 'backdrop-opacity-80',
        base: `${factionClass} bg-opacity-80 dark:bg-blue-900 dark:bg-opacity-80 text-white`,
        header: 'border-b-[1px] border-white',
        footer: 'border-t-[1px] border-white',
        closeButton: 'hover:bg-white/5 active:bg-white/10 text-white',
      }}
      size="xs"
      placement="center"
    >
      <ModalContent>
        {(onModalClose) => (
          <>
            <ModalHeader className="flex justify-center gap-1 text-3xl">
              {base.name}
            </ModalHeader>
            <ModalBody>
              <h1 className="font-semibold">Information</h1>
              <p>Faction: {base.group}</p>
              <p>Type: {base.type}</p>
              <div>
                <h1 className="font-semibold">Available Skins</h1>
                <div className="grid grid-cols-2 rounded-md overflow-hidden">
                  {base.skin.map((skin, i) => (
                    <Button
                      key={i}
                      color="primary"
                      variant="shadow"
                      className={`text-white min-w-32 ${
                        base.skin.length % 2 !== 0 && i === base.skin.length - 1 ? 'col-span-2' : ''
                      }`}
                      radius="none"
                      onClick={() => handleSelect(skin)}
                    >
                      <div className="truncate">{resolveSkinLabel(skin)}</div>
                    </Button>
                  ))}
                </div>
              </div>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="shadow" onPress={onModalClose}>
                Cancel
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
