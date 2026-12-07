import React, { useEffect, useState } from 'react';
import { ClassicRecommender } from './components/ClassicRecommender';
import { ForumGuestbook } from './components/ForumGuestbook';
import { PixelBanner } from './components/RetroArt';
import { LeftSidebar, RightSidebar } from './components/SidebarWidgets';
import {
  ForumPost,
  INITIAL_FORUM_POSTS,
  INITIAL_POLL,
  MARQUEE_NEWS,
  MemberCardData,
  PollOption,
  RADIO_TRACKS,
} from './data/otakuData';
import { midiSynth } from './utils/midiSynth';
import { buildStandaloneSingleFileHtml } from './utils/singleFileHtmlGenerator';

const STORAGE_KEYS = {
  MEMBER: 'sakura_pixels_member_en_v1',
  POSTS: 'sakura_pixels_posts_en_v1',
  POLL_VOTES: 'sakura_pixels_poll_votes_en_v1',
  POLL_CHOICE: 'sakura_pixels_poll_choice_en_v1',
  VISITS: 'sakura_pixels_visits_en_v1',
};

function formatEnTimestamp(): string {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US');
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${dateStr} at ${timeStr}`;
}

export default function App() {
  const [member, setMember] = useState<MemberCardData | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.MEMBER);
      return raw ? (JSON.parse(raw) as MemberCardData) : null;
    } catch {
      return null;
    }
  });

  const [posts, setPosts] = useState<ForumPost[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.POSTS);
      return raw ? (JSON.parse(raw) as ForumPost[]) : INITIAL_FORUM_POSTS;
    } catch {
      return INITIAL_FORUM_POSTS;
    }
  });

  const [pollOptions, setPollOptions] = useState<PollOption[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.POLL_VOTES);
      return raw ? (JSON.parse(raw) as PollOption[]) : INITIAL_POLL.options;
    } catch {
      return INITIAL_POLL.options;
    }
  });

  const [votedOptionId, setVotedOptionId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.POLL_CHOICE);
    } catch {
      return null;
    }
  });

  const [visitCount] = useState<number>(() => {
    try {
      const current = parseInt(localStorage.getItem(STORAGE_KEYS.VISITS) || '14820', 10);
      const next = Number.isNaN(current) ? 14821 : current + 1;
      localStorage.setItem(STORAGE_KEYS.VISITS, String(next));
      return next;
    } catch {
      return 14821;
    }
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.14);
  const [searchQuery, setSearchQuery] = useState('');

  const [badgeNotice, setBadgeNotice] = useState<string | null>(null);
  const [showHtmlModal, setShowHtmlModal] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  useEffect(() => {
    try {
      if (member) {
        localStorage.setItem(STORAGE_KEYS.MEMBER, JSON.stringify(member));
      } else {
        localStorage.removeItem(STORAGE_KEYS.MEMBER);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [member]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    } catch {
      // Ignore storage quota issues
    }
  }, [posts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.POLL_VOTES, JSON.stringify(pollOptions));
      if (votedOptionId) {
        localStorage.setItem(STORAGE_KEYS.POLL_CHOICE, votedOptionId);
      } else {
        localStorage.removeItem(STORAGE_KEYS.POLL_CHOICE);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [pollOptions, votedOptionId]);

  useEffect(() => {
    return () => {
      midiSynth.stop();
    };
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      midiSynth.stop();
      setIsPlaying(false);
    } else {
      midiSynth.setVolume(volume);
      midiSynth.play(RADIO_TRACKS[currentTrackIndex]);
      setIsPlaying(true);
    }
  };

  const handleSelectTrack = (idx: number) => {
    setCurrentTrackIndex(idx);
    midiSynth.setVolume(volume);
    midiSynth.play(RADIO_TRACKS[idx]);
    setIsPlaying(true);
  };

  const handlePrevTrack = () => {
    const prev = (currentTrackIndex - 1 + RADIO_TRACKS.length) % RADIO_TRACKS.length;
    handleSelectTrack(prev);
  };

  const handleNextTrack = () => {
    const next = (currentTrackIndex + 1) % RADIO_TRACKS.length;
    handleSelectTrack(next);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    midiSynth.setVolume(val);
  };

  const handleAddPost = (newPost: Omit<ForumPost, 'id' | 'createdAt' | 'replies'>) => {
    const created: ForumPost = {
      ...newPost,
      id: `post-${Date.now()}`,
      createdAt: formatEnTimestamp(),
      replies: [],
    };
    setPosts((prev) => [created, ...prev]);
  };

  const handleAddReply = (
    postId: string,
    text: string,
    author: string,
    avatarId: string
  ) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          replies: [
            ...post.replies,
            {
              id: `rep-${Date.now()}`,
              author,
              avatarId,
              createdAt: formatEnTimestamp(),
              text,
            },
          ],
        };
      })
    );
  };

  const handleVote = (optionId: string) => {
    if (votedOptionId) return;
    setPollOptions((prev) =>
      prev.map((opt) =>
        opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
      )
    );
    setVotedOptionId(optionId);
  };

  const handleClearVote = () => {
    if (!votedOptionId) return;
    setPollOptions((prev) =>
      prev.map((opt) =>
        opt.id === votedOptionId && opt.votes > 0
          ? { ...opt, votes: opt.votes - 1 }
          : opt
      )
    );
    setVotedOptionId(null);
  };

  const handleDownloadSingleHtml = () => {
    const html = buildStandaloneSingleFileHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sakura-pixels-otaku-2000.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopySingleHtml = async () => {
    const html = buildStandaloneSingleFileHtml();
    try {
      await navigator.clipboard.writeText(html);
      setCopiedHtml(true);
      window.setTimeout(() => setCopiedHtml(false), 2500);
    } catch {
      setCopiedHtml(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen py-3 sm:py-5 px-2 sm:px-4 relative overflow-x-hidden">
      {/* Decorative Frutiger Aero floating glossy glass spheres */}
      <div
        className="hidden lg:block fixed top-16 left-6 w-24 h-24 rounded-full pointer-events-none opacity-80"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.95), rgba(110,231,255,0.45) 55%, rgba(37,167,255,0.18) 100%)',
          border: '1px solid rgba(255,255,255,0.85)',
          boxShadow: '0 8px 24px rgba(17,150,235,0.2)',
        }}
      />
      <div
        className="hidden lg:block fixed bottom-16 right-8 w-28 h-28 rounded-full pointer-events-none opacity-75"
        style={{
          background:
            'radial-gradient(circle at 32% 26%, rgba(255,255,255,0.95), rgba(184,245,66,0.45) 58%, rgba(132,199,29,0.2) 100%)',
          border: '1px solid rgba(255,255,255,0.85)',
          boxShadow: '0 8px 24px rgba(132,199,29,0.18)',
        }}
      />

      {/* Outer Windows Vista / Mozilla Firefox 2008 Frutiger Aero Browser Shell */}
      <div className="max-w-[1220px] mx-auto aero-window overflow-hidden relative z-10">
        {/* 1. Aero Window Titlebar */}
        <div className="aero-titlebar px-3 py-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-4 h-4 rounded-full shrink-0 border border-white shadow-xs inline-block"
              style={{
                background:
                  'radial-gradient(circle at 35% 30%, #ffe699, #ff77b7 55%, #1196eb 100%)',
              }}
            />
            <span className="text-xs font-bold text-[#0c2c4d] truncate drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]">
              らき☆おたく · Sakura &amp; Pixels 2008 — Mozilla Firefox (Aero Edition)
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('carteirinha')}
              className="w-6 h-5 rounded-xs border border-[#5f95c2] bg-white/70 hover:bg-white text-[10px] font-bold text-[#143a66] leading-none cursor-pointer"
              title="Go to top"
            >
              _
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('classicos')}
              className="w-6 h-5 rounded-xs border border-[#5f95c2] bg-white/70 hover:bg-white text-[10px] font-bold text-[#143a66] leading-none cursor-pointer"
              title="Classics"
            >
              □
            </button>
            <button
              type="button"
              onClick={() => setShowHtmlModal(true)}
              className="w-8 h-5 rounded-xs border border-[#b5374a] bg-gradient-to-b from-[#ff94a1] to-[#d93649] hover:brightness-110 text-[10px] font-bold text-white leading-none cursor-pointer"
              title="Export Single HTML"
            >
              ×
            </button>
          </div>
        </div>

        {/* 2. Classic 2008 Browser Toolbar & Address Bar */}
        <div className="bg-gradient-to-b from-[#eff8ff] to-[#d8edff] border-b border-[#8cc0eb] px-3 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('classicos')}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold border border-[#2c78bd] shadow-xs cursor-pointer"
              style={{
                background:
                  'linear-gradient(180deg, #a6f257 0%, #58b812 52%, #80de28 100%)',
              }}
              title="Classics Recommender"
            >
              ◀
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('forum')}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold border border-[#2c78bd] shadow-xs cursor-pointer"
              style={{
                background:
                  'linear-gradient(180deg, #8ee5ff 0%, #1994e6 52%, #47bfff 100%)',
              }}
              title="Forum / Guestbook"
            >
              ▶
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="win-btn px-2 py-1 text-[10px] font-bold cursor-pointer"
              title="Back to top"
            >
              Home
            </button>
          </div>

          <div className="flex-1 min-w-[200px] flex items-center bg-white border border-[#72b5e8] rounded-full px-3 py-1 shadow-[inset_0_1px_2px_rgba(0,60,120,0.12)] text-xs">
            <span className="text-[#ff4da6] mr-1.5 font-bold">★</span>
            <span className="text-[#183b61] truncate select-all">
              http://sakura-pixels.cocolog-en.com/lucky-aero-2008/
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="flex items-center bg-white border border-[#72b5e8] rounded-full px-2.5 py-0.5 shadow-inner">
              <span className="text-[10px] font-bold text-[#1488cc] mr-1">G</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guestbook..."
                className="w-28 sm:w-36 text-[11px] text-[#142b47] focus:outline-none bg-transparent"
                aria-label="Search guestbook posts"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowHtmlModal(true)}
              className="win-btn-lime px-2.5 py-1 text-[10px] font-bold cursor-pointer whitespace-nowrap"
            >
              Export Single HTML
            </button>
          </div>
        </div>

        {/* 3. Outer Cream-Pinstripe Blog Canvas */}
        <div className="blog-canvas-stripes p-2.5 sm:p-4">
          <div className="max-w-[1100px] mx-auto bg-white border-[3px] border-[#ff77b7] rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(219,70,145,0.22)]">
            <PixelBanner />

            {/* Scrolling News Marquee */}
            <div className="bg-gradient-to-r from-[#0e3461] via-[#115a9e] to-[#0e3461] text-[#e7ff99] border-b border-[#88c7f2] py-1.5 overflow-hidden marquee-wrap">
              <div className="marquee-track font-pixel text-[11px] tracking-wide">
                <span className="px-4 whitespace-nowrap">
                  {MARQUEE_NEWS.join('   •••   ')}
                </span>
                <span className="px-4 whitespace-nowrap" aria-hidden="true">
                  {MARQUEE_NEWS.join('   •••   ')}
                </span>
              </div>
            </div>

            {/* Glossy Frutiger Aero Navigation Ribbon */}
            <nav
              aria-label="Main fanclub navigation"
              className="bg-gradient-to-b from-[#ffffff] via-[#ebf7ff] to-[#d6eeff] border-b border-[#9fd4fa] px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2"
            >
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => scrollToSection('carteirinha')}
                  className="win-btn px-2.5 py-1 text-[11px] cursor-pointer whitespace-nowrap"
                >
                  ID Card
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('radio')}
                  className="win-btn px-2.5 py-1 text-[11px] cursor-pointer whitespace-nowrap"
                >
                  MIDI Radio
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('classicos')}
                  className="win-btn px-2.5 py-1 text-[11px] cursor-pointer whitespace-nowrap"
                >
                  Classics 1998–2009
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('forum')}
                  className="win-btn px-2.5 py-1 text-[11px] cursor-pointer whitespace-nowrap"
                >
                  Guestbook / Forum
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('enquete')}
                  className="win-btn px-2.5 py-1 text-[11px] cursor-pointer whitespace-nowrap"
                >
                  Poll
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('kangel-bot')}
                  className="win-btn-pink px-2.5 py-1 text-[11px] font-bold cursor-pointer whitespace-nowrap"
                >
                  ★ KAngel Bot
                </button>
              </div>

              <span className="text-[11px] font-bold text-[#c2185b]">
                ★ Frutiger Aero &amp; Lucky☆Star Edition
              </span>
            </nav>

            {badgeNotice && (
              <div className="bg-gradient-to-r from-[#fff0f8] to-[#eef9ff] border-b border-[#ff8ec4] px-4 py-2 flex items-center justify-between gap-3 text-xs">
                <span className="text-[#9e1459] font-bold">★ {badgeNotice}</span>
                <button
                  type="button"
                  onClick={() => setBadgeNotice(null)}
                  className="win-btn px-2 py-0.5 text-[10px] font-bold cursor-pointer shrink-0"
                >
                  Close
                </button>
              </div>
            )}

            {/* 3-Column 2008 Blog Grid */}
            <div className="p-3 sm:p-4 bg-gradient-to-b from-[#f6ffdf] via-[#f2fbff] to-[#ffffff] grid grid-cols-1 lg:grid-cols-[235px_1fr_240px] gap-4 items-start">
              <LeftSidebar
                member={member}
                onSaveMember={setMember}
                onResetMember={() => setMember(null)}
                isPlaying={isPlaying}
                currentTrackIndex={currentTrackIndex}
                volume={volume}
                onTogglePlay={handleTogglePlay}
                onSelectTrack={handleSelectTrack}
                onPrevTrack={handlePrevTrack}
                onNextTrack={handleNextTrack}
                onVolumeChange={handleVolumeChange}
                onBadgeNotice={(msg) => setBadgeNotice(msg)}
              />

              <main className="flex flex-col gap-4 min-w-0">
                {/* Welcome Blog Post */}
                <section className="win-box">
                  <div className="bg-[#f1ffbe] px-3 py-1 border-b border-[#d5f576] flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[#4a8009]">
                      Monday, June 23, 2008
                    </span>
                    <span className="text-[#0c74b8] font-bold">Aero Theme 2.0</span>
                  </div>
                  <div className="bg-gradient-to-r from-[#ff9fd0] via-[#ffbce0] to-[#ffe6f3] px-3 py-2 border-b border-[#ff8ec4] flex items-center gap-2">
                    <span className="text-[#fff699] drop-shadow-[0_1px_1px_rgba(180,30,100,0.6)] text-base leading-none">
                      ☆☆
                    </span>
                    <h2 className="text-xs sm:text-sm font-bold text-[#611c3d]">
                      Welcome to the Frutiger Aero &amp; 2000s Otaku Fanclub!
                    </h2>
                  </div>
                  <div className="p-3 bg-white text-xs text-[#1d2d40] leading-relaxed">
                    <p>
                      <strong>Yokoso! (^_^)/</strong> We blended translucent{' '}
                      <strong>Frutiger Aero</strong> gloss with the nostalgic charm of 2008{' '}
                      <strong>Lucky☆Star</strong> anime blogs! Generate your member ID card, play
                      chiptune MIDI loops, vote in the weekly poll, browse moe &amp; Visual Novel
                      covers, chat with <strong>OMGkawaiiAngel</strong>, and sign our guestbook.
                    </p>
                  </div>
                </section>

                <ClassicRecommender />

                <ForumGuestbook
                  posts={posts}
                  member={member}
                  searchQuery={searchQuery}
                  onAddPost={handleAddPost}
                  onAddReply={handleAddReply}
                />
              </main>

              <RightSidebar
                visitCount={visitCount}
                pollQuestion={INITIAL_POLL.question}
                pollOptions={pollOptions}
                votedOptionId={votedOptionId}
                onVote={handleVote}
                onClearVote={handleClearVote}
                onBadgeNotice={(msg) => setBadgeNotice(msg)}
              />
            </div>

            <footer className="bg-gradient-to-r from-[#ffd6eb] via-[#e4f5ff] to-[#e9ffc2] border-t-2 border-[#ff8ec4] px-4 py-3 text-center text-[11px] text-[#1d395c]">
              <span>
                <strong>らき☆おたく · Sakura &amp; Pixels 2000</strong> — Frutiger Aero &amp; 2008
                Anime Blog Aesthetic ·{' '}
              </span>
              <button
                type="button"
                onClick={() => setShowHtmlModal(true)}
                className="underline font-bold text-[#c2185b] hover:text-[#0c74b8] cursor-pointer"
              >
                Download Single HTML (.html)
              </button>
            </footer>
          </div>
        </div>

        {/* 4. Firefox 2008 Bottom Status Bar */}
        <div className="aero-titlebar border-t border-[#7fb4db] px-3 py-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#173b61]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-b from-[#a8f542] to-[#56a806] border border-white inline-block" />
            <span>Done · Waiting for 48MB RMVB episodes...</span>
          </div>
          <div className="flex items-center gap-3 tabular-nums text-[10px] font-bold">
            <span>Visitor #{String(visitCount).padStart(6, '0')}</span>
            <span>★ 100% Web Nostalgia</span>
          </div>
        </div>
      </div>

      {/* Standalone Single-File HTML Export Modal */}
      {showHtmlModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0b1b33]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="html-export-title"
        >
          <div className="win-box w-full max-w-2xl bg-white">
            <div className="win-titlebar-pink px-3 py-2 flex items-center justify-between">
              <h2 id="html-export-title" className="font-pixel text-xs font-bold">
                ★ EXPORT SINGLE-FILE HTML (.HTML)
              </h2>
              <button
                type="button"
                onClick={() => setShowHtmlModal(false)}
                className="win-btn px-2 py-0.5 text-[10px] font-bold cursor-pointer"
              >
                X
              </button>
            </div>

            <div className="p-4 flex flex-col gap-3 text-xs">
              <p className="text-[#1d2d40] leading-relaxed">
                Download or copy the complete{' '}
                <strong>single HTML file with embedded CSS and JavaScript</strong>, featuring the
                full <strong>Frutiger Aero &amp; Lucky☆Star 2008</strong> theme!
              </p>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDownloadSingleHtml}
                  className="win-btn-pink px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  Download sakura-pixels-otaku-2000.html
                </button>
                <button
                  type="button"
                  onClick={handleCopySingleHtml}
                  className="win-btn px-4 py-2 text-xs font-bold cursor-pointer"
                >
                  {copiedHtml ? 'Copied to clipboard!' : 'Copy HTML Code'}
                </button>
              </div>

              <textarea
                readOnly
                rows={12}
                value={buildStandaloneSingleFileHtml()}
                className="w-full font-mono text-[11px] bg-[#0f172a] text-[#7dffb3] p-2.5 rounded border-2 border-[#68b6ef]"
                aria-label="Complete single-file HTML source code"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
