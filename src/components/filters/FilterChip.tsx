import { Chip } from '@nextui-org/react';

interface Props {
  filter: string;
  selectedFilter: string | null;
  onSelect: (filter: string) => void;
  onClear: () => void;
}

export default function FilterChip({ filter, selectedFilter, onSelect, onClear }: Props) {
  const isActive = filter === selectedFilter;

  return (
    <Chip
      classNames={{
        base:
          (isActive ? 'bg-green-500' : 'cursor-pointer bg-light-background dark:bg-dark-background') +
          ' hover:brightness-90 transition-all duration-300 border-small border-white/50',
        content: 'text-white',
        closeButton: 'hover:bg-white/5 active:bg-white/10 text-white',
      }}
      onClick={() => onSelect(filter)}
      onClose={isActive ? onClear : undefined}
    >
      {filter}
    </Chip>
  );
}
