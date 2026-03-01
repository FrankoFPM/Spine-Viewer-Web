import { useCallback, useRef, useState } from 'react';

export function useVideoRecorder(canvasId: string) {
  const [isRecording, setIsRecording] = useState(false);
  const [urls, setUrls] = useState<string[]>([]);
  const [elapsed, setElapsed] = useState(0);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
    if (!canvas) return;

    setIsRecording(true);
    setElapsed(0);

    timerRef.current = setInterval(() => setElapsed((t) => t + 1), 1000);

    const gl = canvas.getContext('webgl2');
    if (!gl) return;

    const stream = (gl.canvas as HTMLCanvasElement).captureStream();
    const options = { mimeType: 'video/webm; codecs=vp9', bitsPerSecond: 510000 };
    const recorder = new MediaRecorder(stream, options);
    recorderRef.current = recorder;
    chunksRef.current = [];

    recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      setUrls((prev) => [...prev, url]);
    };

    recorder.start();
  }, [canvasId]);

  const stop = useCallback(() => {
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    recorderRef.current?.stop();
  }, []);

  const toggle = useCallback(() => {
    isRecording ? stop() : start();
  }, [isRecording, start, stop]);

  return { isRecording, urls, elapsed, toggle } as const;
}
