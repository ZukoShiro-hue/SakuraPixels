import React, { useState } from 'react';
import { ANIME_2000S_LIST, ClassicAnime } from '../data/otakuData';
import { AnimeCoverSvg } from './RetroArt';

type RecommenderFilter = 'All' | 'Moe Anime' | 'Visual Novel' | 'Anime TV';

export const ClassicRecommender: React.FC = () => {
  const [filterType, setFilterType] = useState<RecommenderFilter>('All');
  const [currentAnime, setCurrentAnime] = useState<ClassicAnime>(ANIME_2000S_LIST[0]);

  const pool = ANIME_2000S_LIST.filter((item) => {
    if (filterType === 'All') return true;
    if (filterType === 'Moe Anime') return Boolean(item.isMoe);
    return item.type === filterType;
  });

  const recommendRandom = () => {
    const candidates = pool.filter((item) => item.id !== currentAnime.id);
    const listToPick = candidates.length > 0 ? candidates : pool;
    const picked = listToPick[Math.floor(Math.random() * listToPick.length)];
    if (picked) {
      setCurrentAnime(picked);
    }
  };

  const handleFilterChange = (nextFilter: RecommenderFilter) => {
    setFilterType(nextFilter);
    const nextPool = ANIME_2000S_LIST.filter((item) => {
      if (nextFilter === 'All') return true;
      if (nextFilter === 'Moe Anime') return Boolean(item.isMoe);
      return item.type === nextFilter;
    });
    if (!nextPool.some((item) => item.id === currentAnime.id) && nextPool[0]) {
      setCurrentAnime(nextPool[0]);
    }
  };

  return (
    <section id="classicos" className="win-box">
      <div className="win-titlebar-lime px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-pixel text-xs font-bold tracking-wide flex items-center gap-1.5">
          <span>☆☆</span> MOE &amp; VISUAL NOVEL RECOMMENDER (1998–2009)
        </h2>
        <span className="font-pixel text-[10px] tabular-nums">
          {pool.length} COVERS IN ARCHIVE
        </span>
      </div>

      <div className="p-3 sm:p-4 bg-gradient-to-b from-[#fcfff2] to-[#ffffff] flex flex-col gap-3.5">
        {/* Controls row */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-dashed border-[#ff8cc6] pb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'Moe Anime', 'Visual Novel', 'Anime TV'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleFilterChange(tab)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md border cursor-pointer transition-colors ${
                  filterType === tab
                    ? 'bg-gradient-to-b from-[#66ccff] to-[#1196eb] text-white border-[#0c74b8] shadow-xs'
                    : 'bg-white text-[#1b3a5c] border-[#88c7f2] hover:border-[#ff5cab]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={recommendRandom}
            className="win-btn-pink px-4 py-1.5 text-xs font-bold cursor-pointer"
          >
            ★ Recommend a classic!
          </button>
        </div>

        {/* Technical Sheet */}
        <div className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-4 items-start bg-white border border-[#ff9ece] rounded-lg p-3 shadow-[0_3px_10px_rgba(255,119,183,0.12)]">
          <div className="w-[140px] mx-auto sm:mx-0">
            <AnimeCoverSvg anime={currentAnime} />
          </div>

          <div className="flex flex-col gap-2 min-w-0">
            <div className="border-b border-dashed border-[#ff8ec4] pb-2">
              <div className="text-[11px] font-bold text-[#d92b82]">
                {currentAnime.type} {currentAnime.isMoe ? '· Moe Classic' : ''} ·{' '}
                {currentAnime.year} · {currentAnime.studio}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#0e3461] mt-0.5 leading-snug flex items-center gap-1.5">
                <span className="text-[#ff66b2]">☆</span>
                <span>{currentAnime.title}</span>
              </h3>
            </div>

            <dl className="grid grid-cols-1 gap-1.5 text-xs">
              <div className="flex flex-wrap gap-1">
                <dt className="font-bold text-[#143a66]">Genre:</dt>
                <dd className="text-[#26384d]">{currentAnime.genre}</dd>
              </div>
              <div className="flex flex-wrap gap-1">
                <dt className="font-bold text-[#143a66]">How we watched it back then:</dt>
                <dd className="text-[#0c74b8] font-bold">{currentAnime.classicFormat}</dd>
              </div>
            </dl>

            <p className="text-xs text-[#1f2f40] leading-relaxed mt-1">
              {currentAnime.synopsis}
            </p>

            <div className="bg-[#fff5f9] border border-dashed border-[#ff85b8] rounded-md p-2.5 text-[11px] text-[#5e2240] leading-snug">
              <strong>Otaku Memory:</strong> {currentAnime.eraNote}
            </div>
          </div>
        </div>

        {/* Visual Covers Gallery Grid */}
        <div className="pt-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#143a66]">
              ★ Cover Gallery ({pool.length}) — click any cover to view details:
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-[340px] overflow-y-auto p-1.5 bg-[#f4fbff] border border-[#b3dfff] rounded-lg">
            {pool.map((item) => {
              const active = item.id === currentAnime.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentAnime(item)}
                  className={`p-1 rounded-lg transition-transform cursor-pointer text-left ${
                    active
                      ? 'ring-2 ring-[#ff4da6] bg-[#ffe3f1] scale-[1.02]'
                      : 'hover:bg-white hover:ring-1 hover:ring-[#3cb8ff]'
                  }`}
                >
                  <AnimeCoverSvg anime={item} compact />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
