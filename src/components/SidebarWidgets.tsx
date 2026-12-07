import React, { useState } from 'react';
import {
  FAVORITE_ANIME_CHOICES,
  MemberCardData,
  PollOption,
  RADIO_TRACKS,
  RETRO_AVATARS,
} from '../data/otakuData';
import { KAngelBot } from './KAngelBot';
import { Badge88x31, ChibiAvatar, LuckyKagamiCard } from './RetroArt';

interface LeftSidebarProps {
  member: MemberCardData | null;
  onSaveMember: (data: MemberCardData) => void;
  onResetMember: () => void;
  isPlaying: boolean;
  currentTrackIndex: number;
  volume: number;
  onTogglePlay: () => void;
  onSelectTrack: (idx: number) => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onVolumeChange: (val: number) => void;
  onBadgeNotice: (msg: string) => void;
}

const CALENDAR_DIARY_NOTES: Record<number, string> = {
  1: '06/01/2008: Sunday manga run! Grabbed the newest Lucky Star & Cardcaptor Sakura volumes.',
  4: '06/04/2008: Late-night 48MB RMVB episode download via mIRC XDCC finished!',
  16: '06/16/2008: Hare Hare Yukai courtyard dance rehearsal for the upcoming anime con!',
  23: '06/23/2008: Updated the blog layout with Frutiger Aero + Lucky☆Star theme >_<',
};

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  member,
  onSaveMember,
  onResetMember,
  isPlaying,
  currentTrackIndex,
  volume,
  onTogglePlay,
  onSelectTrack,
  onPrevTrack,
  onNextTrack,
  onVolumeChange,
  onBadgeNotice,
}) => {
  const [editing, setEditing] = useState(!member);
  const [nick, setNick] = useState(member?.nick || '');
  const [favoriteAnime, setFavoriteAnime] = useState(
    member?.favoriteAnime || FAVORITE_ANIME_CHOICES[0]
  );
  const [avatarId, setAvatarId] = useState(member?.avatarId || RETRO_AVATARS[0].id);
  const [subnick, setSubnick] = useState(member?.subnick || 'Online on MSN ~ ping me!');
  const [formError, setFormError] = useState('');
  const [selectedCalDay, setSelectedCalDay] = useState<number>(23);

  const activeTrack = RADIO_TRACKS[currentTrackIndex] || RADIO_TRACKS[0];

  const handleMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNick = nick.trim();
    if (!cleanNick) {
      setFormError('Please enter your otaku nickname first!');
      return;
    }
    setFormError('');
    const num =
      member?.memberNumber ||
      String(Math.floor(100 + Math.random() * 899)).padStart(4, '0');
    onSaveMember({
      nick: cleanNick,
      favoriteAnime,
      avatarId,
      subnick: subnick.trim() || 'Online in the club!',
      memberNumber: num,
      joinedAt: member?.joinedAt || 'Member since 2008',
    });
    setEditing(false);
  };

  const handleEditOpen = () => {
    if (member) {
      setNick(member.nick);
      setFavoriteAnime(member.favoriteAnime);
      setAvatarId(member.avatarId);
      setSubnick(member.subnick);
    }
    setEditing(true);
  };

  return (
    <aside className="flex flex-col gap-3.5">
      {/* 0. Calendar June 2008 */}
      <section className="win-box">
        <div className="win-titlebar-pink px-2.5 py-1.5 flex items-center justify-between">
          <h2 className="font-pixel text-[11px] font-bold tracking-wide flex items-center gap-1">
            <span>★</span> JUNE 2008
          </h2>
          <span className="font-pixel text-[9px]">DIARY</span>
        </div>

        <div className="p-2.5 bg-white">
          <div className="grid grid-cols-7 gap-0.5 text-center text-[10px]">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
              <div
                key={idx}
                className="font-bold text-[#ff5cab] pb-1 border-b border-dotted border-[#ffb3d9]"
              >
                {d}
              </div>
            ))}
            {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
              const hasPost = Boolean(CALENDAR_DIARY_NOTES[day]);
              const isSelected = selectedCalDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => {
                    setSelectedCalDay(day);
                    if (CALENDAR_DIARY_NOTES[day]) {
                      onBadgeNotice(CALENDAR_DIARY_NOTES[day]);
                    }
                  }}
                  className={`py-0.5 rounded tabular-nums text-[10px] ${
                    hasPost
                      ? isSelected
                        ? 'bg-[#ff4da6] text-white font-bold cursor-pointer'
                        : 'text-[#d92b82] underline font-bold hover:bg-[#ffe3f1] cursor-pointer'
                      : 'text-[#6c7d93]'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] text-[#5e2a44] bg-[#fff5fa] border border-dashed border-[#ff9ece] rounded px-2 py-1.5 mt-2 leading-snug">
            {CALENDAR_DIARY_NOTES[selectedCalDay] ||
              'Click the pink underlined dates to read 2008 blog memories!'}
          </p>
        </div>
      </section>

      {/* 1. Club Member ID Card */}
      <section id="carteirinha" className="win-box">
        <div className="win-titlebar-pink px-2.5 py-1.5 flex items-center justify-between">
          <h2 className="font-pixel text-[11px] font-bold tracking-wide">
            ★ PROFILE &amp; ID CARD
          </h2>
          <span className="font-pixel text-[9px] opacity-90">ID</span>
        </div>

        <div className="p-2.5 bg-gradient-to-b from-[#fff7fb] to-[#ffffff]">
          {member && !editing ? (
            <div className="border-2 border-dashed border-[#ff77b7] rounded-lg bg-white p-2.5 shadow-[0_3px_10px_rgba(255,119,183,0.16)]">
              <div className="flex items-center justify-between border-b border-dotted border-[#88c7f2] pb-1.5 mb-2">
                <span className="font-pixel text-[9px] text-[#0c74b8]">
                  LUCKY☆OTAKU ID
                </span>
                <span className="font-pixel text-[9px] text-[#d92b82] tabular-nums">
                  #{member.memberNumber}
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <ChibiAvatar avatarId={member.avatarId} size={54} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-[#142b47] truncate">
                    {member.nick}
                  </div>
                  <div className="text-[10px] text-[#d92b82] font-bold mt-0.5 leading-snug">
                    ★ {member.favoriteAnime}
                  </div>
                  <div className="text-[10px] text-[#4a627d] italic mt-1 break-words">
                    “{member.subnick}”
                  </div>
                </div>
              </div>

              <div className="mt-2.5 pt-2 border-t border-dotted border-[#ff99cc] flex items-center justify-between gap-2">
                <span className="text-[10px] text-[#55708f]">{member.joinedAt}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleEditOpen}
                    className="win-btn px-2 py-1 text-[10px] font-bold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetMember();
                      setNick('');
                      setEditing(true);
                    }}
                    className="win-btn px-2 py-1 text-[10px] cursor-pointer"
                  >
                    New
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleMemberSubmit} className="flex flex-col gap-2 text-xs">
              <p className="text-[10px] text-[#3a506b] leading-snug">
                Create your club ID card to sign the guestbook with your chibi avatar!
              </p>

              <div>
                <label
                  htmlFor="member-nick"
                  className="block text-[10px] font-bold text-[#1b3a5c] mb-0.5"
                >
                  Your Nickname:
                </label>
                <input
                  id="member-nick"
                  type="text"
                  maxLength={22}
                  value={nick}
                  onChange={(e) => setNick(e.target.value)}
                  placeholder="Ex: Konata_2008"
                  className="w-full rounded border border-[#72b5e8] bg-white px-2 py-1 text-xs text-[#142b47] focus:outline-none focus:border-[#ff4da6]"
                />
              </div>

              <div>
                <label
                  htmlFor="member-anime"
                  className="block text-[10px] font-bold text-[#1b3a5c] mb-0.5"
                >
                  Favorite Anime:
                </label>
                <select
                  id="member-anime"
                  value={favoriteAnime}
                  onChange={(e) => setFavoriteAnime(e.target.value)}
                  className="w-full rounded border border-[#72b5e8] bg-white px-2 py-1 text-xs text-[#142b47] focus:outline-none focus:border-[#ff4da6]"
                >
                  {FAVORITE_ANIME_CHOICES.map((anime) => (
                    <option key={anime} value={anime}>
                      {anime}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-[10px] font-bold text-[#1b3a5c] mb-1">
                  Chibi Avatar:
                </span>
                <div className="grid grid-cols-3 gap-1">
                  {RETRO_AVATARS.map((av) => {
                    const selected = avatarId === av.id;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => setAvatarId(av.id)}
                        className={`p-1 rounded flex flex-col items-center gap-0.5 border cursor-pointer transition-colors ${
                          selected
                            ? 'bg-[#ffd6eb] border-2 border-[#ff4da6]'
                            : 'bg-white border-[#a8d5f7] hover:border-[#ff66b2]'
                        }`}
                      >
                        <ChibiAvatar avatarId={av.id} size={32} />
                        <span className="text-[8px] font-bold text-[#1b3a5c] truncate w-full text-center">
                          {av.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="member-subnick"
                  className="block text-[10px] font-bold text-[#1b3a5c] mb-0.5"
                >
                  MSN Personal Message:
                </label>
                <input
                  id="member-subnick"
                  type="text"
                  maxLength={45}
                  value={subnick}
                  onChange={(e) => setSubnick(e.target.value)}
                  placeholder="Ex: Listening to Motteke!..."
                  className="w-full rounded border border-[#72b5e8] bg-white px-2 py-1 text-xs text-[#142b47] focus:outline-none focus:border-[#ff4da6]"
                />
              </div>

              {formError && (
                <div className="text-[10px] text-[#c2185b] font-bold bg-[#ffe6f0] border border-[#ff80b3] rounded px-2 py-1">
                  {formError}
                </div>
              )}

              <div className="flex items-center gap-1.5 pt-0.5">
                <button
                  type="submit"
                  className="win-btn-pink flex-1 py-1.5 px-2 text-xs font-bold cursor-pointer"
                >
                  Generate ID Card
                </button>
                {member && (
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="win-btn py-1.5 px-2 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 2. Mini Aero MIDI Radio */}
      <section id="radio" className="win-box">
        <div className="win-titlebar-blue px-2.5 py-1.5 flex items-center justify-between">
          <h2 className="font-pixel text-[11px] font-bold tracking-wide">
            ♪ AERO MIDI RADIO
          </h2>
          <span className="font-pixel text-[9px]">WMP 11</span>
        </div>

        <div className="p-2.5 bg-gradient-to-b from-[#e8f7ff] to-[#ffffff]">
          <div className="bg-gradient-to-b from-[#0b2038] to-[#123154] border border-[#6cc4ff] rounded-md p-2 text-[#7dffb3] shadow-inner">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-lcd text-base leading-none tracking-wide truncate text-[#8effc1]">
                  {activeTrack.title}
                </div>
                <div className="font-lcd text-xs text-[#79d7ff] leading-tight mt-0.5 truncate">
                  {activeTrack.subtitle}
                </div>
              </div>
              <span className="font-pixel text-[8px] px-1.5 py-0.5 rounded bg-[#184470] text-[#ffe066] shrink-0">
                {isPlaying ? 'PLAY' : 'STOP'}
              </span>
            </div>

            <div className="flex items-end gap-1 h-4 mt-2 border-t border-[#1e4b7a] pt-1">
              {[0.5, 0.9, 0.65, 1, 0.75, 0.45, 0.85, 0.6, 0.95, 0.7].map(
                (barHeight, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-xs transition-all duration-150"
                    style={{
                      height: isPlaying ? `${Math.round(barHeight * 100)}%` : '22%',
                      background:
                        i % 2 === 0
                          ? 'linear-gradient(180deg, #ff77b7 0%, #6ee7ff 100%)'
                          : 'linear-gradient(180deg, #b8f542 0%, #5cff9d 100%)',
                    }}
                  />
                )
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-1 mt-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onPrevTrack}
                className="win-btn px-2 py-1 text-[10px] font-bold cursor-pointer"
                title="Previous track"
              >
                |&lt;&lt;
              </button>
              <button
                type="button"
                onClick={onTogglePlay}
                className="win-btn-pink px-2.5 py-1 text-[10px] font-bold cursor-pointer"
              >
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={onNextTrack}
                className="win-btn px-2 py-1 text-[10px] font-bold cursor-pointer"
                title="Next track"
              >
                &gt;&gt;|
              </button>
            </div>

            <label className="flex items-center gap-1 text-[10px] font-bold text-[#1b3a5c]">
              <span>Vol</span>
              <input
                type="range"
                min={0}
                max={0.3}
                step={0.02}
                value={volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="w-12 accent-[#25a7ff] cursor-pointer"
                aria-label="Radio volume"
              />
            </label>
          </div>

          <div className="mt-2 bg-white border border-[#9fd4fa] rounded overflow-hidden divide-y divide-[#e6f4ff]">
            {RADIO_TRACKS.map((track, idx) => {
              const active = idx === currentTrackIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(idx)}
                  className={`w-full text-left px-2 py-1 text-[10px] flex items-center justify-between cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#ffd6eb] text-[#9e1459] font-bold'
                      : 'hover:bg-[#eff9ff] text-[#1f3958]'
                  }`}
                >
                  <span className="truncate">{track.title}</span>
                  <span className="font-lcd text-xs shrink-0 ml-1">
                    {active && isPlaying ? '♪' : `${track.bpm}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </aside>
  );
};

