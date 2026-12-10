import React, { useRef, useState } from "react";
import { VideoItem } from "../../types";

interface VideoCardProps {
  video: VideoItem;
  onPlay: (video: VideoItem) => void;
  index: number;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onPlay, index }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    // Optional smooth silent hover preview if desired
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      onClick={() => onPlay(video)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPlay(video);
        }
      }}
      className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-lg hover:shadow-2xl hover:border-[#145D31]/50 transition-all duration-500 cursor-pointer transform hover:-translate-y-2 flex flex-col focus:outline-none focus:ring-4 focus:ring-[#145D31]/30"
    >
      {/* Video Container (Vertical Reels Style) */}
      <div className="relative w-full aspect-[4/5] sm:aspect-[9/11] bg-black overflow-hidden">
        {/* HTML5 Video element used as high-performance preview */}
        <video
          ref={videoRef}
          src={`${video.src}#t=0.001`}
          preload="metadata"
          muted
          loop
          playsInline
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Ambient Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-black/30 group-hover:from-slate-950/90 transition-all duration-300 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none z-10">
          <span className="bg-[#145D31]/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full shadow-md border border-white/10 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />
            {video.badge || "فيديو المصنع"}
          </span>

          {video.duration && (
            <span className="bg-black/60 backdrop-blur-md text-gray-200 text-xs font-mono font-medium px-2.5 py-1 rounded-full border border-white/10 shadow">
              {video.duration}
            </span>
          )}
        </div>

        {/* Big Center Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#145D31]/90 backdrop-blur-md text-white flex items-center justify-center border border-white/40 shadow-xl group-hover:scale-115 group-hover:bg-[#145D31] transition-all duration-300 video-pulse-glow">
            <svg
              className="w-8 h-8 sm:w-9 sm:h-9 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Bottom Content Area */}
        <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 text-right flex flex-col justify-end">
          {video.subtitle && (
            <span className="text-emerald-400 text-xs font-semibold tracking-wide mb-1 block">
              {video.subtitle}
            </span>
          )}

          <h3 className="text-white text-lg sm:text-xl font-bold leading-snug group-hover:text-emerald-200 transition-colors line-clamp-2">
            {video.title}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
