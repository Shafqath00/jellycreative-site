import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const VideoSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Simple entrance animation - plays once when section enters viewport
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.animate-item') || [],
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            toggleActions: 'play none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const progressBar = e.currentTarget;
      const rect = progressBar.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = x / rect.width;
      const newTime = percentage * duration;

      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section ref={sectionRef} className="relative">
      <AbstractBackground variant="yellow" pattern="dots" className="">
        <div className="relative w-full  flex flex-col items-center justify-center px-6 lg:px-10 py-10">
          {/* Decorative elements */}
          <div className="absolute left-[6%] top-[12%] text-7xl text-orange/30 rotate-12">✦</div>
          <div className="absolute right-[8%] bottom-[15%] text-6xl text-black/10 -rotate-12">★</div>

          <div ref={contentRef} className="max-w-4xl mx-auto w-full">
            {/* Headline */}
            <div className="animate-item text-center mb-8 lg:mb-10">
              <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
                <span className="headline-section text-black">SEE HOW WE</span>
                <span className="headline-section px-5 py-2 bg-orange text-white border-[4px] border-black rounded-full shadow-[5px_5px_0_#000]">
                  WORK
                </span>
              </div>
              <p className="text-black/70 mt-4 max-w-lg mx-auto font-body text-lg">
                Watch our quick explainer to see how Jelly Creatives brings your website to life.
              </p>
            </div>

            {/* Video Container */}
            <div className="animate-item relative">
              <div className="card bg-black p-2 lg:p-4">
                {/* Video Player */}
                <div className="relative aspect-video bg-black rounded-2xl overflow-hidden border-[3px] border-black">
                  {/* Actual Video */}
                  <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    src="/video/video2.mp4"
                    muted={isMuted}
                    loop
                    playsInline
                    onClick={togglePlay}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                  />

                  {/* Play button overlay - shows when paused */}
                  {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <button
                        onClick={togglePlay}
                        className="w-20 h-20 lg:w-28 lg:h-28 bg-yellow border-[4px] border-black rounded-full flex items-center justify-center shadow-[6px_6px_0_#000] hover:shadow-[10px_10px_0_#000] hover:scale-110 transition-all group"
                      >
                        <Play size={36} className="text-black ml-2" />
                      </button>
                    </div>
                  )}

                  {/* Video title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 px-2c  bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                    <p className="text-white font-display font-bold text-md lg:text-2xl">
                      How Jelly Creatives Builds Your Website
                    </p>
                  </div>
                </div>

                {/* Video Controls */}
                <div className="flex items-center justify-between mt-4 px-2">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={togglePlay}
                      className="w-10 h-10 bg-white border-[3px] border-black rounded-full flex items-center justify-center shadow-[2px_2px_0_#000] hover:shadow-[4px_4px_0_#000] hover:translate-y-[-2px] transition-all"
                    >
                      {isPlaying ? (
                        <Pause size={16} className="text-black" />
                      ) : (
                        <Play size={16} className="text-black ml-0.5" />
                      )}
                    </button>
                    <div
                      className="h-2 w-32 lg:w-48 bg-white/30 rounded-full overflow-hidden border-[2px] border-black cursor-pointer"
                      onClick={handleSeek}
                    >
                      <div
                        className="h-full bg-yellow rounded-full transition-all duration-100 ease-linear"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                    <span className="text-white/70 text-sm font-mono">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <button
                    onClick={toggleMute}
                    className="w-10 h-10 bg-white border-[3px] border-black rounded-full flex items-center justify-center shadow-[2px_2px_0_#000] hover:shadow-[4px_4px_0_#000] hover:translate-y-[-2px] transition-all"
                  >
                    {isMuted ? (
                      <VolumeX size={16} className="text-black" />
                    ) : (
                      <Volume2 size={16} className="text-black" />
                    )}
                  </button>
                </div>
              </div>

              {/* Decorative stickers around video */}
              <div className="absolute -top-4 -right-4 sticker bg-orange text-white w-16 h-16 text-xs rotate-12 z-10">
                WOW!
              </div>
              <div className="absolute -bottom-4 -left-4 sticker bg-yellow text-black w-14 h-14 text-xs -rotate-12 z-10">
                NEW
              </div>
            </div>

            {/* Key points */}
            <div className="animate-item mt-10 grid grid-cols-3 gap-4">
              {[
                { number: '10', label: 'Days to launch' },
                { number: '100+', label: 'Happy clients' },
                { number: '5★', label: 'Average rating' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-white border-[3px] border-black rounded-2xl shadow-[5px_5px_0_#000]"
                >
                  <div className="font-display font-extrabold text-2xl lg:text-3xl text-orange">
                    {stat.number}
                  </div>
                  <div className="text-mono-label text-black/60 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AbstractBackground>
    </section>
  );
};

export default VideoSection;
