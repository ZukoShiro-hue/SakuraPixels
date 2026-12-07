import React from 'react';
import { ClassicAnime, RETRO_AVATARS } from '../data/otakuData';

interface ChibiAvatarProps {
  avatarId: string;
  size?: number;
  className?: string;
}

export const ChibiAvatar: React.FC<ChibiAvatarProps> = ({
  avatarId,
  size = 52,
  className = '',
}) => {
  const avatar = RETRO_AVATARS.find((a) => a.id === avatarId) || RETRO_AVATARS[0];

  return (
    <div
      style={{
        width: size,
        height: size,
        background: avatar.bgGradient,
      }}
      className={`relative shrink-0 overflow-hidden rounded-lg border-2 border-[#68b6ef] shadow-[0_2px_6px_rgba(37,167,255,0.28),inset_0_1px_0_rgba(255,255,255,0.85)] flex items-center justify-center ${className}`}
      title={avatar.label}
    >
      {/* Frutiger Aero top specular highlight */}
      <div
        className="absolute inset-x-0 top-0 h-1/2 pointer-events-none rounded-t-md"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0) 100%)',
        }}
      />
      <svg viewBox="0 0 64 64" className="w-full h-full relative z-10" aria-hidden="true">
        <rect x="6" y="8" width="3" height="3" fill="rgba(255,255,255,0.65)" />
        <rect x="53" y="12" width="3" height="3" fill="rgba(255,255,255,0.65)" />

        {avatar.id === 'neko' && (
          <g>
            <polygon points="15,24 20,9 29,19" fill="#3a2342" />
            <polygon points="49,24 44,9 35,19" fill="#3a2342" />
            <polygon points="18,21 21,13 26,19" fill="#ff99cc" />
            <polygon points="46,21 43,13 38,19" fill="#ff99cc" />
            <circle cx="32" cy="34" r="16" fill="#ffe6d9" />
            <path d="M16 32 C16 18, 48 18, 48 32 C44 24, 38 23, 32 27 C26 23, 20 24, 16 32 Z" fill="#3a2342" />
            <ellipse cx="25" cy="35" rx="3.2" ry="4.2" fill="#2b1738" />
            <ellipse cx="39" cy="35" rx="3.2" ry="4.2" fill="#2b1738" />
            <circle cx="24" cy="33.5" r="1.3" fill="#ffffff" />
            <circle cx="38" cy="33.5" r="1.3" fill="#ffffff" />
            <ellipse cx="20" cy="40" rx="3" ry="1.5" fill="#ff80b3" opacity="0.7" />
            <ellipse cx="44" cy="40" rx="3" ry="1.5" fill="#ff80b3" opacity="0.7" />
            <path d="M29 41 Q30.5 43 32 41 Q33.5 43 35 41" fill="none" stroke="#993355" strokeWidth="1.6" strokeLinecap="round" />
            <rect x="23" y="50" width="18" height="4" rx="2" fill="#ff3385" />
            <circle cx="32" cy="54" r="3" fill="#ffd633" stroke="#996600" strokeWidth="1" />
          </g>
        )}

        {avatar.id === 'ninja' && (
          <g>
            <polygon points="14,26 11,15 22,19 27,8 33,18 42,9 44,20 53,16 49,28" fill="#ffcc33" />
            <circle cx="32" cy="36" r="15" fill="#ffe0cc" />
            <rect x="16" y="22" width="32" height="7" rx="2" fill="#1e3c72" />
            <rect x="24" y="23" width="16" height="5" rx="1" fill="#d9e2ec" />
            <circle cx="32" cy="25.5" r="1.5" fill="#486581" />
            <ellipse cx="25.5" cy="36" rx="2.8" ry="3.5" fill="#0f294a" />
            <ellipse cx="38.5" cy="36" rx="2.8" ry="3.5" fill="#0f294a" />
            <circle cx="24.8" cy="34.8" r="1.1" fill="#ffffff" />
            <circle cx="37.8" cy="34.8" r="1.1" fill="#ffffff" />
            <line x1="19" y1="39" x2="22" y2="39" stroke="#d9825b" strokeWidth="1.2" />
            <line x1="42" y1="39" x2="45" y2="39" stroke="#d9825b" strokeWidth="1.2" />
            <path d="M27 43 Q32 47 37 43" fill="none" stroke="#8c3b2b" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="21" y="51" width="22" height="10" rx="3" fill="#ff7700" />
          </g>
        )}

        {avatar.id === 'magical' && (
          <g>
            <ellipse cx="14" cy="40" rx="6" ry="14" fill="#ff99cc" />
            <ellipse cx="50" cy="40" rx="6" ry="14" fill="#ff99cc" />
            <circle cx="32" cy="34" r="15.5" fill="#fff0e6" />
            <path d="M16 32 C17 17, 47 17, 48 32 C43 24, 37 25, 32 23 C27 25, 21 24, 16 32 Z" fill="#ff70b8" />
            <polygon points="15,24 21,21 19,28" fill="#ffe066" />
            <polygon points="49,24 43,21 45,28" fill="#ffe066" />
            <ellipse cx="25.5" cy="35" rx="3.3" ry="4.3" fill="#2d8a68" />
            <ellipse cx="38.5" cy="35" rx="3.3" ry="4.3" fill="#2d8a68" />
            <circle cx="24.5" cy="33.5" r="1.4" fill="#ffffff" />
            <circle cx="37.5" cy="33.5" r="1.4" fill="#ffffff" />
            <circle cx="26.5" cy="36.8" r="0.8" fill="#ffe680" />
            <circle cx="39.5" cy="36.8" r="0.8" fill="#ffe680" />
            <path d="M29 42 Q32 45 35 42" fill="none" stroke="#cc3366" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M22 50 L42 50 L46 62 L18 62 Z" fill="#ff4da6" />
            <polygon points="32,51 34,55 38,55 35,57 36,61 32,58 28,61 29,57 26,55 30,55" fill="#ffe066" />
          </g>
        )}

        {avatar.id === 'mecha' && (
          <g>
            <polygon points="14,34 19,15 32,12 45,15 50,34 45,52 19,52" fill="#dce6f2" stroke="#2c4466" strokeWidth="2" />
            <polygon points="32,19 14,9 17,17 32,23 47,17 50,9" fill="#ffcc00" stroke="#996600" strokeWidth="1" />
            <polygon points="20,28 44,28 41,37 23,37" fill="#102542" />
            <polygon points="22,30 30,30 28,35 23,35" fill="#66ffcc" />
            <polygon points="34,30 42,30 41,35 36,35" fill="#66ffcc" />
            <polygon points="24,41 40,41 37,49 27,49" fill="#b8c9dc" />
            <line x1="27" y1="44" x2="37" y2="44" stroke="#486581" strokeWidth="1.3" />
            <line x1="28" y1="47" x2="36" y2="47" stroke="#486581" strokeWidth="1.3" />
          </g>
        )}

        {avatar.id === 'goth' && (
          <g>
            <path d="M13 54 L15 28 C16 14, 48 14, 49 28 L51 54 Z" fill="#191622" />
            <circle cx="32" cy="35" r="14.5" fill="#f7ece8" />
            <path d="M17 31 C19 18, 45 18, 47 31 C40 26, 35 33, 30 25 C25 32, 20 28, 17 31 Z" fill="#191622" />
            <ellipse cx="25.5" cy="36" rx="3" ry="3.8" fill="#881144" />
            <ellipse cx="38.5" cy="36" rx="3" ry="3.8" fill="#881144" />
            <circle cx="24.5" cy="34.5" r="1.2" fill="#ffffff" />
            <circle cx="37.5" cy="34.5" r="1.2" fill="#ffffff" />
            <line x1="29" y1="43" x2="35" y2="43" stroke="#552233" strokeWidth="1.5" />
            <rect x="23" y="49" width="18" height="4" fill="#111111" />
            <rect x="31" y="52" width="2" height="7" fill="#ff66b2" />
            <rect x="29" y="54" width="6" height="2" fill="#ff66b2" />
          </g>
        )}

        {avatar.id === 'gamer' && (
          <g>
            <path d="M14 34 C14 16, 50 16, 50 34" fill="none" stroke="#1e293b" strokeWidth="5" />
            <rect x="10" y="29" width="7" height="14" rx="3" fill="#ff4da6" stroke="#1e293b" strokeWidth="1.5" />
            <rect x="47" y="29" width="7" height="14" rx="3" fill="#ff4da6" stroke="#1e293b" strokeWidth="1.5" />
            <circle cx="32" cy="35" r="14.5" fill="#ffe6d5" />
            <path d="M17 31 C19 19, 45 19, 47 31 C40 24, 34 26, 30 23 C25 26, 20 25, 17 31 Z" fill="#2d4a7a" />
            <rect x="20" y="32" width="10" height="7" rx="1.5" fill="rgba(255,255,255,0.45)" stroke="#1e293b" strokeWidth="1.5" />
            <rect x="34" y="32" width="10" height="7" rx="1.5" fill="rgba(255,255,255,0.45)" stroke="#1e293b" strokeWidth="1.5" />
            <line x1="30" y1="35" x2="34" y2="35" stroke="#1e293b" strokeWidth="1.5" />
            <circle cx="25" cy="35.5" r="1.6" fill="#1e293b" />
            <circle cx="39" cy="35.5" r="1.6" fill="#1e293b" />
            <path d="M28 43 Q32 45.5 36 43" fill="none" stroke="#883322" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="20" y="50" width="24" height="12" rx="3" fill="#0088cc" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const PixelBanner: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Main Pink Star-Tiled Banner inspired by the Lucky Star 2008 Blog */}
      <div className="relative star-pink-pattern px-4 sm:px-6 pt-4 pb-3">
        {/* Frutiger Aero glossy top arc reflection */}
        <div
          className="absolute inset-x-0 top-0 h-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.08) 70%, rgba(255,255,255,0) 100%)',
          }}
        />

        {/* Floating glossy Aero water/glass orbs */}
        <div
          className="hidden sm:block absolute left-[28%] top-3 w-12 h-12 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92), rgba(110,231,255,0.45) 58%, rgba(37,167,255,0.22) 100%)',
            border: '1px solid rgba(255,255,255,0.75)',
            boxShadow: '0 4px 12px rgba(0,120,215,0.18)',
          }}
        />
        <div
          className="hidden sm:block absolute left-[35%] bottom-4 w-7 h-7 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92), rgba(184,245,66,0.55) 65%, rgba(132,199,29,0.25) 100%)',
            border: '1px solid rgba(255,255,255,0.8)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr_420px] gap-4 items-center">
          {/* Left blog title & intro block (matching らき厨 layout) */}
          <div className="flex flex-col gap-2.5 text-left">
            <div className="inline-flex items-center gap-2 self-start bg-white/85 backdrop-blur-sm border border-[#ff77b7] rounded-full px-3 py-1 shadow-[0_2px_8px_rgba(255,108,182,0.22)]">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#6ee7ff] to-[#1196eb] border border-white inline-block" />
              <span className="font-pixel text-[10px] text-[#c2185b]">
                AERO OTAKU BLOG · EST. 2004
              </span>
            </div>

            <div>
              <h1 className="font-pixel text-2xl sm:text-3xl font-bold text-[#611c3d] tracking-tight drop-shadow-[0_2px_0_rgba(255,255,255,0.9)]">
                らき☆おたく · Sakura &amp; Pixels
              </h1>
              <p className="text-xs text-[#4a1a31] font-tahoma leading-relaxed mt-1.5 max-w-md bg-white/75 backdrop-blur-xs rounded-lg px-3 py-2 border border-white/90 shadow-xs">
                Nostalgic <strong>Frutiger Aero &amp; Lucky Star (2006–2009)</strong> fanclub portal: RMVB fansubs, mIRC XDCC bots, anime karaoke, and retro guestbook vibes! &gt;_&lt;
              </p>
            </div>

            {/* Lucky Star style rounded pink logo emblem */}
            <div className="flex flex-wrap items-center gap-2 mt-0.5">
              <div className="inline-flex items-center gap-1.5 bg-gradient-to-b from-[#ff9fd0] to-[#ff55aa] text-white border-2 border-white rounded-full px-3.5 py-1 shadow-[0_3px_10px_rgba(224,62,144,0.35)]">
                <span className="font-pixel text-xs drop-shadow-[1px_1px_0_#9e1459]">
                  らき★すた
                </span>
                <span className="text-[11px] font-bold">Aero Theme 2008</span>
              </div>
              <span className="text-[10px] font-bold text-[#6b2144] bg-white/70 px-2 py-0.5 rounded border border-white">
                100% RMVB &amp; Winamp Ready
              </span>
            </div>
          </div>

          {/* Right Lucky Star illustration cropped cleanly from attached reference asset */}
          <div className="relative h-[210px] sm:h-[245px] rounded-xl overflow-hidden border-2 border-white/90 shadow-[0_8px_22px_rgba(181,34,107,0.28)] bg-[#ffa6cd]">
            <div
              role="img"
              aria-label="Lucky Star 2008 anime blog header artwork"
              className="w-full h-full"
              style={{
                backgroundImage: "url('/assets/aistudio/download__1__d1aa942d.jpe')",
                backgroundRepeat: 'no-repeat',
                backgroundSize: '172% auto',
                backgroundPosition: '79% 19%',
              }}
            />
            {/* Glossy Aero corner shine */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 38%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Signature Lime-Green Wave / Divider Bar from the Lucky Star Blog */}
      <div
        className="h-5 w-full relative border-t border-white/80 border-b-2 border-[#ff6eb4]"
        style={{
          background:
            'linear-gradient(180deg, #dcff7a 0%, #b4f23d 52%, #9ae01e 100%)',
        }}
      >
        <div
          className="absolute inset-x-0 top-0 h-1/2 pointer-events-none"
          style={{ background: 'rgba(255,255,255,0.38)' }}
        />
      </div>
    </div>
  );
};

