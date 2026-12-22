import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Pause, Play, RotateCcw, Square } from 'lucide-react';
import { ADMIN_EMAIL, ADMIN_NAME } from '../types/studyhub';

const WIDTH = 1280;
const HEIGHT = 720;
const SCENE_DURATION = 4.5;
const SCENES = [
  { id: 0, label: '1. Intro' },
  { id: 1, label: '2. Subjects' },
  { id: 2, label: '3. Features' },
  { id: 3, label: '4. Install App' },
  { id: 4, label: '5. Contact' },
];
const TOTAL_DURATION = SCENE_DURATION * SCENES.length;

function clamp(v: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const c = clamp(t);
  return 1 - Math.pow(1 - c, 3);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function drawBookMark(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  const half = size / 2;
  ctx.save();
  ctx.translate(cx - half, cy - half);

  ctx.fillStyle = '#1d3668';
  drawRoundedRect(ctx, 0, 0, size, size, size * 0.22);
  ctx.fill();

  const px = size * 0.2;
  const py = size * 0.24;
  const pw = size * 0.285;
  const ph = size * 0.52;

  ctx.fillStyle = '#ffffff';
  drawRoundedRect(ctx, px, py, pw, ph, size * 0.04);
  ctx.fill();

  ctx.fillStyle = '#dbe5ff';
  drawRoundedRect(ctx, size * 0.515, py, pw, ph, size * 0.04);
  ctx.fill();

  ctx.fillStyle = '#254edb';
  ctx.fillRect(size * 0.485, py + size * 0.02, size * 0.03, ph - size * 0.04);

  ctx.fillStyle = '#bfd0fa';
  for (let i = 0; i < 3; i++) {
    drawRoundedRect(ctx, px + size * 0.05, py + size * (0.12 + i * 0.11), pw * 0.65, size * 0.038, size * 0.015);
    ctx.fill();
  }

  ctx.fillStyle = '#809cf0';
  for (let i = 0; i < 3; i++) {
    drawRoundedRect(ctx, size * 0.565, py + size * (0.12 + i * 0.11), pw * 0.65, size * 0.038, size * 0.015);
    ctx.fill();
  }

  ctx.restore();
}

function drawScene(ctx: CanvasRenderingContext2D, time: number) {
  const clampedTime = clamp(time, 0, TOTAL_DURATION - 0.001);
  const sceneIndex = Math.floor(clampedTime / SCENE_DURATION);
  const localT = clampedTime - sceneIndex * SCENE_DURATION;
  const enter = easeOutCubic(localT / 0.85);
  const exit = localT > SCENE_DURATION - 0.45 ? 1 - clamp((localT - (SCENE_DURATION - 0.45)) / 0.45) : 1;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  if (sceneIndex === 0) {
    // Deep Navy Intro
    const grad = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    grad.addColorStop(0, '#0d1933');
    grad.addColorStop(1, '#1d3c8a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    ctx.globalAlpha = enter * exit;
    ctx.translate(0, (1 - enter) * 28);

    drawBookMark(ctx, WIDTH / 2, 220, 118);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#a5bfff';
    ctx.font = '600 22px "DM Sans", system-ui, sans-serif';
    ctx.fillText('YOUR DIGITAL CLASSROOM · CLASS 8', WIDTH / 2, 336);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 84px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('StudyHub', WIDTH / 2, 428);

    ctx.fillStyle = '#dce5ff';
    ctx.font = '500 30px "DM Sans", system-ui, sans-serif';
    ctx.fillText(`Notes, homework & lectures managed by Admin ${ADMIN_NAME}`, WIDTH / 2, 492);

    ctx.restore();
  } else if (sceneIndex === 1) {
    // New NCERT Subjects
    ctx.fillStyle = '#f7f8fb';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    ctx.globalAlpha = exit;
    ctx.textAlign = 'left';

    ctx.fillStyle = '#254edb';
    ctx.font = '600 22px "DM Sans", system-ui, sans-serif';
    ctx.fillText('NEW NCERT CLASS 8 CURRICULUM', 96, 118);

    ctx.fillStyle = '#152238';
    ctx.font = '800 54px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('All 7 subjects in one place', 96, 184);

    const cards = [
      ['01', 'Mathematics', 'Ganita Prakash'],
      ['02', 'Science', 'Curiosity'],
      ['03', 'English', 'Poorvi'],
      ['04', 'Social Science', 'Exploring Society'],
      ['05', 'Hindi', 'Malhar (मल्हार)'],
      ['06', 'Sanskrit', 'Deepakam (दीपकम्)'],
      ['07', 'Computer', 'Digital Literacy'],
    ];

    cards.forEach(([num, title, sub], i) => {
      const col = i < 4 ? i : i - 4;
      const row = i < 4 ? 0 : 1;
      const cw = i < 4 ? 256 : 346;
      const ch = 158;
      const gap = 22;
      const x = 96 + col * (cw + gap);
      const y = 248 + row * (ch + gap);

      const cardProgress = easeOutCubic((localT - i * 0.14) / 0.65);
      ctx.save();
      ctx.globalAlpha = cardProgress * exit;
      ctx.translate(0, (1 - cardProgress) * 26);

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#d9e1ee';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, x, y, cw, ch, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#254edb';
      ctx.font = '600 18px "IBM Plex Mono", monospace';
      ctx.fillText(num, x + 26, y + 46);

      ctx.fillStyle = '#152238';
      ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(title, x + 26, y + 92);

      ctx.fillStyle = '#5a677e';
      ctx.font = '500 19px "DM Sans", system-ui, sans-serif';
      ctx.fillText(sub, x + 26, y + 128);

      ctx.restore();
    });

    ctx.restore();
  } else if (sceneIndex === 2) {
    // Key Student Features
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    ctx.globalAlpha = exit;
    ctx.textAlign = 'left';

    ctx.fillStyle = '#254edb';
    ctx.font = '600 22px "DM Sans", system-ui, sans-serif';
    ctx.fillText('NO STUDENT LOGIN REQUIRED', 96, 120);

    ctx.fillStyle = '#152238';
    ctx.font = '800 54px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Open the link and start learning', 96, 186);

    const items = [
      ['Chapter Notes & PDFs', 'Clear revision summaries plus links to official NCERT textbooks.'],
      ['Homework & Assignments', 'Daily practice sets and exam-focused important questions.'],
      ['Embedded Video Lectures', 'Watch curated YouTube lessons directly inside StudyHub.'],
      ['Class Notice Board', 'Instant exam alerts, deadlines, and updates from Admin Vansh.'],
    ];

    items.forEach(([heading, desc], i) => {
      const p = easeOutCubic((localT - i * 0.22) / 0.65);
      const y = 256 + i * 98;
      ctx.save();
      ctx.globalAlpha = p * exit;
      ctx.translate((1 - p) * -28, 0);

      ctx.fillStyle = '#eef2ff';
      drawRoundedRect(ctx, 96, y - 34, 52, 52, 14);
      ctx.fill();

      ctx.fillStyle = '#254edb';
      ctx.font = '700 22px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`0${i + 1}`, 122, y + 1);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#152238';
      ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(heading, 174, y - 6);

      ctx.fillStyle = '#5a677e';
      ctx.font = '400 22px "DM Sans", system-ui, sans-serif';
      ctx.fillText(desc, 174, y + 28);

      ctx.restore();
    });

    ctx.restore();
  } else if (sceneIndex === 3) {
    // Install as Mobile App (PWA)
    ctx.fillStyle = '#f7f8fb';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    ctx.globalAlpha = enter * exit;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#254edb';
    ctx.font = '600 22px "DM Sans", system-ui, sans-serif';
    ctx.fillText('INSTALLABLE APP & OFFLINE MODE', 100, 210);

    ctx.fillStyle = '#152238';
    ctx.font = '800 58px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Use StudyHub', 100, 286);
    ctx.fillText('like a mobile app', 100, 356);

    ctx.fillStyle = '#5a677e';
    ctx.font = '400 26px "DM Sans", system-ui, sans-serif';
    ctx.fillText('Add it straight to your Android or iPhone home screen.', 100, 424);
    ctx.fillText('Saved notes stay readable even when offline.', 100, 464);

    // Minimalist Phone Mockup
    const phoneX = 830;
    const phoneY = 104 + (1 - enter) * 44;
    ctx.fillStyle = '#101e3b';
    drawRoundedRect(ctx, phoneX, phoneY, 290, 512, 42);
    ctx.fill();

    ctx.fillStyle = '#f7f8fb';
    drawRoundedRect(ctx, phoneX + 16, phoneY + 20, 258, 472, 28);
    ctx.fill();

    // Notch
    ctx.fillStyle = '#101e3b';
    drawRoundedRect(ctx, phoneX + 100, phoneY + 30, 90, 18, 9);
    ctx.fill();

    drawBookMark(ctx, phoneX + 145, phoneY + 188, 96);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#152238';
    ctx.font = '800 30px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('StudyHub', phoneX + 145, phoneY + 286);

    ctx.fillStyle = '#5a677e';
    ctx.font = '500 18px "DM Sans", system-ui, sans-serif';
    ctx.fillText('Class 8 · Admin Vansh', phoneX + 145, phoneY + 320);

    ctx.fillStyle = '#254edb';
    drawRoundedRect(ctx, phoneX + 48, phoneY + 370, 194, 52, 12);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 19px "DM Sans", system-ui, sans-serif';
    ctx.fillText('Install App', phoneX + 145, phoneY + 403);

    ctx.restore();
  } else {
    // Closing Card with Admin Contact
    const grad = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    grad.addColorStop(0, '#101e3b');
    grad.addColorStop(1, '#254edb');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    ctx.globalAlpha = enter;
    ctx.translate(0, (1 - enter) * 24);
    ctx.textAlign = 'center';

    ctx.fillStyle = '#b9caff';
    ctx.font = '600 22px "DM Sans", system-ui, sans-serif';
    ctx.fillText('STUDYHUB CLASS 8', WIDTH / 2, 232);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 66px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Learn better. Grow together.', WIDTH / 2, 326);

    ctx.fillStyle = '#dce5ff';
    ctx.font = '500 26px "DM Sans", system-ui, sans-serif';
    ctx.fillText(`Admin: ${ADMIN_NAME}  ·  ${ADMIN_EMAIL}`, WIDTH / 2, 412);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    drawRoundedRect(ctx, WIDTH / 2 - 220, 466, 440, 58, 12);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '600 21px "DM Sans", system-ui, sans-serif';
    ctx.fillText('Open link · Explore · Install App', WIDTH / 2, 502);

    ctx.restore();
  }

  // Subtle bottom progress hairline inside video frame
  ctx.fillStyle = 'rgba(15, 23, 42, 0.15)';
  ctx.fillRect(0, HEIGHT - 6, WIDTH, 6);
  ctx.fillStyle = sceneIndex === 0 || sceneIndex === 4 ? '#93c5fd' : '#254edb';
  ctx.fillRect(0, HEIGHT - 6, WIDTH * (clampedTime / TOTAL_DURATION), 6);
}

