import { Slider, Tooltip, Checkbox, Select, SelectItem, Button } from '@nextui-org/react';
import { useState } from 'react';
import type { SpineInstance } from '@/types';

// ---- Reusable range slider ----

interface RangeProps {
  name: string;
  min: number;
  max: number;
  step: number;
  initValue: number;
  onChange: (v: number) => void;
}

function RangeController({ name, min, max, step, initValue, onChange }: RangeProps) {
  const [value, setValue] = useState(initValue);
  const [inputValue, setInputValue] = useState(String(initValue));

  const handleChange = (v: number | number[]) => {
    const num = Array.isArray(v) ? v[0] : v;
    if (isNaN(num)) return;
    setValue(num);
    setInputValue(String(num));
    onChange(num);
  };

  return (
    <Slider
      label={name}
      step={step}
      maxValue={max}
      minValue={min}
      defaultValue={initValue}
      size="sm"
      classNames={{
        base: 'w-[80%]',
        label: 'text-large text-white font-bold',
      }}
      renderValue={({ ...props }) => (
        <output {...props}>
          <Tooltip
            className="text-tiny text-default-500 rounded-md"
            content="Press Enter to confirm"
            placement="right"
          >
            <input
              className="px-1 py-0.5 w-12 text-right text-small text-default-700 font-medium bg-default-100 outline-none transition-colors rounded-small border-medium border-transparent hover:border-primary focus:border-primary"
              type="text"
              aria-label={`${name} value`}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !isNaN(Number(inputValue))) {
                  const num = Number(inputValue);
                  setValue(num);
                  onChange(num);
                }
              }}
            />
          </Tooltip>
        </output>
      )}
      value={value}
      onChange={handleChange}
    />
  );
}

// ---- Main controller ----

interface Props {
  spine: SpineInstance;
  onRemove: () => void;
}

export default function SpriteController({ spine, onRemove }: Props) {
  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);

  const handleFlipX = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setFlipX(checked);
    const s = spine.getScale();
    spine.setScale(checked ? -Math.abs(s.x) : Math.abs(s.x), s.y);
  };

  const handleFlipY = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setFlipY(checked);
    const s = spine.getScale();
    spine.setScale(s.x, checked ? -Math.abs(s.y) : Math.abs(s.y));
  };

  const handleZoom = (zoom: number) => {
    const s = spine.getScale();
    spine.setScale(s.x < 0 ? -zoom : zoom, s.y < 0 ? -zoom : zoom);
  };

  const handleSpeed = (speed: number) => {
    spine.setTimeScale(speed);
  };

  const handleAnimation = (e: React.ChangeEvent<HTMLSelectElement>) => {
    spine.setAnimation(e.target.value);
  };

  const handleRemove = () => {
    spine.destroy();
    onRemove();
  };

  return (
    <>
      <RangeController name="Zoom" min={0} max={1} step={0.01} initValue={0.5} onChange={handleZoom} />
      <RangeController name="Speed" min={0} max={10} step={0.01} initValue={1} onChange={handleSpeed} />

      <div className="m-2 flex gap-2 justify-evenly w-full items-center">
        <Checkbox
          isSelected={flipX}
          onChange={handleFlipX}
          color="primary"
          classNames={{ base: 'font-bold', label: 'text-white' }}
        >
          Flip X
        </Checkbox>
        <Checkbox
          isSelected={flipY}
          onChange={handleFlipY}
          color="primary"
          classNames={{ base: 'font-bold', label: 'text-white' }}
        >
          Flip Y
        </Checkbox>
      </div>

      <Select
        label="Animations"
        placeholder="Select an animation"
        labelPlacement="outside"
        classNames={{
          base: 'white font-bold w-[80%]',
          trigger:
            'bg-light-background border-2 accent-blue-200 data-[focus=true]:border-blue-800 data-[open=true]:border-blue-800',
          label: 'text-large text-white font-bold',
          value: 'text-white font-semibold',
        }}
        size="sm"
        variant="bordered"
        onChange={handleAnimation}
      >
        {spine.animations.map((anim) => (
          <SelectItem key={anim} value={anim}>
            {anim}
          </SelectItem>
        ))}
      </Select>

      <Button size="sm" className="text-xs font-semibold my-1" color="danger" onClick={handleRemove}>
        Remove
      </Button>
    </>
  );
}
