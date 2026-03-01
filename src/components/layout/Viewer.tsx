import { Chip, Tooltip } from '@nextui-org/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBone } from '@fortawesome/free-solid-svg-icons';
import DarkModeToggle from './DarkModeToggle';
import VideoRecordBar from '@/components/video/VideoRecordBar';
import { getSupportedVersions } from '@/engine';

export default function Viewer() {
  const versions = getSupportedVersions().join(', ');

  return (
    <>
      <DarkModeToggle />
      <div className="w-full h-full flex flex-col">
        <canvas
          id="app"
          width="500"
          height="500"
          className="m-auto shadow-2xl rounded-md"
        />

        <footer className="w-full z-10 h-16 shadow-[0_-1px_10px_5px_rgba(0_0_0_/0.1)] bg-light-background dark:bg-dark-background flex items-center justify-between relative">
          <div className="absolute bg-gradient-to-r from-teal-200 to-teal-500 inset-0 mix-blend-multiply" />
          <VideoRecordBar canvasId="app" />
          <Tooltip content={`Requires Spine v${versions}`} color="warning" delay={200}>
            <Chip
              startContent={<FontAwesomeIcon className="mx-1" icon={faBone} />}
              classNames={{
                base: 'bg-light-background dark:bg-dark-background border-1 border-white z-10 text-slate-200 brightness-75 hover:brightness-100 transition-all duration-300 mr-5',
                content: 'shadow-black text-slate-200 font-bold',
              }}
            >
              Supported: {versions}
            </Chip>
          </Tooltip>
        </footer>
      </div>
    </>
  );
}
