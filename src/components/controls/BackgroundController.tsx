import { Input, Button } from '@nextui-org/react';
import { useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquare } from '@fortawesome/free-solid-svg-icons';
import * as PIXI from 'pixi.js';
import { useAppContext } from '@/context';

function ColorPicker({ background }: { background: PIXI.Sprite | null }) {
  const { app } = useAppContext();
  const [color, setColor] = useState('#000000');
  const colorInputRef = useRef<HTMLInputElement>(null);

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (background && app) app.stage.removeChild(background);
    setColor(e.target.value);
    if (app) app.renderer.background.color = e.target.value;
  };

  return (
    <>
      <Input
        classNames={{
          base: 'w-44 relative',
          label: 'text-white font-bold text-center group-data-[filled-within=true]:left-[20%]',
        }}
        name="colorPicker"
        id="colorPicker"
        placeholder="0x000000"
        label="Background color"
        labelPlacement="outside"
        value={color}
        onChange={handleColorChange}
        onClick={() => colorInputRef.current?.click()}
        endContent={
          <div className="absolute inset-y-0 right-0 flex items-center mx-3">
            <span style={{ color }}>
              <FontAwesomeIcon icon={faSquare} />
            </span>
          </div>
        }
      />
      <input
        ref={colorInputRef}
        type="color"
        className="absolute top-[35%] left-6 -z-10 h-0"
        aria-label="pickercolor"
        value={color}
        onChange={handleColorChange}
      />
    </>
  );
}

function UploadBackground({
  setBackground,
  background,
}: {
  setBackground: (bg: PIXI.Sprite) => void;
  background: PIXI.Sprite | null;
}) {
  const { app } = useAppContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !app) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      if (background) app.stage.removeChild(background);
      const newBg = PIXI.Sprite.from(ev.target?.result as string);
      newBg.width = app.screen.width;
      newBg.height = app.screen.height;
      app.stage.addChildAt(newBg, 0);
      setBackground(newBg);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="m-auto">
      <span className="block w-44 font-bold text-white text-center">Import asset</span>
      <Button
        className="w-44 text-md font-semibold text-white"
        size="sm"
        color="success"
        onClick={() => fileInputRef.current?.click()}
      >
        Upload
      </Button>
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".png,.jpg,.jpeg"
        onChange={handleFileChange}
      />
    </div>
  );
}

interface Props {
  isHidden: boolean;
}

export default function BackgroundController({ isHidden }: Props) {
  const [background, setBackground] = useState<PIXI.Sprite | null>(null);

  return (
    <div
      className={`${
        isHidden ? 'h-0' : 'h-[180px]'
      } flex flex-col justify-center gap-2 bg-blue-700 mx-auto w-[90%] rounded-md overflow-hidden border-t-2 border-blue-700 transition-all`}
    >
      <div className="flex flex-col items-center relative mt-2">
        <ColorPicker background={background} />
      </div>
      <h1 className="flex justify-center w-full text-white font-bold">--- Or ---</h1>
      <UploadBackground setBackground={setBackground} background={background} />
    </div>
  );
}
