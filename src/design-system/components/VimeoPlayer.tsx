'use client';

import { createContext, forwardRef, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ReactPlayer from 'react-player';
import { cn } from '../utils';

// ============================================================================
// Types
// ============================================================================

export interface XQVimeoPlayerProps {
  /** Vimeo video URL or numeric ID (e.g., "1019191082") */
  vimeoUrl: string;
  /** Placeholder image URL */
  thumbnail: string;
  /** Click opens video in modal overlay (default: false) */
  lightbox?: boolean;
  /** Show muted preview on hover (default: false) */
  hoverPreview?: boolean | { src?: string };
  /** Control interface type (default: 'full') */
  controls?: 'full' | 'simple';
  /** Scroll-triggered autoplay for inline mode (default: false) */
  autoplay?: boolean;
  /** Loop video playback (default: false for inline, true for hover) */
  loop?: boolean;
  /** Start muted (default: false, forced true for autoplay/hover) */
  muted?: boolean;
  /** Progress bar, loading spinner color (default: '#21CD4F' brand green) */
  accentColor?: string;
  /** Player background, overlay color (default: '#000000' black) */
  backgroundColor?: string;
  /** Player border radius (default: '0' to match XQ design system) */
  borderRadius?: string;
  /** Close lightbox when video ends (default: true) */
  closeOnEnd?: boolean;
  /** Escape key closes lightbox (default: true) */
  closeOnEscape?: boolean;
  /** Click outside closes lightbox (default: true) */
  closeOnBackdropClick?: boolean;
  /** Aspect ratio (default: '16/9') */
  aspectRatio?: `${number}/${number}`;
  /** Callback when video starts playing */
  onPlay?: () => void;
  /** Callback when video is paused */
  onPause?: () => void;
  /** Callback when video ends */
  onEnded?: () => void;
  /** Callback on time update */
  onTimeUpdate?: (seconds: number, duration: number) => void;
  /** Callback when lightbox opens */
  onLightboxOpen?: () => void;
  /** Callback when lightbox closes */
  onLightboxClose?: () => void;
  /** Additional classes for wrapper */
  className?: string;
}

interface VimeoPlayerState {
  activated: 'false' | 'loading' | 'true';
  loaded: boolean;
  playing: boolean;
  hover: boolean;
  muted: boolean;
  fullscreen: boolean;
  currentTime: number;
  duration: number;
  hoverActive: boolean;
}

// ============================================================================
// Context
// ============================================================================

interface VimeoPlayerContextValue {
  state: VimeoPlayerState;
  props: XQVimeoPlayerProps;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  containerRef: React.RefObject<HTMLElement | null>;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  seek: (seconds: number) => void;
  toggleMute: () => void;
  toggleFullscreen: () => void;
  activatePlayer: () => void;
  openLightbox: () => void;
  closeLightbox: () => void;
  setHoverActive: (active: boolean) => void;
  handleReady: () => void;
  handlePlay: () => void;
  handlePause: () => void;
  handleEnded: () => void;
  handleTimeUpdate: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
  handleDurationChange: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
  cssVars: React.CSSProperties;
}

const VimeoPlayerContext = createContext<VimeoPlayerContextValue | null>(null);

function useVimeoPlayerContext() {
  const ctx = useContext(VimeoPlayerContext);
  if (!ctx) throw new Error('VimeoPlayer components must be used within XQVimeoPlayer');
  return ctx;
}

// ============================================================================
// Utilities
// ============================================================================

/**
 * Convert various Vimeo URL formats to a full player URL.
 * Handles: numeric ID, vimeo.com/ID, vimeo.com/ID/HASH (private videos)
 */
function normalizeVimeoUrl(input: string): string {
  // If it's already a full URL, return as-is
  if (input.startsWith('http://') || input.startsWith('https://')) {
    return input;
  }
  // If it's just a numeric ID
  if (/^\d+$/.test(input)) {
    return `https://vimeo.com/${input}`;
  }
  // Otherwise assume it's a path fragment
  return `https://vimeo.com/${input}`;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Hook for intersection observer (autoplay)
function useIntersectionObserver(
  ref: React.RefObject<Element | null>,
  callback: (isIntersecting: boolean) => void,
  enabled: boolean,
) {
  useEffect(() => {
    if (!enabled || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        callback(entry.isIntersecting);
      },
      { threshold: 0.5 },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, callback, enabled]);
}

// ============================================================================
// SVG Icons
// ============================================================================

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.382 6.14c.026-.2.103-.391.224-.56a1.15 1.15 0 0 1 .475-.406c.19-.1.405-.159.625-.17.22-.013.44.021.643.1 1.024.4 3.318 1.348 6.23 2.88 2.912 1.533 4.96 2.871 5.85 3.479.76.52.762 1.55.002 2.07-.881.604-2.905 1.925-5.852 3.477-2.95 1.552-5.217 2.49-6.232 2.883-.873.34-1.85-.176-1.964-1.034C6.249 17.856 6 15.577 6 12.5c0-3.077.248-5.355.382-6.36Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PauseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8 6.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-11ZM14 6.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-11Z"
        fill="currentColor"
      />
    </svg>
  );
}

function VolumeUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02ZM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77Z"
        fill="currentColor"
      />
    </svg>
  );
}

function VolumeMuteIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63Zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function FullscreenExpandIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="14" width="2" height="7" fill="currentColor" />
      <rect x="3" y="3" width="2" height="7" fill="currentColor" />
      <rect x="19" y="3" width="2" height="7" fill="currentColor" />
      <rect x="19" y="14" width="2" height="7" fill="currentColor" />
      <rect x="3" y="19" width="7" height="2" fill="currentColor" />
      <rect x="14" y="19" width="7" height="2" fill="currentColor" />
      <rect x="3" y="3" width="7" height="2" fill="currentColor" />
      <rect x="14" y="3" width="7" height="2" fill="currentColor" />
    </svg>
  );
}

function FullscreenShrinkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="7" y="2" width="2" height="7" fill="currentColor" />
      <rect x="15" y="2" width="2" height="7" fill="currentColor" />
      <rect x="15" y="15" width="2" height="7" fill="currentColor" />
      <rect x="8" y="15" width="2" height="7" fill="currentColor" />
      <rect x="2" y="7" width="7" height="2" fill="currentColor" />
      <rect x="3" y="15" width="7" height="2" fill="currentColor" />
      <rect x="15" y="7" width="7" height="2" fill="currentColor" />
      <rect x="15" y="15" width="7" height="2" fill="currentColor" />
    </svg>
  );
}

