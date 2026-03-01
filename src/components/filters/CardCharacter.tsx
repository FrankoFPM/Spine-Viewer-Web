import { Chip } from '@nextui-org/react';
import { useState } from 'react';
import SkinsModal from '@/components/modals/SkinsModal';
import type { CharacterData } from '@/types';

interface Props {
  name: string;
  faction: string;
  base: CharacterData;
  onOpenChange: () => void;
}

export default function CardCharacter({ name, faction, base, onOpenChange }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const factionClass = faction.toLowerCase().replace(' ', '-').replace('@', 'a');

  return (
    <>
      <Chip
        className="text-white min-w-[120px] max-w-[120px] hover:brightness-90 cursor-pointer"
        variant="dot"
        classNames={{
          base: factionClass,
          dot: `bg-${factionClass}`,
          content: 'truncate pr-1',
        }}
        endContent={<span className="rounded-full bg-green-500" />}
        onClick={() => setIsOpen(true)}
      >
        {name}
      </Chip>
      <SkinsModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        name={name}
        base={base}
        onOpenChange={onOpenChange}
      />
    </>
  );
}
