import { faFolder } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Button, Badge } from '@nextui-org/react';
import { useVideoRecorder } from '@/hooks';
import VideoModal from '@/components/modals/VideoModal';
import { useState } from 'react';

interface Props {
  canvasId: string;
}

export default function VideoRecordBar({ canvasId }: Props) {
  const { isRecording, urls, elapsed, toggle } = useVideoRecorder(canvasId);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="ml-5 flex gap-3 z-50 h-full items-center">
      <Button
        color="danger"
        startContent={
          <div
            className={`bg-white h-3 w-3 rounded-full transition-all ${
              isRecording ? 'animate-pulsate bg-red-800' : ''
            }`}
          />
        }
        onClick={toggle}
        className={`${isRecording ? 'bg-red-500' : ''} min-w-28 transition-all duration-400`}
      >
        {isRecording ? `Stop (${elapsed}s)` : 'Record'}
      </Button>
      <Badge content={urls.length} color="warning" showOutline={false}>
        <Button color="primary" className="min-w-unit-sm" onClick={() => setIsModalOpen(true)}>
          <FontAwesomeIcon icon={faFolder} />
        </Button>
      </Badge>
      <VideoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} urls={urls} />
    </div>
  );
}