function LoadingSpinner({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path
        fill="currentColor"
        d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          dur="1s"
          from="0 50 50"
          to="360 50 50"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// ============================================================================
// Sub-components
// ============================================================================

function PlayerThumbnail() {
  const { state, props } = useVimeoPlayerContext();

  return (
    <img
      src={props.thumbnail}
      alt="Video thumbnail"
      className={cn(
        'absolute inset-0 w-full h-full object-cover transition-opacity duration-300',
        (state.loaded || state.playing) && 'opacity-0 pointer-events-none',
      )}
      loading="lazy"
    />
  );
}

function PlayerVideo() {
  const {
    props,
    state,
    videoRef,
    handleReady,
    handlePlay,
    handlePause,
    handleEnded,
    handleTimeUpdate,
    handleDurationChange,
  } = useVimeoPlayerContext();

  if (state.activated === 'false') return null;

  const vimeoUrl = normalizeVimeoUrl(props.vimeoUrl);

  return (
    <div className="absolute inset-0 w-full h-full">
      <ReactPlayer
        ref={videoRef as React.RefObject<HTMLVideoElement>}
        src={vimeoUrl}
        width="100%"
        height="100%"
        playing={state.playing}
        muted={state.muted}
        loop={props.loop}
        controls={false}
        onReady={handleReady}
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handleEnded}
        onTimeUpdate={handleTimeUpdate}
        onDurationChange={handleDurationChange}
        config={{
          vimeo: {
            controls: false,
            title: false,
            byline: false,
            portrait: false,
          },
        }}
      />
    </div>
  );
}

function PlayButton() {
  const { state, togglePlay, openLightbox, activatePlayer, props } = useVimeoPlayerContext();

  const handleClick = () => {
    if (props.lightbox && state.activated === 'false') {
      openLightbox();
    } else if (state.activated === 'false') {
      activatePlayer();
    } else {
      togglePlay();
    }
  };

  if (state.loaded && state.playing) return null;

  return (
    <button
      type="button"
      onClick={handleClick}
      className="absolute inset-0 w-full h-full flex items-center justify-center cursor-pointer z-10"
      aria-label={state.playing ? 'Pause video' : 'Play video'}
    >
      <div
        className={cn(
          'w-20 h-20 rounded-full bg-black/30 backdrop-blur-lg flex items-center justify-center transition-all duration-300',
          'hover:bg-black/40 hover:scale-105',
          state.activated === 'loading' && 'opacity-0',
        )}
      >
        {state.activated === 'loading' ? (
          <LoadingSpinner className="w-8 h-8 text-[var(--vp-accent)]" />
        ) : (
          <PlayIcon className="w-8 h-8 text-white ml-1" />
        )}
      </div>
    </button>
  );
}

function PauseOverlay() {
  const { state, togglePlay } = useVimeoPlayerContext();

  if (!state.playing || !state.loaded) return null;

  return (
    <button
      type="button"
      onClick={togglePlay}
      className="absolute inset-0 w-full h-full cursor-pointer z-10"
      aria-label="Pause video"
    />
  );
}

function LoadingOverlay() {
  const { state } = useVimeoPlayerContext();

  if (state.activated !== 'loading') return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/20">
      <LoadingSpinner className="w-16 h-16 text-[var(--vp-accent)]" />
    </div>
  );
}

