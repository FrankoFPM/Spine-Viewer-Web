import { Divider, Input, Pagination } from '@nextui-org/react';
import { useState, useEffect, useCallback } from 'react';
import factionsList from '@/data/factions.json';
import typeClassList from '@/data/TypeClass.json';
import groupTypeMap from '@/data/groupType.json';
import MainData from '@/data/mainData.json';
import FilterChip from './FilterChip';
import CardCharacter from './CardCharacter';
import UploadAssets from '@/components/upload/UploadAssets';
import { ITEMS_PER_PAGE } from '@/constants';
import type { CharacterData } from '@/types';

interface Props {
  onOpenChange: () => void;
}

const allCharacters = Object.values(MainData) as CharacterData[];
const groupTypes = groupTypeMap as Record<string, string[]>;

export default function Filter({ onOpenChange }: Props) {
  const [selectedFaction, setSelectedFaction] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [filteredFactions, setFilteredFactions] = useState<string[]>(factionsList);
  const [filteredTypes, setFilteredTypes] = useState<string[]>(typeClassList);
  const [inputValue, setInputValue] = useState('');
  const [page, setPage] = useState(0);
  const [filteredCharacters, setFilteredCharacters] = useState<CharacterData[]>([]);
  const [totalPages, setTotalPages] = useState(Math.ceil(allCharacters.length / ITEMS_PER_PAGE));

  const filterCharacters = useCallback(() => {
    return allCharacters.filter((ch) => {
      if (inputValue) return ch.name.toLowerCase().includes(inputValue.toLowerCase());
      if (selectedFaction && selectedType) return ch.group === selectedFaction && ch.type === selectedType;
      if (selectedFaction) return ch.group === selectedFaction;
      if (selectedType) return ch.type === selectedType;
      return true;
    });
  }, [inputValue, selectedFaction, selectedType]);

  useEffect(() => {
    setFilteredTypes(selectedFaction ? (groupTypes[selectedFaction] ?? typeClassList) : typeClassList);
    setFilteredFactions(
      selectedType
        ? Object.keys(groupTypes).filter((f) => groupTypes[f]?.includes(selectedType))
        : factionsList,
    );
    const chars = filterCharacters();
    setFilteredCharacters(chars);
    setTotalPages(Math.ceil(chars.length / ITEMS_PER_PAGE));
  }, [selectedFaction, selectedType, filterCharacters]);

  return (
    <>
      <h1 className="font-semibold text-lg">Faction</h1>
      <div className="flex flex-wrap justify-between gap-2">
        {(selectedFaction ? [selectedFaction] : filteredFactions).map((f) => (
          <FilterChip
            key={f}
            filter={f}
            selectedFilter={selectedFaction}
            onSelect={setSelectedFaction}
            onClear={() => setSelectedFaction(null)}
          />
        ))}
      </div>

      <h1 className="font-semibold text-lg">Class</h1>
      <div className="flex flex-wrap justify-between gap-2">
        {(selectedType ? [selectedType] : filteredTypes).map((t) => (
          <FilterChip
            key={t}
            filter={t}
            selectedFilter={selectedType}
            onSelect={setSelectedType}
            onClear={() => setSelectedType(null)}
          />
        ))}
      </div>

      <Divider className="mt-4 bg-white" />
      <div className="flex items-center">
        <UploadAssets onOpenChange={onOpenChange} />
        <Input
          label="Character"
          className="max-w-xs ml-auto"
          size="sm"
          labelPlacement="outside"
          classNames={{ label: 'group-data-[filled-within=true]:text-white' }}
          onChange={(e) => setInputValue(e.target.value)}
          description="Search all factions and classes"
        />
      </div>
      <Divider className="mb-4 bg-white" />

      <div className="flex flex-wrap justify-between gap-3">
        {filteredCharacters
          .slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE)
          .map((ch, i) => (
            <CardCharacter
              key={`${ch.name}_${ch.group}_${i}`}
              name={ch.name}
              faction={ch.group}
              base={ch}
              onOpenChange={onOpenChange}
            />
          ))}
      </div>

      <Pagination
        isCompact
        showControls
        total={totalPages}
        initialPage={1}
        onChange={(p) => setPage(p - 1)}
        className="flex justify-center my-2"
        classNames={{
          item: 'text-white bg-transparent [&[data-hover=true]:not([data-active=true])]:bg-blue-800/50',
          wrapper: 'bg-light-background dark:bg-dark-background',
          prev: 'bg-transparent [&[data-hover=true]:not([data-active=true])]:bg-blue-800/50 text-white',
          next: 'bg-transparent [&[data-hover=true]:not([data-active=true])]:bg-blue-800/50 text-white',
        }}
        siblings={3}
      />
    </>
  );
}