export const LuckyKagamiCard: React.FC<{ visitCount: number }> = ({ visitCount }) => {
  return (
    <section className="win-box">
      <div className="win-titlebar-pink px-2.5 py-1.5 flex items-center justify-between">
        <h2 className="font-pixel text-[11px] font-bold tracking-wide">
          ★ BLOG MASCOT
        </h2>
        <span className="font-pixel text-[9px]">LUCKY☆STAR</span>
      </div>

      <div className="p-2.5 bg-gradient-to-b from-[#fff5fa] to-[#ffffff] flex flex-col gap-2.5">
        {/* Cropped Chibi Kagami frame matching right column of screenshot */}
        <div className="rounded-lg overflow-hidden border-2 border-[#ff8ec4] bg-[#ffd9ec] shadow-[0_3px_10px_rgba(255,108,182,0.22)]">
          <div
            role="img"
            aria-label="Chibi Kagami Lucky Star theme mascot"
            className="w-full aspect-square max-w-[190px] mx-auto"
            style={{
              backgroundImage: "url('/assets/aistudio/download__1__d1aa942d.jpe')",
              backgroundRepeat: 'no-repeat',
              backgroundSize: '640% auto',
              backgroundPosition: '87% 71%',
            }}
          />
          <div className="bg-gradient-to-r from-[#ff7ec0] to-[#ffa6d4] text-white text-[10px] font-bold px-2 py-1 text-center border-t border-white/70">
            ★ Aero &amp; Lucky☆Star Club
          </div>
        </div>

        {/* Classic Dragon Quest / Retro RPG black visit counter box like bottom-right of screenshot */}
        <div className="bg-[#0d0d14] border-2 border-[#d4dce6] rounded-md p-2.5 text-center text-white shadow-inner">
          <div className="font-pixel text-[10px] text-[#ffe066]">
            ★ YOKOSO! WELCOME BACK!
          </div>
          <div className="font-lcd text-lg text-[#7dffb3] tracking-wider mt-1 tabular-nums">
            Visit #{visitCount} to the club!
          </div>
        </div>
      </div>
    </section>
  );
};

