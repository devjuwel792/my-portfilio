"use client";
import React, { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

interface BackgroundVideoProps {
  videoUrl?: string;
  posterUrl?: string;
  overlayOpacity?: number;
  showControls?: boolean;
  className?: string;
}

export default function BackgroundVideo({
  videoUrl = "/hero-bg.mp4",
  posterUrl,
  overlayOpacity = 0.5,
  showControls = true,
  className = "",
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }
  }, [videoUrl]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className={`relative overflow-hidden w-full h-full ${className}`}>
      {/* Background Video Layer */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        poster={posterUrl}
        onError={() => setHasError(true)}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 opacity-100"
      >
        <source src={videoUrl} type="video/mp4" />
        <source src="/hero-bg2.mp4" type="video/mp4" />
      </video>

      {/* Fallback Animated Gradient if Video Error */}
      {hasError && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b0818] via-[#120d2b] to-[#080512] flex items-center justify-center">
          <div className="absolute w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[140px] animate-pulse" />
        </div>
      )}

      {/* Dark Ambient Glass Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#090713]/80 via-[#090713]/50 to-[#090713]"
        style={{ opacity: overlayOpacity }}
      />

      {/* Subtle Video Controls Badge */}
      {showControls && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute bottom-4 right-4 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-xs text-white/90 shadow-xl"
        >
          <button
            onClick={togglePlay}
            className="hover:text-violet-400 transition-colors p-1"
            title={isPlaying ? "Pause Video" : "Play Video"}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <span className="w-px h-3 bg-white/20" />
          <button
            onClick={toggleMute}
            className="hover:text-violet-400 transition-colors p-1"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <span className="text-[10px] text-violet-300 font-mono tracking-wider ml-1">
            BG VIDEO
          </span>
        </motion.div>
      )}
    </div>
  );
}
