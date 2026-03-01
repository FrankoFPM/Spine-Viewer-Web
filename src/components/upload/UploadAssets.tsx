import { Button } from '@nextui-org/react';
import { useRef, useState } from 'react';
import * as PIXI from 'pixi.js';
import '@pixi-spine/all-3.8';
import { useAssetsContext, useToastContext } from '@/context';
import { toast } from 'react-toastify';
import { createEngine } from '@/engine';

interface Props {
  onOpenChange: () => void;
}

export default function UploadAssets({ onOpenChange }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [fileData, setFileData] = useState<Record<string, string> | null>(null);
  const [active, setActive] = useState(true);
  const [nameFile, setNameFile] = useState('');

  const { assets, setAssets } = useAssetsContext();
  const { setToastId } = useToastContext();

  const engine = createEngine();

  async function loadAssets(urlObject: Record<string, string>) {
    const idToast = toast.loading('Please wait...');
    setToastId(idToast);

    try {
      const response = await fetch(urlObject.skel);
      const blob = await response.blob();
      const arrayBuffer = await blob.arrayBuffer();

      const id = assets[assets.length - 1].id;
      const timestamp = Date.now();
      const spineName = `sprite${id}_${timestamp}`;

      // Load atlas text
      PIXI.Assets.add({
        alias: spineName,
        src: urlObject.atlas,
        loadParser: 'loadTxt',
        data: { image: PIXI.BaseTexture.from(urlObject.png) },
      });

      const atlasText = (await PIXI.Assets.load(spineName)) as string;

      const instance = await engine.loadFromAssets(arrayBuffer, atlasText, urlObject.png);

      setAssets((prev) => [...prev, { name: nameFile, id: id + 1, spine: instance }]);
    } catch (err: any) {
      toast.update(idToast, {
        render: err.message || 'Spine render error',
        type: 'error',
        isLoading: false,
        autoClose: 2000,
      });
      if (err.message?.includes('Incompatible')) {
        toast.error(err.message);
      }
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFiles([]);
    const newFiles = Array.from(event.target.files ?? []);

    if (newFiles.length > 3) {
      toast.error('You cannot upload more than 3 files at a time.');
      return;
    }

    const fileMap: Record<string, Set<string>> = {};
    const uploadedUrls: Record<string, string> = {};

    for (const file of newFiles) {
      const baseName = file.name.split('.').slice(0, -1).join('.');
      const ext = file.name.split('.').pop()!;

      if (!fileMap[baseName]) fileMap[baseName] = new Set();
      if (fileMap[baseName].has(ext)) {
        toast.error(`File ${baseName}.${ext} already uploaded`);
        return;
      }

      uploadedUrls[ext] = URL.createObjectURL(file);
      fileMap[baseName].add(ext);
    }

    const baseNames = Object.keys(fileMap);
    setNameFile(baseNames[0] ?? '');
    setFileData(uploadedUrls);

    if (
      baseNames.length !== 1 ||
      !fileMap[baseNames[0]].has('skel') ||
      !fileMap[baseNames[0]].has('atlas') ||
      !fileMap[baseNames[0]].has('png')
    ) {
      toast.error('Upload exactly 3 files: .skel, .atlas, .png with same base name');
      return;
    }

    setFiles(newFiles);
    setActive(false);
  };

  const handleRender = () => {
    if (fileData) loadAssets(fileData);
    setActive(true);
    onOpenChange();
  };

  return (
    <div className="flex items-center gap-2 mb-2 relative h-full">
      <Button
        color="success"
        className="text-white font-semibold"
        onClick={() => fileRef.current?.click()}
      >
        Upload Assets
      </Button>
      <input
        type="file"
        className="hidden"
        ref={fileRef}
        accept=".skel,.atlas,.png"
        multiple
        onChange={handleFileChange}
      />
      <div className="absolute bottom-[-20px] w-80">
        {files.map((file, i) => (
          <span key={i} className="text-xs font-semibold">
            {file.name} |
          </span>
        ))}
      </div>
      <Button
        isDisabled={active}
        color="warning"
        className="text-white font-semibold"
        onClick={handleRender}
      >
        GO
      </Button>
    </div>
  );
}