interface RightSidebarProps {
  visitCount: number;
  pollQuestion: string;
  pollOptions: PollOption[];
  votedOptionId: string | null;
  onVote: (optionId: string) => void;
  onClearVote: () => void;
  onBadgeNotice: (msg: string) => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  visitCount,
  pollQuestion,
  pollOptions,
  votedOptionId,
  onVote,
  onClearVote,
  onBadgeNotice,
}) => {
  const [selectedPollChoice, setSelectedPollChoice] = useState<string>(
    votedOptionId || pollOptions[0]?.id || ''
  );

  const totalVotes = pollOptions.reduce((sum, opt) => sum + opt.votes, 0);

  const handleVoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPollChoice) {
      onVote(selectedPollChoice);
    }
  };

  return (
    <aside className="flex flex-col gap-3.5">
      {/* 0. Animated OMGkawaiiAngel Bot */}
      <KAngelBot
        onQuickRecommendAnime={() => {
          const el = document.getElementById('classicos');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      {/* 1. Chibi Mascot Lucky Star + RPG Counter */}
      <LuckyKagamiCard visitCount={visitCount} />

      {/* 2. Weekly Poll */}
      <section id="enquete" className="win-box">
        <div className="win-titlebar-blue px-2.5 py-1.5 flex items-center justify-between">
          <h2 className="font-pixel text-[11px] font-bold tracking-wide">
            ★ WEEKLY POLL
          </h2>
          <span className="font-pixel text-[9px] tabular-nums">{totalVotes} VOTES</span>
        </div>

        <div className="p-2.5 bg-gradient-to-b from-[#f0faff] to-[#ffffff]">
          <p className="text-[11px] font-bold text-[#143a66] leading-snug mb-2">
            {pollQuestion}
          </p>

          {votedOptionId ? (
            <div className="flex flex-col gap-2">
              {pollOptions.map((opt) => {
                const pct =
                  totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                const isUserChoice = opt.id === votedOptionId;
                return (
                  <div key={opt.id} className="text-[10px]">
                    <div className="flex items-center justify-between gap-1.5 mb-0.5">
                      <span
                        className={`leading-tight ${
                          isUserChoice
                            ? 'font-bold text-[#c2185b]'
                            : 'text-[#1f3958]'
                        }`}
                      >
                        {opt.label} {isUserChoice ? '★' : ''}
                      </span>
                      <span className="font-bold text-[#0c74b8] tabular-nums shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-[#eaf6ff] border border-[#88c7f2] rounded-full p-[1px] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          background: isUserChoice
                            ? 'linear-gradient(180deg, #ffaad5 0%, #ff4da6 50%, #d92b82 100%)'
                            : 'linear-gradient(180deg, #9ce6ff 0%, #25a7ff 50%, #0e7bd1 100%)',
                        }}
                      />
                    </div>
                  </div>
                );
              })}

              <div className="pt-1.5 flex items-center justify-between border-t border-dotted border-[#88c7f2] mt-1">
                <span className="text-[10px] text-[#4a627d] tabular-nums">
                  {totalVotes} votes
                </span>
                <button
                  type="button"
                  onClick={onClearVote}
                  className="text-[10px] font-bold text-[#0c74b8] underline hover:text-[#ff4da6] cursor-pointer"
                >
                  Change vote
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleVoteSubmit} className="flex flex-col gap-1.5">
              {pollOptions.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-start gap-1.5 text-[10px] text-[#1b3a5c] cursor-pointer bg-white border border-[#bde2fc] rounded px-2 py-1.5 hover:border-[#ff66b2]"
                >
                  <input
                    type="radio"
                    name="otaku-poll"
                    value={opt.id}
                    checked={selectedPollChoice === opt.id}
                    onChange={() => setSelectedPollChoice(opt.id)}
                    className="mt-0.5 accent-[#ff4da6]"
                  />
                  <span className="leading-snug">{opt.label}</span>
                </label>
              ))}
              <button
                type="submit"
                className="win-btn-pink py-1.5 px-3 text-xs font-bold mt-1 cursor-pointer"
              >
                Vote Now!
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 3. 88x31 Badges & Affiliates */}
      <section className="win-box">
        <div className="win-titlebar-lime px-2.5 py-1.5 flex items-center justify-between">
          <h2 className="font-pixel text-[11px] font-bold tracking-wide">
            ★ 88x31 AFFILIATES
          </h2>
          <span className="font-pixel text-[9px]">BUTTONS</span>
        </div>

        <div className="p-2.5 bg-white">
          <p className="text-[10px] text-[#4a627d] mb-2 leading-snug">
            Aero Webring &amp; Sister Shrines:
          </p>
          <div className="flex flex-wrap gap-1.5 justify-center">
            <Badge88x31
              title="Affiliates"
              topText="AFFILIATES"
              bottomText="WEBRING"
              bgLeft="#1196eb"
              bgRight="#d4f1ff"
              onClick={() =>
                onBadgeNotice(
                  'Otaku Webring Affiliates: Lucky☆Blog Shrine, Moe Fansubs Net & Akiba GeoCities!'
                )
              }
            />
            <Badge88x31
              title="Made with Otaku Love"
              topText="MADE WITH"
              bottomText="OTAKU LOVE"
              bgLeft="#ff4da6"
              bgRight="#ffe6f2"
              onClick={() =>
                onBadgeNotice(
                  'Hand-coded with Frutiger Aero gloss & 2008 Lucky Star blog nostalgia ♥'
                )
              }
            />
            <Badge88x31
              title="Best viewed in Firefox 3"
              topText="BEST VIEWED"
              bottomText="FIREFOX 3"
              bgLeft="#336699"
              bgRight="#e3f3ff"
              onClick={() =>
                onBadgeNotice(
                  'Optimized for Mozilla Firefox 3 on Windows Vista Aero at 1024x768!'
                )
              }
            />
            <Badge88x31
              title="Fansub Friendly"
              topText="FANSUB"
              bottomText="FRIENDLY"
              bgLeft="#68a80c"
              bgRight="#ebffbf"
              onClick={() =>
                onBadgeNotice(
                  'Supporting fan-made subtitles and Visual Novel translation patches since 2004!'
                )
              }
            />
            <Badge88x31
              title="RMVB 50MB Club"
              topText="RMVB 50MB"
              bottomText="REALPLAYER"
              bgLeft="#7b2cbf"
              bgRight="#f3e8ff"
              onClick={() =>
                onBadgeNotice(
                  'Proudly watching 24 minutes of Lucky Star compressed into 48MB on dial-up!'
                )
              }
            />
            <Badge88x31
              title="Frutiger Aero Gloss"
              topText="FRUTIGER"
              bottomText="AERO 2008"
              bgLeft="#0ea5e9"
              bgRight="#e0f7ff"
              onClick={() =>
                onBadgeNotice(
                  'Translucent glass, aqua bubbles & glossy gel buttons straight from 2007–2009!'
                )
              }
            />
          </div>
        </div>
      </section>
    </aside>
  );
};
