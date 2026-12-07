import React, { useState } from 'react';
import {
  FAVORITE_ANIME_CHOICES,
  ForumPost,
  MemberCardData,
  MOOD_STATUSES,
  RETRO_AVATARS,
} from '../data/otakuData';
import { ChibiAvatar } from './RetroArt';

interface ForumGuestbookProps {
  posts: ForumPost[];
  member: MemberCardData | null;
  searchQuery?: string;
  onAddPost: (newPost: Omit<ForumPost, 'id' | 'createdAt' | 'replies'>) => void;
  onAddReply: (postId: string, text: string, author: string, avatarId: string) => void;
}

export const ForumGuestbook: React.FC<ForumGuestbookProps> = ({
  posts,
  member,
  searchQuery = '',
  onAddPost,
  onAddReply,
}) => {
  const [author, setAuthor] = useState(member?.nick || '');
  const [title, setTitle] = useState('');
  const [mood, setMood] = useState(MOOD_STATUSES[0]);
  const [favoriteAnime, setFavoriteAnime] = useState(
    member?.favoriteAnime || FAVORITE_ANIME_CHOICES[0]
  );
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const [filterMood, setFilterMood] = useState<string>('ALL');
  const [replyOpenId, setReplyOpenId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const effectiveAuthor = member ? member.nick : author;
  const effectiveAvatar = member ? member.avatarId : RETRO_AVATARS[0].id;
  const effectiveAnime = member ? member.favoriteAnime : favoriteAnime;

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAuthor = effectiveAuthor.trim();
    const finalTitle = title.trim();
    const finalMsg = message.trim();

    if (!finalAuthor || !finalTitle || !finalMsg) {
      setFormError('Please fill in your nickname, topic subject, and message!');
      return;
    }

    setFormError('');
    onAddPost({
      author: finalAuthor,
      avatarId: effectiveAvatar,
      favoriteAnime: effectiveAnime,
      mood,
      title: finalTitle,
      message: finalMsg,
    });

    setTitle('');
    setMessage('');
  };

  const handleReplySubmit = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    const clean = replyText.trim();
    if (!clean) return;
    const replyNick = (member?.nick || author || 'Otaku_Guest').trim();
    onAddReply(postId, clean, replyNick, effectiveAvatar);
    setReplyText('');
    setReplyOpenId(null);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = posts.filter((p) => {
    const moodOk = filterMood === 'ALL' || p.mood === filterMood;
    if (!moodOk) return false;
    if (!normalizedQuery) return true;
    return (
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.message.toLowerCase().includes(normalizedQuery) ||
      p.author.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section id="forum" className="win-box">
      <div className="win-titlebar-pink px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-pixel text-xs font-bold tracking-wide flex items-center gap-1.5">
          <span>☆☆</span> GUESTBOOK &amp; PHPBB FORUM
        </h2>
        <span className="font-pixel text-[10px] tabular-nums">
          {posts.length} POSTS
        </span>
      </div>

      <div className="p-3 sm:p-4 bg-white flex flex-col gap-4">
        {/* New Post Composer */}
        <form
          onSubmit={handleSubmitPost}
          className="border border-dashed border-[#ff77b7] rounded-lg bg-gradient-to-b from-[#fff5fa] to-[#f4fbff] p-3 flex flex-col gap-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dotted border-[#ff9ece] pb-1.5">
            <span className="text-xs font-bold text-[#c2185b]">
              ★ Write a new post / sign the guestbook
            </span>
            {member ? (
              <span className="text-[11px] text-[#0c74b8] font-bold">
                Logged in as: {member.nick} (#{member.memberNumber})
              </span>
            ) : (
              <span className="text-[11px] text-[#4a627d]">
                Tip: create your ID card on the left to use your chibi avatar!
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {!member && (
              <div>
                <label
                  htmlFor="post-author"
                  className="block text-[11px] font-bold text-[#1b3a5c] mb-1"
                >
                  Your Nickname:
                </label>
                <input
                  id="post-author"
                  type="text"
                  maxLength={24}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Ex: Konata_Chan_08"
                  className="w-full rounded border border-[#72b5e8] bg-white px-2 py-1.5 text-xs focus:outline-none focus:border-[#ff4da6]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="post-mood"
                className="block text-[11px] font-bold text-[#1b3a5c] mb-1"
              >
                Current Mood / Status:
              </label>
              <select
                id="post-mood"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full rounded border border-[#72b5e8] bg-white px-2 py-1.5 text-xs focus:outline-none focus:border-[#ff4da6]"
              >
                {MOOD_STATUSES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {!member && (
              <div>
                <label
                  htmlFor="post-fav"
                  className="block text-[11px] font-bold text-[#1b3a5c] mb-1"
                >
                  Favorite Anime:
                </label>
                <select
                  id="post-fav"
                  value={favoriteAnime}
                  onChange={(e) => setFavoriteAnime(e.target.value)}
                  className="w-full rounded border border-[#72b5e8] bg-white px-2 py-1.5 text-xs focus:outline-none focus:border-[#ff4da6]"
                >
                  {FAVORITE_ANIME_CHOICES.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className={member ? 'sm:col-span-1' : 'sm:col-span-2'}>
              <label
                htmlFor="post-title"
                className="block text-[11px] font-bold text-[#1b3a5c] mb-1"
              >
                Topic Subject:
              </label>
              <input
                id="post-title"
                type="text"
                maxLength={70}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Anyone have the Lucky Star opening MP3?"
                className="w-full rounded border border-[#72b5e8] bg-white px-2 py-1.5 text-xs focus:outline-none focus:border-[#ff4da6]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="post-message"
              className="block text-[11px] font-bold text-[#1b3a5c] mb-1"
            >
              Message:
            </label>
            <textarea
              id="post-message"
              rows={3}
              maxLength={500}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your guestbook message, fansub tips, con memories, or manga requests..."
              className="w-full rounded border border-[#72b5e8] bg-white px-2.5 py-1.5 text-xs leading-relaxed focus:outline-none focus:border-[#ff4da6]"
            />
          </div>

          {formError && (
            <div className="text-[11px] font-bold text-[#c2185b] bg-[#ffe6f0] border border-[#ff80b3] rounded px-2.5 py-1">
              {formError}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] text-[#4a627d]">
              Automatically saved in your browser (localStorage).
            </span>
            <button
              type="submit"
              className="win-btn-pink px-4 py-1.5 text-xs font-bold cursor-pointer"
            >
              Sign Guestbook / Post
            </button>
          </div>
        </form>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#eff9ff] border border-[#9fd4fa] rounded-lg px-2.5 py-2 text-xs">
          <span className="font-bold text-[#143a66] text-[11px]">
            Filter by mood:
          </span>
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setFilterMood('ALL')}
              className={`px-2 py-0.5 text-[10px] font-bold rounded border cursor-pointer ${
                filterMood === 'ALL'
                  ? 'bg-[#ff4da6] text-white border-[#c2185b]'
                  : 'bg-white text-[#1b3a5c] border-[#88c7f2] hover:border-[#ff4da6]'
              }`}
            >
              All ({posts.length})
            </button>
            {MOOD_STATUSES.slice(0, 4).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setFilterMood(m)}
                className={`px-2 py-0.5 text-[10px] rounded border cursor-pointer ${
                  filterMood === m
                    ? 'bg-[#1196eb] text-white border-[#0c74b8] font-bold'
                    : 'bg-white text-[#1b3a5c] border-[#88c7f2] hover:border-[#1196eb]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Lucky Star Blog Entry Styled Thread Cards */}
        <div className="flex flex-col gap-3.5">
          {filteredPosts.length === 0 ? (
            <div className="border border-dashed border-[#88c7f2] rounded-lg p-4 text-center text-xs text-[#4a627d]">
              No posts found matching this filter yet. Be the first to post!
            </div>
          ) : (
            filteredPosts.map((post) => (
              <article
                key={post.id}
                className="rounded-lg border border-[#ff9ece] bg-white shadow-[0_3px_10px_rgba(255,119,183,0.1)] overflow-hidden"
              >
                <div className="bg-[#f1ffbe] px-3 py-1 border-b border-[#d5f576] flex flex-wrap items-center justify-between gap-2 text-[10px]">
                  <span className="font-bold text-[#4a8009]">
                    Posted on {post.createdAt}
                  </span>
                  <span className="text-[#0c74b8] font-bold">
                    Mood: {post.mood}
                  </span>
                </div>

                <div className="bg-gradient-to-r from-[#ff9fd0] via-[#ffbce0] to-[#ffe6f3] px-3 py-2 border-b border-[#ff8ec4] flex items-center gap-2">
                  <span className="text-[#fff699] drop-shadow-[0_1px_1px_rgba(180,30,100,0.6)] text-base leading-none">
                    ☆☆
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-[#611c3d] leading-snug">
                    {post.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr]">
                  <div className="bg-[#f5fbff] border-b sm:border-b-0 sm:border-r border-[#d6ecfc] p-2.5 flex sm:flex-col items-center sm:items-start gap-2.5">
                    <ChibiAvatar avatarId={post.avatarId} size={46} />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#c2185b] break-words">
                        {post.author}
                      </div>
                      <div className="text-[10px] text-[#3b5b80] mt-0.5 leading-snug">
                        Likes: <strong>{post.favoriteAnime}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 flex flex-col justify-between gap-2.5">
                    <p className="text-xs text-[#1d2b3a] leading-relaxed whitespace-pre-line">
                      {post.message}
                    </p>

                    {post.replies.length > 0 && (
                      <div className="mt-1 flex flex-col gap-1.5 bg-[#fff5f9] border border-dashed border-[#ff85b8] rounded-md p-2.5">
                        {post.replies.map((rep) => (
                          <div
                            key={rep.id}
                            className="text-[11px] border-b last:border-b-0 border-dotted border-[#ffb8d9] pb-1.5 last:pb-0"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] mb-0.5">
                              <span className="font-bold text-[#c2185b]">
                                ★ Re: {rep.author}
                              </span>
                              <span className="text-[#78556a] tabular-nums">
                                {rep.createdAt}
                              </span>
                            </div>
                            <p className="text-[#2b2029] leading-snug">{rep.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-1 flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-[#55708f] tabular-nums">
                          {post.replies.length}{' '}
                          {post.replies.length === 1 ? 'reply' : 'replies'}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setReplyOpenId(replyOpenId === post.id ? null : post.id)
                          }
                          className="win-btn px-2.5 py-1 text-[10px] font-bold cursor-pointer"
                        >
                          {replyOpenId === post.id ? 'Close' : 'Reply to Topic'}
                        </button>
                      </div>

                      {replyOpenId === post.id && (
                        <form
                          onSubmit={(e) => handleReplySubmit(e, post.id)}
                          className="flex flex-col sm:flex-row gap-2 bg-[#eff9ff] border border-[#9fd4fa] rounded p-2"
                        >
                          <input
                            type="text"
                            maxLength={280}
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder={`Reply as ${
                              member?.nick || author || 'Otaku_Guest'
                            }...`}
                            className="flex-1 rounded border border-[#72b5e8] bg-white px-2 py-1 text-xs focus:outline-none focus:border-[#ff4da6]"
                          />
                          <button
                            type="submit"
                            className="win-btn-pink px-3 py-1 text-xs font-bold cursor-pointer shrink-0"
                          >
                            Send
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
