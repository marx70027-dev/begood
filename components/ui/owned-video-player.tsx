"use client";

import { useRef, useState, useCallback, useId } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize, Expand } from "lucide-react";

export interface OwnedVideoPlayerProps {
  slug: string;
  title: string;
  description?: string;
  poster?: string;
  className?: string;
  /** autoplay muted + loop, like a silent preview reel (no controls shown) */
  autoplayPreview?: boolean;
  /** show a figcaption with title/description below the video */
  showCaption?: boolean;
  /** render a theater/expand button that calls this instead of native fullscreen */
  onExpand?: () => void;
  /**
   * Suppress the play/mute/fullscreen hover controls entirely. Required
   * when this player is nested inside another <button> (e.g. a clickable
   * card) — those controls render as <button> elements, and a <button>
   * inside a <button> is invalid HTML that breaks hydration.
   */
  hideControls?: boolean;
}

/**
 * Reusable video player for WebliRev's own real client footage
 * (public/portfolio/*.mp4). Wraps every video in a fixed aspect-ratio
 * container (no layout shift), lazy-loads with preload="metadata", and
 * exposes play/pause/mute/fullscreen controls plus a captioned <figure>
 * for SEO and screen readers.
 */
export default function OwnedVideoPlayer({
  slug,
  title,
  description,
  poster,
  className = "",
  autoplayPreview = false,
  showCaption = true,
  onExpand,
  hideControls = false,
}: OwnedVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const captionId = useId();
  const [playing, setPlaying] = useState(autoplayPreview);
  const [muted, setMuted] = useState(true);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }, []);

  const goFullscreen = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
  }, []);

  return (
    <figure className={`group relative ${className}`}>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black border border-border/60">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          preload="metadata"
          poster={poster}
          muted={muted}
          loop={autoplayPreview}
          playsInline
          autoPlay={autoplayPreview}
          aria-describedby={showCaption ? captionId : undefined}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={`/portfolio/${slug}.mp4`} type="video/mp4" />
          Your browser does not support embedded video.
        </video>

        {!autoplayPreview && !hideControls && (
          <div className="absolute inset-0 flex items-end justify-between p-3 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity bg-gradient-to-t from-black/70 via-transparent to-transparent">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause" : "Play"}
                className="press-feedback inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm cursor-pointer transition-colors"
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute" : "Mute"}
                className="press-feedback inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm cursor-pointer transition-colors"
              >
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {onExpand && (
                <button
                  type="button"
                  onClick={onExpand}
                  aria-label="Open in theater mode"
                  className="press-feedback inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm cursor-pointer transition-colors"
                >
                  <Expand className="size-4" />
                </button>
              )}
              <button
                type="button"
                onClick={goFullscreen}
                aria-label="Fullscreen"
                className="press-feedback inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm cursor-pointer transition-colors"
              >
                <Maximize className="size-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {showCaption && (
        <figcaption id={captionId} className="mt-3">
          <p className="text-foreground text-sm font-bold">{title}</p>
          {description && <p className="text-foreground/50 text-xs mt-0.5">{description}</p>}
        </figcaption>
      )}
    </figure>
  );
}
