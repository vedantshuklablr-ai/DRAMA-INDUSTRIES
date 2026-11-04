'use client';

import React, { useMemo } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { TITLES_CATALOGUE } from '@/data/movies';
import { MARVEL_CATALOGUE } from '@/data/marvelCatalog';
import { VideoPlayer } from '@/components/VideoPlayer';
import { ArrowLeft, Film, Info } from 'lucide-react';
import Link from 'next/link';

export default function WatchPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const titleId = params.id as string;
  const epParam = searchParams.get('ep');

  const movie = useMemo(() => {
    return (
      TITLES_CATALOGUE.find(t => t.id === titleId) ||
      MARVEL_CATALOGUE.find(t => t.id === titleId)
    );
  }, [titleId]);

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#08090c] pt-28 text-center text-white px-4">
        <h1 className="text-2xl font-bold">Video Not Found</h1>
        <Link href="/browse" className="inline-block mt-4 text-cyan-400 hover:underline">
          Return to Browse
        </Link>
      </div>
    );
  }

  // Determine active video URL
  let activeVideoUrl = movie.streamUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
  let activeTitle = movie.title;

  if (epParam && movie.seasons?.[0]?.episodes) {
    const episodeNum = parseInt(epParam);
    const episode = movie.seasons[0].episodes.find(e => e.episodeNumber === episodeNum);
    if (episode) {
      activeVideoUrl = episode.videoUrl;
      activeTitle = `${movie.title} - S1:E${episode.episodeNumber} "${episode.title}"`;
    }
  }

  return (
    <div className="min-h-screen bg-black pt-16 sm:pt-20 pb-16 flex flex-col justify-center px-2 sm:px-6 max-w-6xl mx-auto">
      
      {/* Top back navigation */}
      <div className="flex items-center justify-between pb-3 px-2">
        <Link
          href={`/title/${movie.id}`}
          className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Player to Title Details</span>
        </Link>
        <span className="text-[11px] font-semibold text-cyan-400 bg-cyan-950/70 border border-cyan-800/50 px-2 py-0.5 rounded">
          Authorized Streaming Feed
        </span>
      </div>

      {/* Video Player Component */}
      <VideoPlayer
        titleId={movie.id}
        title={activeTitle}
        videoUrl={activeVideoUrl}
        posterUrl={movie.backdropUrl || movie.posterUrl}
        nextEpisodeTitle={movie.type === 'WEB SERIES' ? 'Episode 2' : undefined}
        onNextEpisode={() => router.push(`/watch/${movie.id}?ep=2`)}
      />

      {/* Disclaimer under video */}
      <div className="mt-4 p-4 rounded-xl bg-[#10121a] border border-[#202538] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
        <p>
          Playing authorized demonstration media for <strong className="text-white">{movie.title}</strong>. DRM-protected full feature streams can be accessed directly on official licensed providers.
        </p>
        <Link
          href={`/title/${movie.id}`}
          className="flex-shrink-0 text-cyan-400 font-bold hover:underline"
        >
          View OTT Availability
        </Link>
      </div>

    </div>
  );
}
