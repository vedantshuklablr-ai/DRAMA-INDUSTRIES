'use client';

import React, { useRef, useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize, 
  RotateCcw, 
  RotateCw, 
  Settings, 
  Subtitles, 
  FastForward, 
  PictureInPicture2, 
  ArrowLeft,
  SkipForward
} from 'lucide-react';
import { usePreferences } from '@/context/PreferencesContext';
import { formatRuntime } from '@/lib/utils';
import Link from 'next/link';

interface VideoPlayerProps {
  titleId: string;
  title: string;
  videoUrl: string;
  posterUrl: string;
  nextEpisodeTitle?: string;
  onNextEpisode?: () => void;
  onBack?: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  titleId,
  title,
  videoUrl,
  posterUrl,
  nextEpisodeTitle,
  onNextEpisode,
  onBack
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { updateProgress, watchlist } = usePreferences();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedQuality, setSelectedQuality] = useState('1080p');
  const [selectedSubtitle, setSelectedSubtitle] = useState<'off' | 'en' | 'hi'>('off');
  const [showControls, setShowControls] = useState(true);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);

  // Resume playback from saved progress
  useEffect(() => {
    const existing = watchlist.find(w => w.titleId === titleId);
    if (existing?.progressSeconds && videoRef.current) {
      videoRef.current.currentTime = existing.progressSeconds;
      setCurrentTime(existing.progressSeconds);
    }
  }, [titleId]);

  // Hide controls after inactivity
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (isPlaying) setShowControls(false);
      }, 3500);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timer);
    };
  }, [isPlaying]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 1;
    setCurrentTime(curr);
    setDuration(dur);

    // Save progress every few seconds
    if (Math.floor(curr) % 5 === 0) {
      const pct = (curr / dur) * 100;
      updateProgress(titleId, Math.floor(curr), pct);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const skipSeconds = (seconds: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Math.max(0, Math.min(duration, videoRef.current.currentTime + seconds));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
      setIsMuted(newVol === 0);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.muted = false;
      setIsMuted(false);
    } else {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const togglePiP = async () => {
    if (!videoRef.current) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await videoRef.current.requestPictureInPicture();
      }
    } catch (e) {
      console.warn('PiP not supported or disallowed:', e);
    }
  };

  const changeSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video max-h-[85vh] bg-black rounded-2xl overflow-hidden shadow-2xl select-none group focus:outline-none"
      onDoubleClick={toggleFullscreen}
      data-tv-focusable="true"
    >
      {/* HTML5 Native Video Tag */}
      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        className="w-full h-full object-contain cursor-pointer"
        onClick={togglePlay}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => videoRef.current && setDuration(videoRef.current.duration)}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => { setIsBuffering(false); setIsPlaying(true); }}
        onPause={() => setIsPlaying(false)}
      >
        <track kind="captions" srcLang="en" label="English" default={selectedSubtitle === 'en'} />
        <track kind="captions" srcLang="hi" label="Hindi" default={selectedSubtitle === 'hi'} />
      </video>

      {/* Buffering Indicator */}
      {isBuffering && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 pointer-events-none">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin shadow-electric-glow" />
        </div>
      )}

      {/* Simulated Subtitles Overlay */}
      {selectedSubtitle !== 'off' && isPlaying && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-black/75 rounded text-white text-sm sm:text-base font-medium pointer-events-none text-center">
          {selectedSubtitle === 'en' ? `[Dialogue: ${title}]` : `[संवाद: ${title}]`}
        </div>
      )}

      {/* Overlay Top Bar (Back button & Title) */}
      <div
        className={`absolute top-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-b from-black/90 via-black/50 to-transparent flex items-center justify-between transition-opacity duration-300 z-20 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-4">
          <Link
            href="/browse"
            onClick={onBack}
            data-tv-focusable="true"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all hover:scale-110"
            title="Back to Catalog"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h3 className="text-white font-bold text-sm sm:text-lg tracking-wide">{title}</h3>
            <span className="text-xs text-cyan-400 font-semibold">Authorized Stream • 1080p Ultra HD</span>
          </div>
        </div>

        {nextEpisodeTitle && onNextEpisode && (
          <button
            onClick={onNextEpisode}
            data-tv-focusable="true"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-cyan-400 text-black font-bold text-xs hover:bg-cyan-300 transition-all shadow-electric-glow"
          >
            <span>Next: {nextEpisodeTitle}</span>
            <SkipForward className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Center Big Play Button when Paused */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-20 h-20 rounded-full bg-cyan-400/90 text-black flex items-center justify-center shadow-electric-glow transform scale-110 transition-transform">
            <Play className="w-9 h-9 fill-black ml-1" />
          </div>
        </div>
      )}

      {/* Overlay Bottom Controls Bar */}
      <div
        className={`absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black/95 via-black/70 to-transparent transition-opacity duration-300 z-20 ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Seek Bar */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-mono text-gray-300 min-w-[45px]">{formatSeconds(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            data-tv-focusable="true"
            className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-400 hover:h-2.5 transition-all"
          />
          <span className="text-xs font-mono text-gray-400 min-w-[45px]">{formatSeconds(duration)}</span>
        </div>

        {/* Controls Row */}
        <div className="flex items-center justify-between">
          {/* Left Buttons: Play, Rewind 10, Forward 10, Volume */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              data-tv-focusable="true"
              className="p-2 text-white hover:text-cyan-400 transition-colors"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current" />}
            </button>

            <button
              onClick={() => skipSeconds(-10)}
              data-tv-focusable="true"
              className="p-2 text-gray-300 hover:text-white transition-colors"
              title="Rewind 10 seconds"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={() => skipSeconds(10)}
              data-tv-focusable="true"
              className="p-2 text-gray-300 hover:text-white transition-colors"
              title="Fast forward 10 seconds"
            >
              <RotateCw className="w-5 h-5" />
            </button>

            {/* Volume slider */}
            <div className="flex items-center gap-2 group/vol ml-2">
              <button onClick={toggleMute} data-tv-focusable="true" className="text-gray-300 hover:text-white">
                {isMuted || volume === 0 ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                data-tv-focusable="true"
                className="w-16 sm:w-20 h-1 bg-gray-700 rounded appearance-none cursor-pointer accent-cyan-400 opacity-60 group-hover/vol:opacity-100 transition-opacity"
              />
            </div>
          </div>

          {/* Right Buttons: Subtitles, Speed, Settings, PiP, Fullscreen */}
          <div className="flex items-center gap-3 relative">
            {/* Subtitles Toggle */}
            <button
              onClick={() => {
                const next = selectedSubtitle === 'off' ? 'en' : selectedSubtitle === 'en' ? 'hi' : 'off';
                setSelectedSubtitle(next);
              }}
              data-tv-focusable="true"
              className={`p-2 rounded transition-colors ${
                selectedSubtitle !== 'off' ? 'text-cyan-400 font-bold' : 'text-gray-400 hover:text-white'
              }`}
              title={`Subtitles: ${selectedSubtitle.toUpperCase()}`}
            >
              <Subtitles className="w-5 h-5" />
            </button>

            {/* Playback Speed selector */}
            <div className="relative">
              <button
                onClick={() => setShowSettingsMenu(!showSettingsMenu)}
                data-tv-focusable="true"
                className="px-2 py-1 text-xs font-bold text-gray-300 hover:text-cyan-400 border border-gray-700 rounded transition-colors flex items-center gap-1"
                title="Playback Settings"
              >
                <Settings className="w-4 h-4" />
                <span>{playbackSpeed}x</span>
              </button>

              {/* Settings Dropdown */}
              {showSettingsMenu && (
                <div className="absolute right-0 bottom-10 w-44 bg-[#12141c] border border-gray-800 rounded-xl p-3 shadow-2xl z-50 text-xs space-y-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400">Speed</span>
                    <div className="grid grid-cols-4 gap-1 mt-1">
                      {[0.75, 1, 1.25, 1.5].map((speed) => (
                        <button
                          key={speed}
                          onClick={() => changeSpeed(speed)}
                          className={`py-1 rounded text-center font-bold ${
                            playbackSpeed === speed ? 'bg-cyan-500 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                          }`}
                        >
                          {speed}x
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400">Quality</span>
                    <div className="flex gap-1 mt-1">
                      {['720p', '1080p', '4K'].map((q) => (
                        <button
                          key={q}
                          onClick={() => setSelectedQuality(q)}
                          className={`flex-1 py-1 rounded text-center font-bold text-[10px] ${
                            selectedQuality === q ? 'bg-cyan-500 text-black' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                          }`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Picture in Picture */}
            <button
              onClick={togglePiP}
              data-tv-focusable="true"
              className="p-2 text-gray-300 hover:text-white transition-colors hidden sm:block"
              title="Picture in Picture"
            >
              <PictureInPicture2 className="w-5 h-5" />
            </button>

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              data-tv-focusable="true"
              className="p-2 text-gray-300 hover:text-white transition-colors"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
