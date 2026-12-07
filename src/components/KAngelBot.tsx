import React, { useEffect, useRef, useState } from 'react';

type KAngelMood = 'idle' | 'blessed' | 'hyped' | 'wink';

interface ChatMsg {
  id: string;
  sender: 'kangel' | 'user';
  text: string;
}

const INITIAL_KANGEL_MSGS: ChatMsg[] = [
  {
    id: 'k-1',
    sender: 'kangel',
    text: '🙏BLESS🙏 Hey internet angels!! OMGkawaiiAngel has descended straight from the golden era of 2000s moe anime & Visual Novels~ ★ Want a blessing or a classic rec?',
  },
];

function generateKAngelReply(input: string): { text: string; mood: KAngelMood } {
  const q = input.toLowerCase();

  if (q.includes('bless')) {
    return {
      text: '🙏BLESS🙏 May your 48MB RMVB downloads never disconnect at 99% on dial-up, and may RealPlayer run smooth forever! ✨',
      mood: 'blessed',
    };
  }
  if (q.includes('di gi') || q.includes('dejiko') || q.includes('nyu')) {
    return {
      text: 'Nyo~!! Di Gi Charat is pure 1999 moe energy! I adore Dejiko’s bell cat-ear cap and her Eye Beam attack! ★',
      mood: 'hyped',
    };
  }
  if (q.includes('air') || q.includes('kanon') || q.includes('clannad') || q.includes('key')) {
    return {
      text: 'Uguu~ (T_T) Key’s Air, Kanon, and Clannad are mandatory classics! Grab tissues because Tori no Uta & Dango Daikazoku still hit so hard~ 💙',
      mood: 'blessed',
    };
  }
  if (q.includes('onegai') || q.includes('teacher') || q.includes('twins')) {
    return {
      text: 'Onegai☆Teacher and Onegai☆Twins are peak nostalgia!! Mizuho Kazami ruled 1024x768 desktop wallpapers back in 2003! ✨',
      mood: 'wink',
    };
  }
  if (q.includes('school days') || q.includes('nice boat') || q.includes('kotonoha')) {
    return {
      text: 'Whoa!! School Days shocked everyone in 2005 & 2007 >_< Remember the legendary "Nice Boat" forum meme? Better stick to the good endings in the Visual Novel lol!',
      mood: 'hyped',
    };
  }
  if (q.includes('lucky') || q.includes('konata')) {
    return {
      text: 'Motteke! Sailor Fuku! ☆☆ Lucky Star is the soul of this blog! Konata buying manga at midnight is literally all of us in 2008!',
      mood: 'hyped',
    };
  }
  if (q.includes('vn') || q.includes('visual novel') || q.includes('tsukihime') || q.includes('higurashi') || q.includes('fate') || q.includes('steins')) {
    return {
      text: '2000s Visual Novels are peak!! Try Tsukihime, Higurashi, Fate/stay night, Saya no Uta, or Steins;Gate with classic fan-translation patches~ 💻★',
      mood: 'wink',
    };
  }
  if (q.includes('rmvb') || q.includes('mirc') || q.includes('fansub') || q.includes('xdcc')) {
    return {
      text: 'Fitting a whole 24-minute episode into a 48MB RMVB file felt like wizardry! Shout-out to every fansubber seeding on mIRC XDCC & Megaupload~ 🙏',
      mood: 'blessed',
    };
  }
  if (q.includes('hi') || q.includes('hello') || q.includes('hey') || q.includes('yo')) {
    return {
      text: 'Konnichiwa, angel!! So happy to see you online on our Frutiger Aero shrine! Ping me anytime to talk about moe anime~ ♡',
      mood: 'wink',
    };
  }

  const fallbacks: Array<{ text: string; mood: KAngelMood }> = [
    {
      text: '🙏BLESS🙏 Love that!! Put a track on the MIDI Radio, browse the Di Gi Charat & Kanon covers in the archive, and sign the guestbook~ ★',
      mood: 'blessed',
    },
    {
      text: 'Hehe~ did you also spend hours swapping Winamp skins and decorating blogs with pink pixel stars? The 2008 internet was pure magic!! ♡',
      mood: 'wink',
    },
    {
      text: 'KAngel tip: click "Moe Anime" or "Visual Novel" in the Cover Gallery to pick your next retro binge! ✨',
      mood: 'hyped',
    },
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

export const KAngelSprite: React.FC<{ mood: KAngelMood; onPoke: () => void }> = ({
  mood,
  onPoke,
}) => {
  return (
    <button
      type="button"
      onClick={onPoke}
      title="Click OMGkawaiiAngel to interact!"
      className="relative w-28 h-28 mx-auto block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ff4da6] group"
    >
      <div
        className="absolute inset-2 rounded-full pointer-events-none opacity-75 group-hover:opacity-100 transition-opacity"
        style={{
          background:
            'radial-gradient(circle, rgba(255,214,235,0.95) 0%, rgba(168,235,255,0.65) 55%, rgba(255,255,255,0) 75%)',
        }}
      />

      <svg viewBox="0 0 120 120" className="w-full h-full relative z-10 overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="kangelHair" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff6b8" />
            <stop offset="52%" stopColor="#bfeaff" />
            <stop offset="100%" stopColor="#ff9ed2" />
          </linearGradient>
          <linearGradient id="kangelWing" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#c4ecff" />
          </linearGradient>
        </defs>

        <g className="kangel-sparkles">
          <polygon points="15,24 17,28 21,30 17,32 15,36 13,32 9,30 13,28" fill="#ffe066" />
          <polygon points="104,22 106,25 109,27 106,29 104,32 102,29 99,27 102,25" fill="#ff77b7" />
          <circle cx="98" cy="84" r="2.5" fill="#6ee7ff" />
        </g>

        <g className="kangel-float">
          <g className="kangel-halo">
            <ellipse cx="60" cy="14" rx="18" ry="4.8" fill="none" stroke="#ffe066" strokeWidth="3.2" />
            <ellipse
              cx="60"
              cy="14"
              rx="18"
              ry="4.8"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            />
          </g>

          <path
            className="kangel-wing-left"
            d="M44 64 C24 44, 8 44, 10 58 C16 62, 24 64, 18 72 C28 74, 38 72, 46 74 Z"
            fill="url(#kangelWing)"
            stroke="#7ec8ff"
            strokeWidth="1.5"
          />
          <path
            className="kangel-wing-right"
            d="M76 64 C96 44, 112 44, 110 58 C104 62, 96 64, 102 72 C92 74, 82 72, 74 74 Z"
            fill="url(#kangelWing)"
            stroke="#7ec8ff"
            strokeWidth="1.5"
          />

          <path
            className="kangel-twintail-left"
            d="M36 42 C22 48, 16 74, 24 96 C30 98, 36 90, 38 74 C40 62, 40 50, 36 42 Z"
            fill="url(#kangelHair)"
            stroke="#b57aa8"
            strokeWidth="1.4"
          />
          <path
            className="kangel-twintail-right"
            d="M84 42 C98 48, 104 74, 96 96 C90 98, 84 90, 82 74 C80 62, 80 50, 84 42 Z"
            fill="url(#kangelHair)"
            stroke="#b57aa8"
            strokeWidth="1.4"
          />

          <path d="M44 74 L76 74 L82 104 L38 104 Z" fill="#ffffff" stroke="#599ad1" strokeWidth="1.5" />
          <polygon points="44,74 60,86 76,74 70,72 60,80 50,72" fill="#88d4ff" stroke="#3c8cd1" strokeWidth="1" />
          <polygon points="60,82 52,79 54,87" fill="#ff5cab" />
          <polygon points="60,82 68,79 66,87" fill="#ff5cab" />
          <circle cx="60" cy="83" r="2.8" fill="#ffe066" />

          <path d="M44 77 L33 89" stroke="#ffe6dc" strokeWidth="6" strokeLinecap="round" />
          <g className="kangel-wave">
            <path d="M76 77 L91 63" stroke="#ffe6dc" strokeWidth="6" strokeLinecap="round" />
            <circle cx="92" cy="62" r="3.5" fill="#ffe6dc" />
          </g>

          <circle cx="60" cy="50" r="22" fill="#fff0e8" stroke="#d9a69f" strokeWidth="1.2" />
          <path
            d="M38 48 C39 27, 81 27, 82 48 C77 38, 70 39, 64 46 C60 39, 55 39, 50 46 C45 39, 41 41, 38 48 Z"
            fill="url(#kangelHair)"
            stroke="#b57aa8"
            strokeWidth="1.2"
          />

          <polygon points="34,42 27,36 30,46" fill="#ff6eb4" />
          <polygon points="34,42 40,36 37,46" fill="#6ee7ff" />
          <polygon points="86,42 93,36 90,46" fill="#ff6eb4" />
          <polygon points="86,42 80,36 83,46" fill="#6ee7ff" />

          <g className="kangel-eyes">
            {mood === 'blessed' ? (
              <g fill="none" stroke="#4a2545" strokeWidth="2.4" strokeLinecap="round">
                <path d="M46 53 Q50 47 54 53" />
                <path d="M66 53 Q70 47 74 53" />
              </g>
            ) : mood === 'wink' ? (
              <g>
                <ellipse cx="50" cy="52" rx="4.2" ry="5.4" fill="#3a2a5e" />
                <circle cx="49" cy="50" r="1.7" fill="#ffffff" />
                <circle cx="51" cy="54" r="1" fill="#ff9ed2" />
                <path d="M65 53 Q70 48 75 53" fill="none" stroke="#4a2545" strokeWidth="2.4" strokeLinecap="round" />
              </g>
            ) : (
              <g>
                <ellipse cx="50" cy="52" rx="4.3" ry="5.6" fill="#3a2a5e" />
                <ellipse cx="70" cy="52" rx="4.3" ry="5.6" fill="#3a2a5e" />
                <circle cx="48.8" cy="50" r="1.8" fill="#ffffff" />
                <circle cx="68.8" cy="50" r="1.8" fill="#ffffff" />
                {mood === 'hyped' ? (
                  <>
                    <polygon points="50,53 51,55 53,55 51.5,56.5 52,58 50,57 48,58 48.5,56.5 47,55 49,55" fill="#ffe066" />
                    <polygon points="70,53 71,55 73,55 71.5,56.5 72,58 70,57 68,58 68.5,56.5 67,55 69,55" fill="#ffe066" />
                  </>
                ) : (
                  <>
                    <circle cx="51.2" cy="54.5" r="1.1" fill="#ff9ed2" />
                    <circle cx="71.2" cy="54.5" r="1.1" fill="#6ee7ff" />
                  </>
                )}
              </g>
            )}
          </g>

          <ellipse cx="43" cy="57" rx="3.8" ry="1.8" fill="#ff8ec4" opacity="0.7" />
          <ellipse cx="77" cy="57" rx="3.8" ry="1.8" fill="#ff8ec4" opacity="0.7" />
          {mood === 'hyped' || mood === 'blessed' ? (
            <path d="M56 59 Q60 64 64 59 Z" fill="#ff6b9d" stroke="#8a244b" strokeWidth="1" />
          ) : (
            <path d="M56 59 Q58 61.5 60 59.5 Q62 61.5 64 59" fill="none" stroke="#8a244b" strokeWidth="1.5" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </button>
  );
};

export const KAngelBot: React.FC<{ onQuickRecommendAnime?: () => void }> = ({
  onQuickRecommendAnime,
}) => {
  const [mood, setMood] = useState<KAngelMood>('idle');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>(() => {
    try {
      const raw = localStorage.getItem('kangel_bot_chat_en_v1');
      return raw ? (JSON.parse(raw) as ChatMsg[]) : INITIAL_KANGEL_MSGS;
    } catch {
      return INITIAL_KANGEL_MSGS;
    }
  });
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('kangel_bot_chat_en_v1', JSON.stringify(messages.slice(-16)));
    } catch {
      // Ignore storage error
    }
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = generateKAngelReply(clean);
    setMood(reply.mood);
    setMessages((prev) => [
      ...prev.slice(-12),
      { id: `u-${Date.now()}`, sender: 'user', text: clean },
      { id: `k-${Date.now() + 1}`, sender: 'kangel', text: reply.text },
    ]);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handlePoke = () => {
    const moods: KAngelMood[] = ['blessed', 'hyped', 'wink', 'idle'];
    const nextMood = moods[(moods.indexOf(mood) + 1) % moods.length];
    setMood(nextMood);
    setMessages((prev) => [
      ...prev.slice(-12),
      {
        id: `poke-${Date.now()}`,
        sender: 'kangel',
        text: 'Kyaa~! ☆ Thanks for the headpat, angel! 🙏BLESS🙏',
      },
    ]);
  };

  return (
    <section id="kangel-bot" className="win-box">
      <div className="win-titlebar-pink px-2.5 py-1.5 flex items-center justify-between">
        <h2 className="font-pixel text-[10px] font-bold tracking-wide truncate">
          ★ OMGkawaiiAngel BOT
        </h2>
        <span className="font-pixel text-[8px] bg-white/25 px-1.5 py-0.5 rounded">
          LIVE
        </span>
      </div>

      <div className="p-2.5 bg-gradient-to-b from-[#fff5fb] via-[#f0faff] to-[#ffffff] flex flex-col gap-2">
        <div className="relative rounded-lg border border-[#ff9ece] bg-gradient-to-b from-[#e6f6ff] via-[#fff2f9] to-[#ffffff] py-1.5 px-2 text-center shadow-inner overflow-hidden">
          <KAngelSprite mood={mood} onPoke={handlePoke} />
          <div className="text-[10px] font-bold text-[#c2185b] -mt-1">
            OMGkawaiiAngel (click her!)
          </div>
        </div>

        <div
          ref={scrollRef}
          className="h-32 overflow-y-auto bg-white border border-[#9fd4fa] rounded-md p-2 flex flex-col gap-1.5 text-[11px]"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded px-2 py-1 leading-snug ${
                msg.sender === 'kangel'
                  ? 'bg-[#fff2f9] border border-[#ffb8dc] text-[#5e1b3d]'
                  : 'bg-[#e6f5ff] border border-[#88c7f2] text-[#0c355c] self-end text-right'
              }`}
            >
              <span className="font-bold text-[9px] block opacity-80">
                {msg.sender === 'kangel' ? '★ KAngel' : 'You'}
              </span>
              {msg.text}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => sendMessage('Bless me KAngel 🙏BLESS🙏')}
            className="win-btn-pink px-2 py-1 text-[10px] font-bold cursor-pointer flex-1"
          >
            🙏 BLESS
          </button>
          <button
            type="button"
            onClick={() => {
              sendMessage('Recommend a moe anime like Di Gi Charat, Air, or Kanon!');
              if (onQuickRecommendAnime) onQuickRecommendAnime();
            }}
            className="win-btn px-2 py-1 text-[10px] font-bold cursor-pointer flex-1"
          >
            Rec Moe
          </button>
          <button
            type="button"
            onClick={() => sendMessage('Tell me about 2000s Visual Novels & School Days!')}
            className="win-btn px-2 py-1 text-[10px] font-bold cursor-pointer flex-1"
          >
            2000s VNs
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="flex gap-1">
          <input
            type="text"
            maxLength={140}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Chat with KAngel..."
            className="flex-1 min-w-0 rounded border border-[#72b5e8] bg-white px-2 py-1 text-[11px] focus:outline-none focus:border-[#ff4da6]"
          />
          <button
            type="submit"
            className="win-btn-lime px-2.5 py-1 text-[10px] font-bold cursor-pointer shrink-0"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};