interface PromoVideoPlayerProps {
  onNotify: (text: string, tone: 'success' | 'error') => void;
}

export function PromoVideoPlayer({ onNotify }: PromoVideoPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const currentTimeRef = useRef(0);
  const recorderRef = useRef<MediaRecorder | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordProgress, setRecordProgress] = useState(0);

  const renderAt = useCallback((t: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawScene(ctx, t);
  }, []);

  useEffect(() => {
    renderAt(0);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => renderAt(currentTimeRef.current));
    }
  }, [renderAt]);

  useEffect(() => {
    if (!isPlaying && !isRecording) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastFrameRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;

      let nextTime = currentTimeRef.current + delta;
      if (nextTime >= TOTAL_DURATION) {
        nextTime = TOTAL_DURATION;
        currentTimeRef.current = nextTime;
        setCurrentTime(nextTime);
        renderAt(nextTime);

        if (isRecording && recorderRef.current && recorderRef.current.state === 'recording') {
          setRecordProgress(100);
          recorderRef.current.stop();
        }
        setIsPlaying(false);
        return;
      }

      currentTimeRef.current = nextTime;
      setCurrentTime(nextTime);
      if (isRecording) {
        setRecordProgress(Math.round((nextTime / TOTAL_DURATION) * 100));
      }
      renderAt(nextTime);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, isRecording, renderAt]);

  const handleTogglePlay = () => {
    if (isRecording) return;
    if (currentTimeRef.current >= TOTAL_DURATION) {
      currentTimeRef.current = 0;
      setCurrentTime(0);
      renderAt(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    if (isRecording) return;
    currentTimeRef.current = 0;
    setCurrentTime(0);
    renderAt(0);
    setIsPlaying(true);
  };

  const handleScrub = (nextVal: number) => {
    if (isRecording) return;
    currentTimeRef.current = nextVal;
    setCurrentTime(nextVal);
    renderAt(nextVal);
  };

  const handleCancelRecording = () => {
    if (recorderRef.current && recorderRef.current.state === 'recording') {
      recorderRef.current.ondataavailable = null;
      recorderRef.current.onstop = null;
      recorderRef.current.stop();
    }
    recorderRef.current = null;
    setIsRecording(false);
    setIsPlaying(false);
    setRecordProgress(0);
  };

  const handleDownloadVideo = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (typeof MediaRecorder === 'undefined' || typeof canvas.captureStream !== 'function') {
      onNotify('Video recording is not supported in this browser. Try Chrome or Edge.', 'error');
      return;
    }

    const mimeCandidates = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m));
    if (!mimeType) {
      onNotify('WebM video export is not supported in this browser.', 'error');
      return;
    }

    try {
      const stream = canvas.captureStream(30);
      const recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 3_000_000,
      });
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'studyhub-class8-intro.webm';
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 3000);
        stream.getTracks().forEach((t) => t.stop());
        recorderRef.current = null;
        setIsRecording(false);
        setRecordProgress(0);
        onNotify('Intro video downloaded (studyhub-class8-intro.webm).', 'success');
      };

      currentTimeRef.current = 0;
      setCurrentTime(0);
      renderAt(0);
      recorderRef.current = recorder;
      setRecordProgress(0);
      setIsRecording(true);
      setIsPlaying(true);
      recorder.start();
    } catch {
      setIsRecording(false);
      setIsPlaying(false);
      onNotify('Could not export video in this browser.', 'error');
    }
  };

  const activeScene = Math.min(
    SCENES.length - 1,
    Math.floor(currentTime / SCENE_DURATION)
  );

  return (
    <div className="bg-white dark:bg-[#0d172b] border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">
      <div className="relative aspect-video w-full bg-[#060b16]">
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          className="w-full h-full block"
        />
        {!isPlaying && !isRecording && currentTime === 0 && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label="Play StudyHub intro video"
            className="absolute inset-0 flex items-center justify-center bg-slate-950/20 hover:bg-slate-950/30 transition-colors cursor-pointer"
          >
            <span className="w-16 h-16 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
              <Play className="w-6 h-6 fill-slate-900 ml-0.5" />
            </span>
          </button>
        )}
      </div>

      {/* Player Controls */}
      <div className="p-4 sm:p-5 space-y-4 border-t border-slate-200 dark:border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={isRecording}
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#101e3b] dark:bg-blue-600 text-white text-xs font-semibold hover:bg-[#1a2f5c] dark:hover:bg-blue-700 transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              disabled={isRecording}
              onClick={handleReplay}
              aria-label="Replay intro video"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/15 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 flex items-center gap-3">
            <label htmlFor="promo-scrubber" className="sr-only">
              Video timeline
            </label>
            <input
              id="promo-scrubber"
              type="range"
              min={0}
              max={TOTAL_DURATION}
              step={0.05}
              value={currentTime}
              disabled={isRecording}
              onChange={(e) => handleScrub(Number(e.target.value))}
              className="flex-1 accent-blue-600 cursor-pointer disabled:cursor-not-allowed"
            />
            <span className="text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums shrink-0">
              {formatSeconds(currentTime)} / {formatSeconds(TOTAL_DURATION)}
            </span>
          </div>

          {!isRecording ? (
            <button
              type="button"
              onClick={handleDownloadVideo}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-semibold hover:from-blue-700 hover:to-violet-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download video</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCancelRecording}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-red-50 dark:bg-red-500/15 text-red-700 dark:text-red-300 text-xs font-semibold hover:bg-red-100 dark:hover:bg-red-500/25 transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>Exporting {recordProgress}% · Cancel</span>
            </button>
          )}
        </div>

        {/* Scene Selector Tabs */}
        <div
          role="tablist"
          aria-label="Video scenes"
          className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-white/10"
        >
          {SCENES.map((scene) => {
            const active = activeScene === scene.id;
            return (
              <button
                key={scene.id}
                role="tab"
                type="button"
                aria-selected={active}
                disabled={isRecording}
                onClick={() => handleScrub(scene.id * SCENE_DURATION + 0.85)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap ${
                  active
                    ? 'bg-blue-50 dark:bg-violet-500/20 text-blue-700 dark:text-violet-200 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
              >
                {scene.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
