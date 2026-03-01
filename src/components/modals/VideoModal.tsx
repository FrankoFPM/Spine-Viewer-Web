import { faArrowDown, faPause, faPlay, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Skeleton,
} from '@nextui-org/react';
import { createRef, useEffect, useRef, useState } from 'react';

interface Props {
  urls: string[];
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoModal({ urls, isOpen, onClose }: Props) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [playingStates, setPlayingStates] = useState<Record<number, boolean>>({});
  const videoRefs = useRef<React.RefObject<HTMLVideoElement>[]>([]);

  useEffect(() => {
    videoRefs.current = urls.map((_, i) => videoRefs.current[i] || createRef<HTMLVideoElement>());
  }, [urls]);

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onClose}
      backdrop="blur"
      className="bg-opacity-60"
      classNames={{
        backdrop: 'backdrop-opacity-80',
        base: 'bg-blue-900 bg-opacity-80 dark:bg-blue-900 dark:bg-opacity-80 text-white',
        header: 'border-b-[1px] border-white',
        footer: 'border-t-[1px] border-white',
      }}
      size="3xl"
    >
      <ModalContent>
        {(onModalClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">Recorded videos</ModalHeader>
            <ModalBody>
              <div className="flex flex-wrap gap-4 justify-around">
                {urls.length > 0 ? (
                  urls.map((url, i) => (
                    <div key={i} className="relative">
                      <Skeleton className="rounded-lg overflow-visible" isLoaded={isLoaded}>
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          <video
                            ref={videoRefs.current[i]}
                            className="w-auto h-32 object-cover rounded-lg cursor-pointer"
                            src={url}
                            onLoadedData={() => setIsLoaded(true)}
                            loop
                          />
                        </a>
                        {isLoaded && (
                          <div className="w-9 h-16 absolute z-50 right-0 top-1/2 -translate-y-1/2 translate-x-1/2 flex gap-1 flex-col">
                            <Button
                              className="min-w-unit-sm text-white w-9"
                              size="sm"
                              color="success"
                              onClick={() => {
                                setPlayingStates((s) => ({ ...s, [i]: !s[i] }));
                                const vid = videoRefs.current[i]?.current;
                                if (!vid) return;
                                playingStates[i] ? vid.pause() : vid.play();
                              }}
                            >
                              <FontAwesomeIcon icon={playingStates[i] ? faPause : faPlay} />
                            </Button>
                            <a href={url} download="spine_rec.mp4">
                              <Button className="min-w-unit-sm w-9" size="sm" color="warning">
                                <FontAwesomeIcon icon={faArrowDown} />
                              </Button>
                            </a>
                          </div>
                        )}
                      </Skeleton>
                    </div>
                  ))
                ) : (
                  <div className="my-5 flex items-center flex-col gap-2">
                    <FontAwesomeIcon icon={faTriangleExclamation} className="text-5xl" />
                    <p className="text-center">
                      No videos available.
                      <br />
                      Please record a video to continue.
                    </p>
                  </div>
                )}
              </div>
            </ModalBody>
            <ModalFooter>
              <p className="text-sm text-red-500 my-auto font-semibold">
                Note: Videos are not saved when you close or refresh this app
              </p>
              <Button color="danger" variant="shadow" onPress={onModalClose}>
                Close
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
