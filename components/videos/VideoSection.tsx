import React, { useState, useRef, useEffect } from "react";
import Container from "../layout/Container";
import VideoCard from "./VideoCard";
import VideoModal from "./VideoModal";
import { factoryVideos } from "../../data/videos";
import { VideoItem } from "../../types";

interface VideoSectionProps {
  className?: string;
}

const VideoSection: React.FC<VideoSectionProps> = ({ className = "" }) => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);

  // Swiper Slider state & ref
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [canScrollPrev, setCanScrollPrev] = useState<boolean>(false);
  const [canScrollNext, setCanScrollNext] = useState<boolean>(true);

  // Mouse drag support
  const isDragging = useRef<boolean>(false);
  const startX = useRef<number>(0);
  const scrollLeftStart = useRef<number>(0);
  const hasMoved = useRef<boolean>(false);

  const isSliderActive = factoryVideos.length > 3;

  const handleOpenVideo = (video: VideoItem, idx: number) => {
    // If mouse was dragging, don't trigger click
    if (hasMoved.current) return;
    setCurrentIndex(idx);
    setSelectedVideo(video);
  };

  const handleCloseVideo = () => {
    setSelectedVideo(null);
    setCurrentIndex(-1);
  };

  const handleNextVideo = () => {
    if (currentIndex < factoryVideos.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      setSelectedVideo(factoryVideos[nextIdx]);
    }
  };

  const handlePrevVideo = () => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      setCurrentIndex(prevIdx);
      setSelectedVideo(factoryVideos[prevIdx]);
    }
  };

  // Slider navigation logic
  const updateScrollStatus = () => {
    if (!sliderRef.current) return;
    const el = sliderRef.current;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const currentScroll = Math.abs(el.scrollLeft);

    setCanScrollPrev(currentScroll > 15);
    setCanScrollNext(currentScroll < maxScroll - 15);

    // Calculate active slide index based on cards
    const cards = el.querySelectorAll<HTMLElement>("[data-video-card]");
    if (cards.length > 0) {
      const containerRect = el.getBoundingClientRect();
      const targetEdge = containerRect.right; // Right edge is start in RTL
      let closestIdx = 0;
      let minDiff = Infinity;

      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const diff = Math.abs(rect.right - targetEdge);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = idx;
        }
      });
      setActiveSlide(closestIdx);
    }
  };

  useEffect(() => {
    updateScrollStatus();
    const handleResize = () => updateScrollStatus();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [factoryVideos.length]);

  const slideNext = () => {
    if (!sliderRef.current) return;
    const el = sliderRef.current;
    const card = el.querySelector<HTMLElement>("[data-video-card]");
    const step = card ? card.offsetWidth + 24 : 350;
    // In RTL, next cards are to the left (negative offset)
    el.scrollBy({ left: -step, behavior: "smooth" });
  };

  const slidePrev = () => {
    if (!sliderRef.current) return;
    const el = sliderRef.current;
    const card = el.querySelector<HTMLElement>("[data-video-card]");
    const step = card ? card.offsetWidth + 24 : 350;
    // In RTL, previous cards are to the right (positive offset)
    el.scrollBy({ left: step, behavior: "smooth" });
  };

  const slideTo = (index: number) => {
    if (!sliderRef.current) return;
    const cards =
      sliderRef.current.querySelectorAll<HTMLElement>("[data-video-card]");
    if (cards[index]) {
      cards[index].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  };

  // Drag-to-scroll handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current || !isSliderActive) return;
    isDragging.current = true;
    hasMoved.current = false;
    startX.current = e.pageX - sliderRef.current.offsetLeft;
    scrollLeftStart.current = sliderRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const distance = x - startX.current;
    if (Math.abs(distance) > 5) {
      hasMoved.current = true;
    }
    sliderRef.current.scrollLeft = scrollLeftStart.current - distance;
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
    setTimeout(() => {
      hasMoved.current = false;
    }, 50);
  };

  return (
    <section
      id="videos"
      dir="rtl"
      className={`py-8 md:py-12 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden ${className}`}
    >
      {/* Background Decorative Blur Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#145D31]/10 rounded-full blur-3xl pointer-events-none -mr-40 -mt-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -ml-40 -mb-20" />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 animate-fade-in-up">
          {/* Live Badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-[#145D31] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-5 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#145D31]"></span>
            </span>
            جودة التصنيع | نظرة عن قرب
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-6 !leading-tight">
            شاهد الجودة والتصنيع <br className="hidden sm:block" />
            <span className="text-[#145D31] inline-block mt-1">
              على أرض الواقع
            </span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal max-w-2xl mx-auto">
            نحن نترجم التزامنا بالمتانة إلى واقع مرئي؛ نشارككم استعراضاً
            تفصيلياً لمراحل التصنيع واختبارات الجودة الصارمة لأجوستنا وشكائرنا
            المنسوجة لنضمن حماية أحمالكم بكل ثقة.
          </p>

          {/* Quick Value Points */}
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 mt-8 text-xs sm:text-sm font-bold text-slate-700">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-[#145D31]" />
              خيوط بكر 100% عالية الشد
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-[#145D31]" />
              حياكة مزدوجة مقاومة للتمزق
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100">
              <span className="w-2 h-2 rounded-full bg-[#145D31]" />
              اختبارات أوزان تصل لـ 2000 كجم
            </div>
          </div>
        </div>

        {/* Video Showcase Area */}
        <div className="relative max-w-6xl mx-auto">
          {/* Floating Side Arrow: Previous (Right side in RTL) */}
          {isSliderActive && (
            <button
              onClick={slidePrev}
              disabled={!canScrollPrev}
              aria-label="الفيديو السابق"
              className={`hidden md:flex absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-slate-800 hover:bg-[#145D31] hover:text-white border border-slate-200 shadow-xl items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                !canScrollPrev ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}

          {/* Floating Side Arrow: Next (Left side in RTL) */}
          {isSliderActive && (
            <button
              onClick={slideNext}
              disabled={!canScrollNext}
              aria-label="الفيديو التالي"
              className={`hidden md:flex absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white text-slate-800 hover:bg-[#145D31] hover:text-white border border-slate-200 shadow-xl items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 ${
                !canScrollNext ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}

          {/* Videos Container: Swiper track when > 3 videos, Grid when <= 3 videos */}
          {isSliderActive ? (
            <div
              ref={sliderRef}
              onScroll={updateScrollStatus}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              className="flex gap-6 sm:gap-8 pb-4 pt-2 overflow-x-auto scroll-smooth snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {factoryVideos.map((video, idx) => (
                <div
                  key={`${video.id}-${idx}`}
                  data-video-card
                  className="w-full sm:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)] flex-shrink-0 snap-start"
                >
                  <VideoCard
                    video={video}
                    index={idx}
                    onPlay={(v) => handleOpenVideo(v, idx)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {factoryVideos.map((video, idx) => (
                <div key={`${video.id}-${idx}`} data-video-card>
                  <VideoCard
                    video={video}
                    index={idx}
                    onPlay={(v) => handleOpenVideo(v, idx)}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Swiper Controls Bar (When > 3 videos) */}
          {isSliderActive && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 px-2">
              <div className="text-xs text-slate-500 font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#145D31]" />
                اسحب يميناً ويساراً أو استخدم الأزرار لتصفح باقي الفيديوهات
              </div>

              {/* Navigation Arrows + Dots */}
              <div className="flex items-center gap-3">
                {/* Right Arrow (السابق في RTL) */}
                <button
                  onClick={slidePrev}
                  disabled={!canScrollPrev}
                  aria-label="الفيديو السابق"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-[#145D31] hover:text-white hover:border-[#145D31] disabled:opacity-30 disabled:cursor-not-allowed shadow-sm flex items-center justify-center transition-all duration-200 active:scale-95"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>

                {/* Pagination Dots */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full">
                  {factoryVideos.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => slideTo(i)}
                      aria-label={`الانتقال إلى فيديو ${i + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeSlide === i
                          ? "w-6 bg-[#145D31]"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>

                {/* Left Arrow (التالي في RTL) */}
                <button
                  onClick={slideNext}
                  disabled={!canScrollNext}
                  aria-label="الفيديو التالي"
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-[#145D31] hover:text-white hover:border-[#145D31] disabled:opacity-30 disabled:cursor-not-allowed shadow-sm flex items-center justify-center transition-all duration-200 active:scale-95"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Callout & Quick Action */}
        <div className="mt-12 md:mt-16 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm max-w-4xl mx-auto text-center">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-right">
              <h4 className="text-lg font-bold text-slate-900 mb-1">
                تريد معاينة عينة أو طلب تصنيع بمواصفات خاصة؟
              </h4>
              <p className="text-slate-500 text-sm">
                نوفر زيارات ميدانية لمعاينة الإنتاج ونقوم بتصميم مقاسات وشكائر
                مخصصة حسب طلبكم.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <a
                href="https://wa.me/201507751781"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#145D31] hover:bg-[#0f4625] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                طلب عينة فورية
              </a>
            </div>
          </div>
        </div>
      </Container>

      {/* Fullscreen Theater Video Modal */}
      <VideoModal
        video={selectedVideo}
        isOpen={Boolean(selectedVideo)}
        onClose={handleCloseVideo}
        onNext={handleNextVideo}
        onPrev={handlePrevVideo}
        hasNext={currentIndex < factoryVideos.length - 1}
        hasPrev={currentIndex > 0}
      />
    </section>
  );
};

export default VideoSection;
