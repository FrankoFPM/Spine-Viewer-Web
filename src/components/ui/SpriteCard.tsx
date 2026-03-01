import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import SpriteController from '@/components/controls/SpriteController';
import { resolveSkinLabel } from '@/constants';
import type { SpineInstance } from '@/types';

interface Props {
  spine: SpineInstance;
  name: string;
  skin: string;
  isExpanded: boolean;
  onClick: () => void;
  onRemove: () => void;
}

export default function SpriteCard({ spine, name, skin, isExpanded, onClick, onRemove }: Props) {
  const skinLabel = resolveSkinLabel(skin);

  return (
    <div
      className={`overflow-hidden ${
        isExpanded ? 'max-h-[350px] shadow-white' : 'max-h-9 hover:brightness-110'
      } transition-all bg-light-background dark:bg-dark-background rounded-md shadow-md`}
    >
      <div
        className="flex items-center justify-center gap-4 text-white h-9 cursor-pointer"
        onClick={onClick}
      >
        <h1 className="max-w-[50%] overflow-hidden whitespace-nowrap text-ellipsis text-base font-bold capitalize">
          {name}
        </h1>
        <span className="whitespace-nowrap text-ellipsis font-normal capitalize text-xs">
          {skinLabel}
        </span>
        <FontAwesomeIcon
          icon={faChevronRight}
          className={`${isExpanded ? 'rotate-90' : 'rotate-0'} transition-all`}
        />
      </div>
      <div className="flex flex-col items-center gap-1 my-2">
        <SpriteController spine={spine} onRemove={onRemove} />
      </div>
    </div>
  );
}
