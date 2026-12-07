import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const EditorialReveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 18,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.72, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  objectPosition?: string;
  priority?: boolean;
  caption?: string;
  parallax?: boolean;
  parallaxDistance?: number;
  ambientFloat?: boolean;
  fallbackTitle?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  objectPosition = 'object-center',
  priority = false,
  caption,
  parallax = false,
  parallaxDistance = 4,
  ambientFloat = false,
  fallbackTitle = 'Editorial Study',
}) => {
  const prefersReduced = useReducedMotion();
  const [hasError, setHasError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${parallaxDistance}%`, `${parallaxDistance}%`]
  );

  return (
    <figure
      className={`group ${ambientFloat && !prefersReduced ? 'animate-editorial-float' : ''} ${className}`}
    >
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden bg-[#EAE4DC] ${aspectClass}`}
      >
        {!hasError ? (
          <motion.div
            initial={prefersReduced || priority ? false : { scale: parallax ? 1.12 : 1.04 }}
            whileInView={prefersReduced || priority ? undefined : { scale: parallax ? 1.09 : 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            style={
              parallax && !prefersReduced
                ? { y, scale: 1.09 }
                : undefined
            }
            className="h-full w-full"
          >
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className={`block h-full w-full object-cover ${objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
            />
          </motion.div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7F4EF] via-[#EAE4DC] to-[#D9CFC2] p-8 text-center">
            <p className="font-serif text-lg text-[#171717]">{fallbackTitle}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#5C564F]">
              Archival Plate
            </p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 font-serif text-sm italic text-[#5C564F]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  offsetPx?: number;
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  className = '',
  offsetPx = 22,
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offsetPx, -offsetPx]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

export const ScrollProgressRule: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  if (prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#C5A77D]/90"
    />
  );
};

export interface HeroSceneFrame {
  src: string;
  alt: string;
  label?: string;
  objectPosition?: string;
  motionVariant?: 'default' | 'alt';
}

interface CinematicHeroSceneProps {
  frames: HeroSceneFrame[];
  videoSrc?: string;
  posterSrc?: string;
  intervalMs?: number;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
}

export const CinematicHeroScene: React.FC<CinematicHeroSceneProps> = ({
  frames,
  videoSrc,
  posterSrc,
  intervalMs = 6400,
  activeIndex: controlledIndex,
  onActiveIndexChange,
}) => {
  const prefersReduced = useReducedMotion();
  const [internalIndex, setInternalIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(!videoSrc);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentIndex = controlledIndex ?? internalIndex;

  useEffect(() => {
    if (prefersReduced || frames.length <= 1 || controlledIndex !== undefined) return;
    const timer = window.setInterval(() => {
      setInternalIndex((prev) => {
        const next = (prev + 1) % frames.length;
        onActiveIndexChange?.(next);
        return next;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [prefersReduced, frames.length, intervalMs, controlledIndex, onActiveIndexChange]);

  useEffect(() => {
    if (!videoRef.current || !videoSrc || videoFailed) return;
    if (prefersReduced) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => setVideoFailed(true));
    }
  }, [prefersReduced, videoSrc, videoFailed]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#171717]">
      {/* Contained Inline HTML5 Video (only when a valid local campaign video asset is supplied; never PiP/floating) */}
      {videoSrc && !videoFailed && (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay={!prefersReduced}
          muted
          loop
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback"
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Animated Multi-Scene Editorial Fallback (smooth cross-dissolves + Ken Burns camera drift) */}
      {(!videoSrc || videoFailed) &&
        frames.map((frame, index) => {
          const isCurrent = prefersReduced ? index === 0 : index === currentIndex;
          if (failedImages[index]) return null;
          return (
            <div
              key={frame.src}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-[2200ms] ease-in-out ${
                isCurrent ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={frame.src}
                alt={frame.alt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [index]: true }))
                }
                className={`h-full w-full object-cover ${
                  frame.objectPosition ?? 'object-center'
                } ${
                  prefersReduced
                    ? ''
                    : frame.motionVariant === 'alt'
                      ? 'animate-ken-burns-alt'
                      : 'animate-ken-burns'
                }`}
              />
            </div>
          );
        })}

      {/* Drifting Sunlit Architectural Light Sweep */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="animate-sunlight-sweep absolute -top-1/3 left-1/4 h-[160%] w-[42%] bg-gradient-to-r from-transparent via-[#F7F4EF]/14 to-transparent blur-2xl"
        />
      )}

      <AmbientLightVeil dark />

      {/* Measured Contrast Scrim for Guaranteed Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#171717]/88 via-[#171717]/38 to-[#171717]/52"
      />
    </div>
  );
};

export const AmbientLightVeil: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className={`animate-ambient-drift absolute -top-1/4 -left-1/4 h-[65%] w-[65%] rounded-full blur-3xl ${
          dark
            ? 'bg-radial from-[#C5A77D]/15 via-transparent to-transparent'
            : 'bg-radial from-[#E9D9D5]/38 via-transparent to-transparent'
        }`}
      />
      <div
        className={`animate-ambient-drift absolute -bottom-1/4 -right-1/4 h-[60%] w-[60%] rounded-full blur-3xl ${
          dark
            ? 'bg-radial from-[#E9D9D5]/10 via-transparent to-transparent'
            : 'bg-radial from-[#C5A77D]/14 via-transparent to-transparent'
        }`}
        style={{ animationDelay: '-7s' }}
      />
    </div>
  );
};

export const useReducedMotionSafe = (): boolean => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
};