export const AnimeCoverSvg: React.FC<{ anime: ClassicAnime; compact?: boolean }> = ({
  anime,
  compact = false,
}) => {
  const [c1, c2, c3] = anime.palette;

  return (
    <div
      className={`relative w-full aspect-[3/4] rounded-lg border-2 border-[#68b6ef] overflow-hidden shadow-[0_6px_14px_rgba(37,167,255,0.25)] flex flex-col justify-between ${
        compact ? 'p-1.5' : 'p-3'
      }`}
      style={{
        background: `linear-gradient(155deg, ${c1} 0%, ${c2} 58%, ${c3} 100%)`,
      }}
    >
      {/* Aero gloss highlight */}
      <div
        className="absolute inset-x-0 top-0 h-1/2 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0) 100%)',
        }}
      />

      <div
        className={`absolute inset-y-0 left-0 opacity-80 ${compact ? 'w-1.5' : 'w-3'}`}
        style={{ background: 'rgba(15, 23, 42, 0.28)' }}
      />

      <div className={`relative z-10 flex items-center justify-between ${compact ? 'pl-1' : 'pl-2'}`}>
        <span
          className={`font-pixel bg-white/95 text-[#142b47] rounded border border-[#599ad1] ${
            compact ? 'text-[7px] px-1 py-0' : 'text-[9px] px-1.5 py-0.5'
          }`}
        >
          {anime.year}
        </span>
        <span
          className={`font-pixel bg-[#142b47]/85 text-white rounded ${
            compact ? 'text-[7px] px-1 py-0' : 'text-[9px] px-1.5 py-0.5'
          }`}
        >
          {anime.type === 'Visual Novel' ? 'VN' : anime.isMoe ? 'MOE' : 'TV'}
        </span>
      </div>

      <div className={`relative z-10 flex items-center justify-center my-auto ${compact ? 'pl-1' : 'pl-2'}`}>
        <svg
          viewBox="0 0 100 100"
          className={`${compact ? 'w-12 h-12' : 'w-24 h-24'} drop-shadow-[0_3px_6px_rgba(0,0,0,0.22)]`}
          aria-hidden="true"
        >
          <circle cx="50" cy="50" r="42" fill="rgba(255,255,255,0.26)" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 3" />

          {anime.motif === 'sakura' && (
            <g>
              <path
                d="M50 18 C57 32, 72 32, 79 41 C69 50, 74 68, 63 77 C54 70, 46 70, 37 77 C26 68, 31 50, 21 41 C28 32, 43 32, 50 18 Z"
                fill="#ffffff"
                opacity="0.95"
              />
              <circle cx="50" cy="50" r="8" fill={c1} />
            </g>
          )}

          {anime.motif === 'star' && (
            <g>
              <polygon
                points="50,15 59,39 85,39 64,54 72,79 50,64 28,79 36,54 15,39 41,39"
                fill="#ffffff"
                opacity="0.95"
              />
              <circle cx="50" cy="50" r="7" fill={c1} />
            </g>
          )}

          {anime.motif === 'bell' && (
            /* Di Gi Charat cat-ear neko cap + bell */
            <g>
              <polygon points="22,42 28,16 42,32" fill="#ffffff" />
              <polygon points="78,42 72,16 58,32" fill="#ffffff" />
              <circle cx="50" cy="52" r="24" fill="#ffffff" opacity="0.95" />
              <circle cx="41" cy="49" r="3.5" fill="#1e293b" />
              <circle cx="59" cy="49" r="3.5" fill="#1e293b" />
              <circle cx="50" cy="72" r="8" fill="#ffe066" stroke="#b45309" strokeWidth="2" />
              <line x1="45" y1="73" x2="55" y2="73" stroke="#b45309" strokeWidth="2" />
            </g>
          )}

          {anime.motif === 'wing' && (
            /* Air / Shuffle ethereal feathered wings */
            <g>
              <path d="M48 56 C32 34, 14 28, 12 42 C18 46, 26 52, 20 60 C28 62, 36 62, 46 66 Z" fill="#ffffff" opacity="0.95" />
              <path d="M52 56 C68 34, 86 28, 88 42 C82 46, 74 52, 80 60 C72 62, 64 62, 54 66 Z" fill="#ffffff" opacity="0.95" />
              <circle cx="50" cy="52" r="9" fill={c3} stroke="#ffffff" strokeWidth="2" />
            </g>
          )}

          {anime.motif === 'scarf' && (
            /* Kanon winter scarf + taiyaki/snowflakes */
            <g>
              <rect x="28" y="34" width="44" height="16" rx="8" fill="#ff6eb4" stroke="#ffffff" strokeWidth="2" />
              <rect x="48" y="45" width="14" height="32" rx="4" fill="#ff4da6" stroke="#ffffff" strokeWidth="2" />
              <circle cx="30" cy="24" r="3" fill="#ffffff" />
              <circle cx="72" cy="26" r="2.5" fill="#ffffff" />
              <circle cx="66" cy="70" r="3" fill="#ffffff" />
            </g>
          )}

          {anime.motif === 'ufo' && (
            /* Onegai Teacher glasses + starry UFO over lake */
            <g>
              <ellipse cx="50" cy="42" rx="30" ry="11" fill="#ffffff" opacity="0.95" />
              <path d="M36 39 C36 25, 64 25, 64 39 Z" fill={c2} stroke="#ffffff" strokeWidth="2" />
              <polygon points="34,53 66,53 76,78 24,78" fill="rgba(255,255,255,0.45)" />
              <circle cx="38" cy="42" r="2.5" fill={c1} />
              <circle cx="50" cy="43" r="2.5" fill={c1} />
              <circle cx="62" cy="42" r="2.5" fill={c1} />
            </g>
          )}

          {anime.motif === 'twins' && (
            /* Onegai Twins twin hearts & matching hairpins */
            <g>
              <circle cx="36" cy="46" r="16" fill="#ffffff" opacity="0.92" />
              <circle cx="64" cy="46" r="16" fill="#ffffff" opacity="0.92" />
              <circle cx="36" cy="46" r="6" fill={c1} />
              <circle cx="64" cy="46" r="6" fill={c2} />
              <path d="M30 68 Q50 82 70 68" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}

          {anime.motif === 'notebook' && (
            /* School Days / Higurashi diary + ribbon bookmark */
            <g>
              <rect x="27" y="20" width="46" height="58" rx="4" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
              <rect x="33" y="28" width="34" height="8" rx="2" fill={c1} />
              <line x1="34" y1="46" x2="66" y2="46" stroke="#94a3b8" strokeWidth="2" />
              <line x1="34" y1="56" x2="66" y2="56" stroke="#94a3b8" strokeWidth="2" />
              <polygon points="56,20 64,20 64,42 60,37 56,42" fill="#e11d48" />
            </g>
          )}

          {anime.motif === 'moon' && (
            /* Tsukihime crimson/silver crescent moon */
            <g>
              <circle cx="50" cy="50" r="24" fill="#ffffff" opacity="0.95" />
              <circle cx="59" cy="44" r="19" fill={c1} />
              <line x1="25" y1="68" x2="76" y2="30" stroke="#ff4d6d" strokeWidth="2.5" />
            </g>
          )}

          {anime.motif === 'music' && (
            /* K-On! electric guitar & eighth note */
            <g>
              <path d="M40 72 C28 72, 26 56, 36 52 C42 49, 44 54, 44 54 L44 24 L72 18 L72 56 C72 64, 62 68, 56 64 C52 61, 54 53, 62 52 L66 52 L66 28 L50 32 L50 64 C50 69, 45 72, 40 72 Z" fill="#ffffff" opacity="0.95" />
            </g>
          )}

          {anime.motif === 'rose' && (
            /* Rozen Maiden / Saya no Uta rose blossom */
            <g>
              <circle cx="50" cy="48" r="22" fill="#ffffff" opacity="0.92" />
              <path d="M50 32 C60 32, 66 42, 58 50 C52 56, 40 52, 42 42 C44 35, 54 36, 52 44" fill="none" stroke={c1} strokeWidth="3.5" strokeLinecap="round" />
              <rect x="48" y="68" width="4" height="14" fill="#ffffff" />
            </g>
          )}

          {anime.motif === 'gear' && (
            /* Steins;Gate time gear & nixie */
            <g>
              <circle cx="50" cy="50" r="20" fill="none" stroke="#ffffff" strokeWidth="8" strokeDasharray="7 5" />
              <circle cx="50" cy="50" r="11" fill="#ffffff" opacity="0.92" />
              <circle cx="50" cy="50" r="5" fill={c2} />
            </g>
          )}

          {anime.motif === 'mecha' && (
            <g>
              <polygon points="50,18 76,38 68,78 32,78 24,38" fill="#ffffff" opacity="0.9" />
              <polygon points="28,44 72,44 65,56 35,56" fill={c1} />
              <polygon points="50,24 20,16 32,30 50,28 68,30 80,16" fill={c3} />
            </g>
          )}

          {anime.motif === 'sword' && (
            <g transform="rotate(35 50 50)">
              <rect x="46" y="16" width="8" height="48" fill="#ffffff" />
              <polygon points="50,8 46,16 54,16" fill="#ffffff" />
              <rect x="34" y="62" width="32" height="6" rx="2" fill={c3} />
              <rect x="47" y="68" width="6" height="16" fill="#1e293b" />
            </g>
          )}

          {anime.motif === 'spiral' && (
            <g fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round">
              <path d="M50 50 m0 -4 a4 4 0 1 1 -4 4 a8 8 0 1 1 8 8 a14 14 0 1 1 -14 -14 a20 20 0 1 1 20 20 a26 26 0 1 1 -26 -26" />
            </g>
          )}

          {anime.motif === 'ribbon' && (
            <g>
              <path d="M22 36 C22 24, 46 36, 50 48 C54 36, 78 24, 78 36 C78 52, 54 52, 50 48 C46 52, 22 52, 22 36 Z" fill="#ffffff" opacity="0.95" />
              <polygon points="46,48 34,78 44,72" fill="#ffffff" opacity="0.88" />
              <polygon points="54,48 66,78 56,72" fill="#ffffff" opacity="0.88" />
              <circle cx="50" cy="48" r="6" fill={c1} />
            </g>
          )}
        </svg>
      </div>

      <div className={`relative z-10 ${compact ? 'pl-1' : 'pl-2'}`}>
        <div
          className={`bg-white/95 border border-[#599ad1] rounded text-center shadow-xs ${
            compact ? 'px-1 py-0.5' : 'px-2 py-1.5'
          }`}
        >
          <div
            className={`font-bold text-[#142b47] leading-tight line-clamp-2 ${
              compact ? 'text-[9px]' : 'text-[11px]'
            }`}
          >
            {anime.title}
          </div>
        </div>
      </div>
    </div>
  );
};

interface RetroBadgeProps {
  title: string;
  topText: string;
  bottomText: string;
  bgLeft: string;
  bgRight: string;
  onClick?: () => void;
}

export const Badge88x31: React.FC<RetroBadgeProps> = ({
  title,
  topText,
  bottomText,
  bgLeft,
  bgRight,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    className="w-[88px] h-[31px] rounded-[3px] border border-[#2c5282] p-[1px] bg-white inline-flex flex-col justify-between overflow-hidden cursor-pointer hover:brightness-110 active:translate-y-[1px] shrink-0 text-left shadow-xs focus-visible:outline-2 focus-visible:outline-[#ff4da6]"
  >
    <div
      className="w-full h-[14px] px-1 flex items-center justify-center font-pixel text-[7px] leading-none text-white tracking-tight truncate"
      style={{ backgroundColor: bgLeft }}
    >
      {topText}
    </div>
    <div
      className="w-full h-[13px] px-1 flex items-center justify-center font-pixel text-[7px] leading-none text-[#102030] font-bold tracking-tight truncate"
      style={{ backgroundColor: bgRight }}
    >
      {bottomText}
    </div>
  </button>
);