function PlayerControls() {
  const { state, props, togglePlay, seek, toggleMute, toggleFullscreen } = useVimeoPlayerContext();
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!state.playing) {
      setVisible(true);
      return;
    }

    const handleMouseMove = () => {
      setVisible(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => setVisible(false), 3000);
    };

    handleMouseMove();

    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [state.playing]);

  if (props.controls === 'simple' || !state.loaded) return null;

  const progress = state.duration > 0 ? (state.currentTime / state.duration) * 100 : 0;

  return (
    <div
      className={cn(
        'absolute inset-x-0 bottom-0 p-4 flex items-center gap-4 transition-opacity duration-300 z-30',
        'bg-gradient-to-t from-black/60 to-transparent',
        !visible && state.playing && 'opacity-0 pointer-events-none',
      )}
      data-interface
    >
      <button
        type="button"
        onClick={togglePlay}
        className="w-10 h-10 flex items-center justify-center text-white hover:text-[var(--vp-accent)] transition-colors"
        aria-label={state.playing ? 'Pause' : 'Play'}
        aria-pressed={state.playing}
      >
        {state.playing ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6" />}
      </button>

      <span className="text-white text-sm font-medium min-w-[80px]">
        {formatTime(state.currentTime)} / {formatTime(state.duration)}
      </span>

      <div className="flex-1 h-6 relative flex items-center group">
        <div className="absolute left-0 w-full h-1 rounded-full bg-white/20 overflow-hidden">
          <div className="h-full bg-[var(--vp-accent)] transition-all duration-100" style={{ width: `${progress}%` }} />
        </div>
        <input
          type="range"
          min={0}
          max={state.duration || 100}
          value={state.currentTime}
          onChange={(e) => seek(Number(e.target.value))}
          className={cn(
            'absolute w-full h-6 appearance-none bg-transparent cursor-pointer',
            '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3',
            '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--vp-accent)]',
            '[&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:opacity-0',
            'group-hover:[&::-webkit-slider-thumb]:opacity-100 [&::-webkit-slider-thumb]:transition-opacity',
          )}
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={state.duration}
          aria-valuenow={state.currentTime}
          aria-valuetext={`${formatTime(state.currentTime)} of ${formatTime(state.duration)}`}
        />
      </div>

      <button
        type="button"
        onClick={toggleMute}
        className="w-10 h-10 flex items-center justify-center text-white hover:text-[var(--vp-accent)] transition-colors"
        aria-label={state.muted ? 'Unmute' : 'Mute'}
        aria-pressed={state.muted}
      >
        {state.muted ? <VolumeMuteIcon className="w-6 h-6" /> : <VolumeUpIcon className="w-6 h-6" />}
      </button>

      <button
        type="button"
        onClick={toggleFullscreen}
        className="w-10 h-10 flex items-center justify-center text-white hover:text-[var(--vp-accent)] transition-colors"
        aria-label={state.fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        aria-pressed={state.fullscreen}
      >
        {state.fullscreen ? <FullscreenShrinkIcon className="w-6 h-6" /> : <FullscreenExpandIcon className="w-6 h-6" />}
      </button>
    </div>
  );
}

function HoverPreviewVideo() {
  const { state, props } = useVimeoPlayerContext();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  const hoverPreviewSrc = useMemo(() => {
    if (!props.hoverPreview) return null;
    if (typeof props.hoverPreview === 'object' && props.hoverPreview.src) {
      return props.hoverPreview.src;
    }
    return null;
  }, [props.hoverPreview]);

  useEffect(() => {
    if (!hoverPreviewSrc || !state.hoverActive || src) return;
    setSrc(hoverPreviewSrc);
  }, [hoverPreviewSrc, state.hoverActive, src]);

  useEffect(() => {
    if (!videoRef.current) return;

    if (state.hoverActive && src) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [state.hoverActive, src]);

  if (!props.hoverPreview || !hoverPreviewSrc) return null;

  return (
    <video
      ref={videoRef}
      src={src || undefined}
      className={cn(
        'absolute inset-0 w-full h-full object-cover transition-opacity duration-200',
        state.hoverActive ? 'opacity-100' : 'opacity-0',
      )}
      muted
      loop
      playsInline
      data-hover-video
    />
  );
}

function PlayerWrapper({ children }: { children: React.ReactNode }) {
  const { state, props, containerRef, cssVars, setHoverActive } = useVimeoPlayerContext();

  const aspectPadding = useMemo(() => {
    if (props.aspectRatio) {
      const [w, h] = props.aspectRatio.split('/').map(Number);
      return (h / w) * 100;
    }
    return 56.25; // Default 16:9
  }, [props.aspectRatio]);

  return (
    <section
      ref={containerRef}
      className={cn(
        'relative isolate overflow-hidden bg-[var(--vp-bg)] flex items-center justify-center',
        props.className,
      )}
      style={{
        ...cssVars,
        borderRadius: 'var(--vp-radius)',
        paddingBottom: `${aspectPadding}%`,
      }}
      onMouseEnter={() => props.hoverPreview && setHoverActive(true)}
      onMouseLeave={() => props.hoverPreview && setHoverActive(false)}
      aria-label="Video player"
      data-activated={state.activated}
      data-playing={state.playing}
      data-loaded={state.loaded}
      data-muted={state.muted}
      data-fullscreen={state.fullscreen}
      data-hover-active={state.hoverActive}
    >
      {children}
    </section>
  );
}

// ============================================================================
// Lightbox
// ============================================================================

function LightboxPortal() {
  const {
    state,
    props,
    closeLightbox,
    cssVars,
    videoRef,
    handleReady,
    handlePlay,
    handlePause,
    handleEnded,
    handleTimeUpdate,
    handleDurationChange,
    togglePlay,
  } = useVimeoPlayerContext();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (state.activated !== 'false' && props.closeOnEscape !== false) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') closeLightbox();
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [state.activated, props.closeOnEscape, closeLightbox]);

  useEffect(() => {
    if (state.activated !== 'false') {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [state.activated]);

  if (!mounted || state.activated === 'false') return null;

  const aspectPadding = props.aspectRatio
    ? (() => {
        const [w, h] = props.aspectRatio.split('/').map(Number);
        return (h / w) * 100;
      })()
    : 56.25;

  const vimeoUrl = normalizeVimeoUrl(props.vimeoUrl);

  return createPortal(
    <dialog
      className="fixed inset-0 z-50 flex items-center justify-center p-[5vw] bg-transparent"
      style={cssVars}
      open
      aria-label="Video lightbox"
      data-activated={state.activated}
    >
      {/* Backdrop */}
      <button
        type="button"
        className={cn(
          'absolute inset-0 bg-black transition-opacity duration-300 border-none cursor-default',
          state.activated === 'loading' ? 'opacity-70' : 'opacity-90',
        )}
        onClick={() => props.closeOnBackdropClick !== false && closeLightbox()}
        aria-label="Close video"
      />

      {/* Close button */}
      <button
        type="button"
        onClick={closeLightbox}
        className={cn(
          'absolute top-[2.5vw] right-[2.5vw] w-12 h-12 rounded-full flex items-center justify-center',
          'text-white cursor-pointer transition-all duration-300 hover:bg-white/10',
          state.activated === 'true' ? 'opacity-100' : 'opacity-0',
        )}
        aria-label="Close video"
      >
        <CloseIcon className="w-6 h-6" />
      </button>

      {/* Player container */}
      <div
        className={cn(
          'relative w-full max-w-[90vw] max-h-[90vh] transition-all duration-300',
          state.activated === 'true' ? 'opacity-100 scale-100' : 'opacity-0 scale-90',
        )}
        style={{ paddingBottom: `min(${aspectPadding}%, 90vh)` }}
      >
        <div className="absolute inset-0">
          <PlayerThumbnail />
          <div className="absolute inset-0 w-full h-full">
            <ReactPlayer
              ref={videoRef as React.RefObject<HTMLVideoElement>}
              src={vimeoUrl}
              width="100%"
              height="100%"
              playing={state.playing}
              muted={state.muted}
              loop={props.loop}
              controls={false}
              onReady={handleReady}
              onPlay={handlePlay}
              onPause={handlePause}
              onEnded={handleEnded}
              onTimeUpdate={handleTimeUpdate}
              onDurationChange={handleDurationChange}
              config={{
                vimeo: {
                  controls: false,
                  title: false,
                  byline: false,
                  portrait: false,
                },
              }}
            />
          </div>
          <HoverPreviewVideo />
          {state.activated === 'loading' && <LoadingOverlay />}
          {state.activated === 'true' && (
            <>
              <PauseOverlay />
              <PlayerControls />
            </>
          )}
          {state.activated === 'true' && !state.playing && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <button
                type="button"
                onClick={togglePlay}
                className="w-20 h-20 rounded-full bg-black/30 backdrop-blur-lg flex items-center justify-center hover:bg-black/40 hover:scale-105 transition-all"
                aria-label="Play video"
              >
                <PlayIcon className="w-8 h-8 text-white ml-1" />
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>,
    document.body,
  );
}

// ============================================================================
// Main Component
// ============================================================================

/**
 * XQVimeoPlayer - A customizable Vimeo video player component
 *
 * Features:
 * - Inline playback or lightbox mode
 * - Hover preview functionality
 * - Full or simple control interfaces
 * - Scroll-triggered autoplay
 * - Customizable theming
 * - Touch device support
 * - Keyboard navigation
 *
 * @example
 * ```tsx
 * // Basic inline player
 * <XQVimeoPlayer
 *   vimeoUrl="1019191082"
 *   thumbnail="/images/video-thumb.jpg"
 * />
 *
 * // Lightbox with hover preview
 * <XQVimeoPlayer
 *   vimeoUrl="1019191082"
 *   thumbnail="/images/video-thumb.jpg"
 *   lightbox
 *   hoverPreview
 * />
 *
 * // Custom themed player
 * <XQVimeoPlayer
 *   vimeoUrl="1019191082"
 *   thumbnail="/images/video-thumb.jpg"
 *   accentColor="#f97316"
 *   backgroundColor="#1e1e1e"
 *   borderRadius="0.5rem"
 * />
 * ```
 */
export const XQVimeoPlayer = forwardRef<HTMLDivElement, XQVimeoPlayerProps>((props, ref) => {
  const {
    thumbnail,
    lightbox = false,
    hoverPreview = false,
    autoplay = false,
    muted: mutedProp = false,
    accentColor = '#21CD4F',
    backgroundColor = '#000000',
    borderRadius = '0',
    closeOnEnd = true,
    onPlay,
    onPause,
    onEnded,
    onTimeUpdate,
    onLightboxOpen,
    onLightboxClose,
    className,
  } = props;

  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playedOnceRef = useRef(false);

  // Refs for callbacks
  const callbacksRef = useRef({ onPlay, onPause, onEnded, onTimeUpdate, onLightboxClose });
  callbacksRef.current = { onPlay, onPause, onEnded, onTimeUpdate, onLightboxClose };

  const [state, setState] = useState<VimeoPlayerState>({
    activated: 'false',
    loaded: false,
    playing: false,
    hover: false,
    muted: mutedProp || autoplay,
    fullscreen: false,
    currentTime: 0,
    duration: 0,
    hoverActive: false,
  });

  const cssVars = useMemo(
    () =>
      ({
        '--vp-accent': accentColor,
        '--vp-bg': backgroundColor,
        '--vp-radius': borderRadius,
      }) as React.CSSProperties,
    [accentColor, backgroundColor, borderRadius],
  );

  // Track if video ended (for close-on-end in lightbox)
  const [videoEnded, setVideoEnded] = useState(false);

  // Handlers for ReactPlayer events
  const handleReady = useCallback(() => {
    setState((s) => ({ ...s, loaded: true, activated: 'true' }));
  }, []);

  const handlePlay = useCallback(() => {
    setState((s) => ({ ...s, playing: true, loaded: true, activated: 'true' }));
    playedOnceRef.current = true;
    callbacksRef.current.onPlay?.();
  }, []);

  const handlePause = useCallback(() => {
    setState((s) => ({ ...s, playing: false }));
    callbacksRef.current.onPause?.();
  }, []);

  const handleEnded = useCallback(() => {
    setState((s) => ({ ...s, playing: false }));
    callbacksRef.current.onEnded?.();
    setVideoEnded(true);
  }, []);

  const handleTimeUpdate = useCallback((e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    setState((s) => ({ ...s, currentTime: video.currentTime }));
    if (video.duration > 0) {
      callbacksRef.current.onTimeUpdate?.(video.currentTime, video.duration);
    }
  }, []);

  const handleDurationChange = useCallback((e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    setState((s) => ({ ...s, duration: video.duration || 0 }));
  }, []);

  // Autoplay on intersection
  const handleIntersection = useCallback(
    (isIntersecting: boolean) => {
      if (!autoplay || state.activated === 'false') return;

      if (isIntersecting && !playedOnceRef.current) {
        setState((s) => ({ ...s, playing: true }));
      } else if (!isIntersecting) {
        setState((s) => ({ ...s, playing: false }));
      }
    },
    [autoplay, state.activated],
  );

  useIntersectionObserver(containerRef, handleIntersection, autoplay && !lightbox && state.activated !== 'false');

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setState((s) => ({ ...s, fullscreen: !!document.fullscreenElement }));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Control functions
  const play = useCallback(() => {
    setState((s) => ({ ...s, playing: true }));
  }, []);

  const pause = useCallback(() => {
    setState((s) => ({ ...s, playing: false }));
  }, []);

  const togglePlay = useCallback(() => {
    setState((s) => ({ ...s, playing: !s.playing }));
  }, []);

  const seek = useCallback((seconds: number) => {
    // For react-player v3, we need to access the underlying video element
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.currentTime = seconds;
      setState((s) => ({ ...s, currentTime: seconds }));
    }
  }, []);

  const toggleMute = useCallback(() => {
    setState((s) => ({ ...s, muted: !s.muted }));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (!containerRef.current) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await containerRef.current.requestFullscreen();
    }
  }, []);

  const activatePlayer = useCallback(() => {
    setState((s) => ({ ...s, activated: 'loading', playing: true }));
  }, []);

  const openLightbox = useCallback(() => {
    setState((s) => ({ ...s, activated: 'loading', playing: true }));
    onLightboxOpen?.();
  }, [onLightboxOpen]);

  const closeLightbox = useCallback(() => {
    setState((s) => ({
      ...s,
      activated: 'false',
      loaded: false,
      playing: false,
      currentTime: 0,
    }));
    setVideoEnded(false);
    playedOnceRef.current = false;
    callbacksRef.current.onLightboxClose?.();
  }, []);

  // Close lightbox when video ends (if closeOnEnd is true)
  useEffect(() => {
    if (videoEnded && lightbox && closeOnEnd) {
      closeLightbox();
    }
  }, [videoEnded, lightbox, closeOnEnd, closeLightbox]);

  const setHoverActive = useCallback((active: boolean) => {
    setState((s) => ({ ...s, hoverActive: active }));
  }, []);

  const contextValue = useMemo<VimeoPlayerContextValue>(
    () => ({
      state,
      props,
      videoRef,
      containerRef,
      play,
      pause,
      togglePlay,
      seek,
      toggleMute,
      toggleFullscreen,
      activatePlayer,
      openLightbox,
      closeLightbox,
      setHoverActive,
      handleReady,
      handlePlay,
      handlePause,
      handleEnded,
      handleTimeUpdate,
      handleDurationChange,
      cssVars,
    }),
    [
      state,
      props,
      play,
      pause,
      togglePlay,
      seek,
      toggleMute,
      toggleFullscreen,
      activatePlayer,
      openLightbox,
      closeLightbox,
      setHoverActive,
      handleReady,
      handlePlay,
      handlePause,
      handleEnded,
      handleTimeUpdate,
      handleDurationChange,
      cssVars,
    ],
  );

  // For lightbox mode, render trigger + portal
  if (lightbox) {
    return (
      <VimeoPlayerContext.Provider value={contextValue}>
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          className={cn(
            'relative cursor-pointer overflow-hidden block w-full text-left border-none bg-transparent p-0',
            className,
          )}
          style={{ ...cssVars, borderRadius }}
          onClick={openLightbox}
          onMouseEnter={() => hoverPreview && setHoverActive(true)}
          onMouseLeave={() => hoverPreview && setHoverActive(false)}
          aria-label="Open video"
        >
          <div className="relative" style={{ paddingBottom: '56.25%' }}>
            <img
              src={thumbnail}
              alt="Video thumbnail"
              className={cn(
                'absolute inset-0 w-full h-full object-cover transition-opacity duration-200',
                state.hoverActive && 'opacity-0',
              )}
              loading="lazy"
            />
            <HoverPreviewVideo />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-black/30 backdrop-blur-lg flex items-center justify-center hover:bg-black/40 hover:scale-105 transition-all">
                <PlayIcon className="w-8 h-8 text-white ml-1" />
              </div>
            </div>
          </div>
        </button>
        <LightboxPortal />
      </VimeoPlayerContext.Provider>
    );
  }

  // Inline mode
  return (
    <VimeoPlayerContext.Provider value={contextValue}>
      <div ref={ref}>
        <PlayerWrapper>
          <PlayerThumbnail />
          <PlayerVideo />
          <HoverPreviewVideo />
          <PlayButton />
          <PauseOverlay />
          <LoadingOverlay />
          <PlayerControls />
        </PlayerWrapper>
      </div>
    </VimeoPlayerContext.Provider>
  );
});

XQVimeoPlayer.displayName = 'XQVimeoPlayer';

export type { VimeoPlayerState as XQVimeoPlayerState };
