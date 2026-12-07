import {
  ANIME_2000S_LIST,
  FAVORITE_ANIME_CHOICES,
  INITIAL_FORUM_POSTS,
  INITIAL_POLL,
  MARQUEE_NEWS,
  MOOD_STATUSES,
  RADIO_TRACKS,
} from '../data/otakuData';

/**
 * Generates a complete, self-contained single HTML file (HTML + CSS + JS)
 * in English with Frutiger Aero + Lucky Star 2008 styling, moe & VN cover gallery,
 * and the animated OMGkawaiiAngel Bot.
 */
export function buildStandaloneSingleFileHtml(): string {
  const embeddedData = JSON.stringify({
    animes: ANIME_2000S_LIST,
    favChoices: FAVORITE_ANIME_CHOICES,
    seedPosts: INITIAL_FORUM_POSTS,
    seedPoll: INITIAL_POLL,
    moods: MOOD_STATUSES,
    marquee: MARQUEE_NEWS,
    tracks: RADIO_TRACKS,
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>らき☆おたく · Sakura &amp; Pixels 2008 (Frutiger Aero)</title>
  <style>
    :root {
      --aero-sky: #25a7ff;
      --aero-lime: #b8f542;
      --aero-pink: #ff77b7;
      --text: #1c2838;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 16px 10px 32px;
      font-family: Verdana, Tahoma, Geneva, sans-serif;
      font-size: 12px;
      color: var(--text);
      background:
        radial-gradient(circle at 12% 18%, rgba(110,231,255,0.72) 0%, transparent 28%),
        radial-gradient(circle at 88% 14%, rgba(184,245,66,0.48) 0%, transparent 26%),
        linear-gradient(180deg, #b8ebff 0%, #e4f8ff 45%, #f5ffd9 100%);
      background-attachment: fixed;
    }
    .aero-window {
      max-width: 1180px;
      margin: 0 auto;
      background: linear-gradient(180deg, rgba(222,244,255,0.92), rgba(232,248,255,0.94));
      border: 1px solid #3c7fb1;
      border-radius: 10px;
      box-shadow: 0 14px 36px rgba(13,62,112,0.28), inset 0 1px 0 rgba(255,255,255,0.95);
      overflow: hidden;
    }
    .aero-titlebar {
      background: linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(199,232,255,0.74) 48%, rgba(155,211,248,0.8) 51%, rgba(205,238,255,0.9) 100%);
      border-bottom: 1px solid #7fb4db;
      padding: 6px 12px;
      font-weight: bold;
      color: #0c2c4d;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .blog-stripes {
      background-color: #ffffdc;
      background-image: repeating-linear-gradient(90deg, rgba(255,255,255,0.55) 0px, rgba(255,255,255,0.55) 8px, transparent 8px, transparent 16px);
      padding: 14px;
    }
    .portal-shell {
      background: #ffffff;
      border: 3px solid #ff77b7;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 24px rgba(219,70,145,0.22);
    }
    .banner {
      background-color: #ffa6cd;
      background-image:
        linear-gradient(180deg, rgba(255,255,255,0.45) 0%, transparent 55%),
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Cpolygon points='14,3 16.9,9.8 24,10.5 18.6,15.3 20.2,22.4 14,18.7 7.8,22.4 9.4,15.3 4,10.5 11.1,9.8' fill='rgba(255,255,255,0.48)'/%3E%3C/svg%3E");
      color: #611c3d;
      padding: 18px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .banner h1 { margin: 0; font-family: "Courier New", monospace; font-size: 24px; text-shadow: 0 2px 0 rgba(255,255,255,0.9); }
    .lime-wave {
      height: 16px;
      background: linear-gradient(180deg, #dcff7a 0%, #b4f23d 52%, #9ae01e 100%);
      border-top: 1px solid #fff;
      border-bottom: 2px solid #ff6eb4;
    }
    .marquee-bar {
      background: linear-gradient(90deg, #0e3461, #115a9e, #0e3461);
      color: #e7ff99;
      padding: 5px 8px;
      font-family: "Courier New", monospace;
      font-size: 12px;
    }
    .nav-bar {
      background: linear-gradient(180deg, #ffffff 0%, #d6eeff 100%);
      border-bottom: 1px solid #9fd4fa;
      padding: 8px 14px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      justify-content: space-between;
    }
    .nav-links { display: flex; flex-wrap: wrap; gap: 6px; }
    .nav-links a {
      background: linear-gradient(180deg, #fff 0%, #e2f3ff 48%, #c2e4ff 52%, #e8f6ff 100%);
      border: 1px solid #599ad1;
      border-radius: 6px;
      color: #0e345c;
      font-weight: bold;
      font-size: 11px;
      text-decoration: none;
      padding: 4px 10px;
    }
    .layout-grid {
      display: grid;
      grid-template-columns: 235px 1fr 245px;
      gap: 14px;
      padding: 14px;
      background: linear-gradient(180deg, #f6ffdf 0%, #f2fbff 55%, #ffffff 100%);
    }
    @media (max-width: 900px) { .layout-grid { grid-template-columns: 1fr; } }
    .win-box {
      background: rgba(255,255,255,0.95);
      border: 1px solid #88c7f2;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 5px 14px rgba(34,118,184,0.14);
      margin-bottom: 14px;
    }
    .title-blue {
      background: linear-gradient(180deg, #8be4ff 0%, #3cb8ff 49%, #1196eb 52%, #52cbff 100%);
      color: #fff; font-family: "Courier New", monospace; font-weight: bold; font-size: 11px; padding: 6px 10px;
      display: flex; justify-content: space-between;
    }
    .title-pink {
      background: linear-gradient(180deg, #ffd1e8 0%, #ff7ec0 49%, #f24ca0 52%, #ff99ce 100%);
      color: #fff; font-family: "Courier New", monospace; font-weight: bold; font-size: 11px; padding: 6px 10px;
      display: flex; justify-content: space-between;
    }
    .title-lime {
      background: linear-gradient(180deg, #eaffab 0%, #c4f754 49%, #9ce22b 52%, #cbff6b 100%);
      color: #274f07; font-family: "Courier New", monospace; font-weight: bold; font-size: 11px; padding: 6px 10px;
      display: flex; justify-content: space-between; align-items: center;
    }
    .box-body { padding: 10px; }
    .btn {
      background: linear-gradient(180deg, #fff 0%, #e2f3ff 48%, #c2e4ff 52%, #e8f6ff 100%);
      border: 1px solid #599ad1; border-radius: 6px; color: #0e345c; padding: 5px 10px; font-size: 11px; font-weight: bold; cursor: pointer;
    }
    .btn-pink {
      background: linear-gradient(180deg, #ffc9e5 0%, #ff6cb6 49%, #ec3893 52%, #ff8ac7 100%);
      border: 1px solid #bf1d6f; border-radius: 6px; color: #fff; padding: 6px 12px; font-size: 11px; font-weight: bold; cursor: pointer;
    }
    input[type="text"], select, textarea {
      width: 100%; border: 1px solid #72b5e8; border-radius: 5px; padding: 5px 7px; font-family: Verdana, sans-serif; font-size: 11px; margin-top: 3px; margin-bottom: 8px;
    }
    .lcd {
      background: linear-gradient(180deg, #0b2038, #123154); color: #8effc1; font-family: "Courier New", monospace;
      padding: 8px; border: 1px solid #6cc4ff; border-radius: 6px; margin-bottom: 8px;
    }
    .poll-bar-bg { width: 100%; height: 11px; background: #eaf6ff; border: 1px solid #88c7f2; border-radius: 99px; overflow: hidden; margin: 3px 0 7px; }
    .poll-bar-fill { height: 100%; border-radius: 99px; background: linear-gradient(180deg, #ffaad5 0%, #ff4da6 50%, #d92b82 100%); }
    .post-card { border: 1px solid #ff9ece; border-radius: 8px; overflow: hidden; background: #ffffff; margin-bottom: 12px; }
    .post-head { background: linear-gradient(90deg, #ff9fd0, #ffbce0, #ffe6f3); padding: 7px 10px; font-weight: bold; color: #611c3d; display: flex; justify-content: space-between; border-bottom: 1px solid #ff8ec4; }
    .post-body { padding: 10px; line-height: 1.5; }
    .reply-item { background: #fff5f9; border: 1px dashed #ff85b8; border-radius: 6px; padding: 6px 8px; margin-top: 6px; font-size: 11px; }
    .covers-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 8px; margin-top: 10px; max-height: 260px; overflow-y: auto; padding: 6px; background: #f4fbff; border: 1px solid #b3dfff; border-radius: 8px; }
    .cover-mini { border-radius: 6px; border: 1px solid #68b6ef; padding: 5px; color: #fff; aspect-ratio: 3/4; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; font-size: 9px; font-weight: bold; }
    .footer { background: linear-gradient(90deg, #ffd6eb, #e4f5ff, #e9ffc2); border-top: 2px solid #ff8ec4; padding: 10px; text-align: center; font-size: 11px; }
    .counter-digits { display: inline-block; background: #0d0d14; color: #7dffb3; font-family: "Courier New", monospace; font-size: 14px; letter-spacing: 2px; padding: 4px 8px; border: 2px solid #d4dce6; border-radius: 5px; }

    @keyframes kFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
    @keyframes kWingL { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-10deg); } }
    @keyframes kWingR { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(10deg); } }
    @keyframes kWave { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-14deg); } }
    @keyframes kBlink { 0%,44%,48%,94%,100% { transform: scaleY(1); } 46%,96% { transform: scaleY(0.12); } }
    .k-float { animation: kFloat 2.4s ease-in-out infinite; }
    .k-wl { animation: kWingL 1.1s ease-in-out infinite; transform-origin: 44px 64px; }
    .k-wr { animation: kWingR 1.1s ease-in-out infinite; transform-origin: 76px 64px; }
    .k-wave { animation: kWave 1.4s ease-in-out infinite; transform-origin: 76px 77px; }
    .k-eyes { animation: kBlink 4.6s ease-in-out infinite; transform-origin: 60px 52px; }
  </style>
</head>
<body>
  <div class="aero-window">
    <div class="aero-titlebar">
      <span>★ らき☆おたく · Sakura &amp; Pixels 2008 — Mozilla Firefox (Aero Edition)</span>
      <span>[ _ ] [ □ ] [ × ]</span>
    </div>

    <div class="blog-stripes">
      <div class="portal-shell">
        <header class="banner">
          <div>
            <h1>らき☆おたく · Sakura &amp; Pixels</h1>
            <p style="margin:4px 0 0;font-size:11px;background:rgba(255,255,255,0.75);padding:4px 8px;border-radius:6px;">
              Frutiger Aero Blog, 2000s Moe Anime &amp; Visual Novels · OMGkawaiiAngel Bot &gt;_&lt;
            </p>
          </div>
          <div style="background:linear-gradient(180deg,#ff9fd0,#ff55aa);color:#fff;padding:7px 14px;border:2px solid #fff;border-radius:99px;font-weight:bold;">
            ★ らき★すた · Aero Theme
          </div>
        </header>
        <div class="lime-wave"></div>

        <div class="marquee-bar">
          <marquee behavior="scroll" direction="left" scrollamount="5" id="marquee-el"></marquee>
        </div>

        <nav class="nav-bar">
          <div class="nav-links">
            <a href="#carteirinha">ID Card</a>
            <a href="#radio">MIDI Radio</a>
            <a href="#classicos">Classics &amp; Covers</a>
            <a href="#forum">Guestbook / Forum</a>
            <a href="#kangel">KAngel Bot</a>
          </div>
          <span style="font-size:10px;color:#c2185b;font-weight:bold;">100% Standalone Single HTML</span>
        </nav>

        <div class="layout-grid">
          <aside>
            <section id="carteirinha" class="win-box">
              <div class="title-pink"><span>★ PROFILE</span><span>ID</span></div>
              <div class="box-body" id="card-container"></div>
            </section>

            <section id="radio" class="win-box">
              <div class="title-blue"><span>♪ AERO MIDI RADIO</span><span>WMP 11</span></div>
              <div class="box-body">
                <div class="lcd">
                  <div id="track-title" style="font-weight:bold;">00. Lucky_Star_Motteke.mid</div>
                  <div id="track-status" style="font-size:10px;color:#79d7ff;">READY</div>
                </div>
                <div style="display:flex;gap:4px;margin-bottom:8px;">
                  <button class="btn" onclick="prevTrack()">|&lt;&lt;</button>
                  <button class="btn-pink" style="flex:1;" id="play-btn" onclick="togglePlay()">Play</button>
                  <button class="btn" onclick="nextTrack()">&gt;&gt;|</button>
                </div>
                <div id="track-list" style="background:#fff;border:1px solid #9fd4fa;border-radius:6px;overflow:hidden;"></div>
              </div>
            </section>
          </aside>

          <main>
            <section id="classicos" class="win-box">
              <div class="title-lime">
                <span>☆☆ MOE &amp; VN RECOMMENDER (1998–2009)</span>
                <button class="btn-pink" onclick="pickRandomAnime()">Recommend a classic!</button>
              </div>
              <div class="box-body">
                <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
                  <button class="btn" onclick="setFilter('All')">All</button>
                  <button class="btn" onclick="setFilter('Moe')">Moe Anime</button>
                  <button class="btn" onclick="setFilter('Visual Novel')">Visual Novels</button>
                </div>
                <div id="anime-box"></div>
                <div class="covers-grid" id="covers-grid"></div>
              </div>
            </section>

            <section id="forum" class="win-box">
              <div class="title-pink"><span>☆☆ GUESTBOOK &amp; PHPBB FORUM</span></div>
              <div class="box-body">
                <form onsubmit="submitPost(event)" style="background:#fff5fa;border:1px dashed #ff77b7;border-radius:8px;padding:10px;margin-bottom:12px;">
                  <strong>★ Sign Guestbook / New Topic</strong>
                  <label>Nickname:<input type="text" id="p-nick" placeholder="Ex: Konata_08" required /></label>
                  <label>Mood / Status:<select id="p-mood"></select></label>
                  <label>Subject:<input type="text" id="p-title" placeholder="Ex: Anyone going to the summer anime con?" required /></label>
                  <label>Message:<textarea id="p-msg" rows="3" required></textarea></label>
                  <button type="submit" class="btn-pink">Post Message</button>
                </form>
                <div id="posts-list"></div>
              </div>
            </section>
          </main>

          <aside>
            <section id="kangel" class="win-box">
              <div class="title-pink"><span>★ OMGkawaiiAngel BOT</span><span>LIVE</span></div>
              <div class="box-body">
                <div style="background:linear-gradient(180deg,#e6f6ff,#fff2f9);border:1px solid #ff9ece;border-radius:8px;padding:6px;text-align:center;margin-bottom:8px;">
                  <svg viewBox="0 0 120 120" width="96" height="96" style="cursor:pointer;" onclick="pokeKAngel()">
                    <defs>
                      <linearGradient id="kh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff6b8"/><stop offset="52%" stop-color="#bfeaff"/><stop offset="100%" stop-color="#ff9ed2"/></linearGradient>
                    </defs>
                    <g class="k-float">
                      <ellipse cx="60" cy="14" rx="18" ry="4.5" fill="none" stroke="#ffe066" stroke-width="3"/>
                      <path class="k-wl" d="M44 64 C24 44, 8 44, 10 58 C16 62, 24 64, 18 72 C28 74, 38 72, 46 74 Z" fill="#fff" stroke="#7ec8ff" stroke-width="1.5"/>
                      <path class="k-wr" d="M76 64 C96 44, 112 44, 110 58 C104 62, 96 64, 102 72 C92 74, 82 72, 74 74 Z" fill="#fff" stroke="#7ec8ff" stroke-width="1.5"/>
                      <path d="M36 42 C22 48, 16 74, 24 96 C30 98, 36 90, 38 74 Z" fill="url(#kh)" stroke="#b57aa8"/>
                      <path d="M84 42 C98 48, 104 74, 96 96 C90 98, 84 90, 82 74 Z" fill="url(#kh)" stroke="#b57aa8"/>
                      <path d="M44 74 L76 74 L82 104 L38 104 Z" fill="#fff" stroke="#599ad1"/>
                      <polygon points="44,74 60,86 76,74" fill="#88d4ff"/>
                      <g class="k-wave"><path d="M76 77 L91 63" stroke="#ffe6dc" stroke-width="6" stroke-linecap="round"/></g>
                      <circle cx="60" cy="50" r="22" fill="#fff0e8"/>
                      <path d="M38 48 C39 27, 81 27, 82 48 C77 38, 70 39, 64 46 C60 39, 55 39, 50 46 Z" fill="url(#kh)" stroke="#b57aa8"/>
                      <g class="k-eyes">
                        <ellipse cx="50" cy="52" rx="4.2" ry="5.5" fill="#3a2a5e"/><circle cx="49" cy="50" r="1.7" fill="#fff"/>
                        <ellipse cx="70" cy="52" rx="4.2" ry="5.5" fill="#3a2a5e"/><circle cx="69" cy="50" r="1.7" fill="#fff"/>
                      </g>
                      <path d="M56 59 Q60 63 64 59" fill="none" stroke="#8a244b" stroke-width="1.6"/>
                    </g>
                  </svg>
                  <div style="font-size:10px;font-weight:bold;color:#c2185b;">OMGkawaiiAngel (click!)</div>
                </div>
                <div id="kangel-log" style="height:105px;overflow-y:auto;background:#fff;border:1px solid #9fd4fa;border-radius:6px;padding:6px;font-size:10px;margin-bottom:6px;"></div>
                <form onsubmit="chatKAngel(event)" style="display:flex;gap:4px;">
                  <input type="text" id="kangel-inp" placeholder="Chat with KAngel..." style="margin:0;flex:1;" />
                  <button type="submit" class="btn-pink">Send</button>
                </form>
              </div>
            </section>

            <section class="win-box">
              <div class="title-pink"><span>★ VISITORS</span><span>LUCKY☆STAR</span></div>
              <div class="box-body" style="text-align:center;">
                <span class="counter-digits" id="visit-counter">014821</span>
              </div>
            </section>

            <section id="enquete" class="win-box">
              <div class="title-blue"><span>★ WEEKLY POLL</span></div>
              <div class="box-body" id="poll-container"></div>
            </section>
          </aside>
        </div>

        <footer class="footer">
          <strong>らき☆おたく · Sakura &amp; Pixels 2000</strong> · Frutiger Aero, Moe Anime, Visual Novels &amp; OMGkawaiiAngel ♥
        </footer>
      </div>
    </div>
  </div>

  <script>
    const DATA = ${embeddedData};
    const LS = {
      member: 'otaku2k_member_en',
      posts: 'otaku2k_posts_en',
      pollVotes: 'otaku2k_poll_votes_en',
      pollChoice: 'otaku2k_poll_choice_en',
      visits: 'otaku2k_visits_en'
    };

    document.getElementById('marquee-el').textContent = DATA.marquee.join('   •••   ');

    let visits = parseInt(localStorage.getItem(LS.visits) || '14820', 10) + 1;
    localStorage.setItem(LS.visits, String(visits));
    document.getElementById('visit-counter').textContent = String(visits).padStart(6, '0');

    let kMsgs = ['🙏BLESS🙏 Hey angels! Wanna talk about Di Gi Charat, Air, Kanon, Onegai Teacher, or School Days? ★'];
    function renderKAngel() {
      document.getElementById('kangel-log').innerHTML = kMsgs.map(m =>
        '<div style="background:#fff2f9;border:1px solid #ffb8dc;border-radius:4px;padding:4px;margin-bottom:4px;">' + escapeHtml(m) + '</div>'
      ).join('');
      const el = document.getElementById('kangel-log');
      el.scrollTop = el.scrollHeight;
    }
    window.pokeKAngel = function() {
      kMsgs.push('★ KAngel: Kyaa~! 🙏BLESS🙏 May your RMVB downloads never fail!');
      renderKAngel();
    };
    window.chatKAngel = function(e) {
      e.preventDefault();
      const inp = document.getElementById('kangel-inp');
      const val = inp.value.trim();
      if (!val) return;
      kMsgs.push('You: ' + val);
      const low = val.toLowerCase();
      let ans = '🙏BLESS🙏 Love it!! Check out the moe & Visual Novel covers in the archive! ★';
      if (low.includes('di gi')) ans = '★ KAngel: Nyu~!! 1999 Di Gi Charat is pure classic moe energy!';
      else if (low.includes('air') || low.includes('kanon')) ans = '★ KAngel: Uguu~ Air and Kanon by Key are unforgettable tearjerkers!';
      else if (low.includes('onegai')) ans = '★ KAngel: Onegai☆Teacher & Twins ruled 2003 desktop wallpapers!';
      else if (low.includes('school')) ans = '★ KAngel: Whoa!! School Days & the legendary Nice Boat meme >_<';
      kMsgs.push(ans);
      inp.value = '';
      renderKAngel();
    };
    renderKAngel();

    function renderCard() {
      const saved = JSON.parse(localStorage.getItem(LS.member) || 'null');
      const el = document.getElementById('card-container');
      if (saved) {
        el.innerHTML =
          '<div style="border:2px dashed #ff77b7;border-radius:8px;padding:8px;background:#fff5fa;">' +
          '<div style="font-weight:bold;color:#c2185b;">' + escapeHtml(saved.nick) + ' <span style="color:#0c74b8;">#' + saved.num + '</span></div>' +
          '<div style="font-size:11px;margin:4px 0;">Avatar: <strong>' + escapeHtml(saved.avatar) + '</strong></div>' +
          '<div style="font-size:11px;margin:4px 0;">Anime: <strong>' + escapeHtml(saved.anime) + '</strong></div>' +
          '<button class="btn" style="margin-top:6px;" onclick="clearMember()">Edit Profile</button>' +
          '</div>';
      } else {
        let opts = DATA.favChoices.map(a => '<option value="' + escapeHtml(a) + '">' + escapeHtml(a) + '</option>').join('');
        el.innerHTML =
          '<form onsubmit="saveMember(event)">' +
          '<label>Nickname:<input type="text" id="m-nick" required placeholder="Your nick"/></label>' +
          '<label>Favorite Anime:<select id="m-anime">' + opts + '</select></label>' +
          '<label>Chibi Avatar:<select id="m-avatar"><option>Neko-chan</option><option>Shonen Ninja</option><option>Mahou Shoujo</option><option>Mecha Pilot</option><option>Visual Kei</option></select></label>' +
          '<button type="submit" class="btn-pink" style="width:100%;">Generate ID Card</button>' +
          '</form>';
      }
    }
    window.saveMember = function(e) {
      e.preventDefault();
      const member = {
        nick: document.getElementById('m-nick').value.trim(),
        anime: document.getElementById('m-anime').value,
        avatar: document.getElementById('m-avatar').value,
        num: String(Math.floor(100 + Math.random() * 899)).padStart(4, '0')
      };
      localStorage.setItem(LS.member, JSON.stringify(member));
      renderCard();
    };
    window.clearMember = function() { localStorage.removeItem(LS.member); renderCard(); };
    renderCard();

    function renderPoll() {
      const votesMap = JSON.parse(localStorage.getItem(LS.pollVotes) || 'null') ||
        Object.fromEntries(DATA.seedPoll.options.map(o => [o.id, o.votes]));
      const choice = localStorage.getItem(LS.pollChoice);
      const total = Object.values(votesMap).reduce((a, b) => a + b, 0);
      const box = document.getElementById('poll-container');
      let html = '<p style="margin:0 0 8px;font-weight:bold;">' + escapeHtml(DATA.seedPoll.question) + '</p>';
      if (choice) {
        DATA.seedPoll.options.forEach(o => {
          const v = votesMap[o.id] || 0;
          const pct = total ? Math.round((v / total) * 100) : 0;
          html += '<div style="font-size:10px;"><strong>' + pct + '%</strong> - ' + escapeHtml(o.label) + (choice === o.id ? ' ★' : '') + '</div>' +
            '<div class="poll-bar-bg"><div class="poll-bar-fill" style="width:' + pct + '%;"></div></div>';
        });
        html += '<button class="btn" onclick="resetVote()">Change vote</button>';
      } else {
        html += '<form onsubmit="castVote(event)">';
        DATA.seedPoll.options.forEach((o, i) => {
          html += '<label style="display:block;margin-bottom:5px;cursor:pointer;font-size:10px;"><input type="radio" name="poll" value="' + o.id + '"' + (i === 0 ? ' checked' : '') + '/> ' + escapeHtml(o.label) + '</label>';
        });
        html += '<button type="submit" class="btn-pink" style="width:100%;margin-top:4px;">Vote!</button></form>';
      }
      box.innerHTML = html;
    }
    window.castVote = function(e) {
      e.preventDefault();
      const sel = document.querySelector('input[name="poll"]:checked');
      if (!sel) return;
      const votesMap = JSON.parse(localStorage.getItem(LS.pollVotes) || 'null') ||
        Object.fromEntries(DATA.seedPoll.options.map(o => [o.id, o.votes]));
      votesMap[sel.value] = (votesMap[sel.value] || 0) + 1;
      localStorage.setItem(LS.pollVotes, JSON.stringify(votesMap));
      localStorage.setItem(LS.pollChoice, sel.value);
      renderPoll();
    };
    window.resetVote = function() { localStorage.removeItem(LS.pollChoice); renderPoll(); };
    renderPoll();

    let activeFilter = 'All';
    let currentAnime = DATA.animes[0];
    function getPool() {
      if (activeFilter === 'All') return DATA.animes;
      if (activeFilter === 'Moe') return DATA.animes.filter(x => x.isMoe);
      return DATA.animes.filter(x => x.type === activeFilter);
    }
    window.setFilter = function(f) {
      activeFilter = f;
      const pool = getPool();
      if (pool.length && !pool.some(x => x.id === currentAnime.id)) currentAnime = pool[0];
      renderAnime();
    };
    window.selectAnime = function(id) {
      const found = DATA.animes.find(x => x.id === id);
      if (found) { currentAnime = found; renderAnime(); }
    };
    function renderAnime() {
      const a = currentAnime;
      document.getElementById('anime-box').innerHTML =
        '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;">' +
        '<div style="width:120px;height:160px;background:linear-gradient(145deg,' + a.palette[0] + ',' + a.palette[1] + ');border:2px solid #68b6ef;border-radius:8px;padding:8px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;font-weight:bold;">' +
        '<span style="background:#142b47;padding:2px 5px;border-radius:4px;font-size:10px;align-self:flex-start;">' + a.year + '</span>' +
        '<span style="background:#fff;color:#142b47;padding:4px;border-radius:4px;font-size:10px;text-align:center;">' + escapeHtml(a.title) + '</span>' +
        '</div>' +
        '<div style="flex:1;min-width:200px;">' +
        '<h3 style="margin:0 0 4px;color:#0e3461;">☆ ' + escapeHtml(a.title) + ' (' + a.year + ')</h3>' +
        '<div style="font-size:11px;color:#c2185b;font-weight:bold;margin-bottom:6px;">' + escapeHtml(a.type) + ' · ' + escapeHtml(a.genre) + ' · ' + escapeHtml(a.studio) + '</div>' +
        '<div style="font-size:11px;margin-bottom:6px;"><strong>Classic format:</strong> ' + escapeHtml(a.classicFormat) + '</div>' +
        '<p style="margin:0 0 6px;line-height:1.5;">' + escapeHtml(a.synopsis) + '</p>' +
        '<div style="background:#fff5f9;border:1px dashed #ff85b8;border-radius:6px;padding:6px;font-size:11px;"><strong>Otaku Memory:</strong> ' + escapeHtml(a.eraNote) + '</div>' +
        '</div></div>';

      const pool = getPool();
      document.getElementById('covers-grid').innerHTML = pool.map(item =>
        '<div class="cover-mini" onclick="selectAnime(\\'' + item.id + '\\')" style="background:linear-gradient(145deg,' + item.palette[0] + ',' + item.palette[1] + ');border:' + (item.id === currentAnime.id ? '2px solid #ff4da6' : '1px solid #68b6ef') + ';">' +
        '<span style="background:#142b47;padding:1px 4px;border-radius:3px;align-self:flex-start;">' + item.year + '</span>' +
        '<span style="background:rgba(255,255,255,0.92);color:#142b47;padding:3px;border-radius:3px;text-align:center;">' + escapeHtml(item.title) + '</span>' +
        '</div>'
      ).join('');
    }
    window.pickRandomAnime = function() {
      const pool = getPool().filter(x => x.id !== currentAnime.id);
      const list = pool.length ? pool : getPool();
      currentAnime = list[Math.floor(Math.random() * list.length)] || DATA.animes[0];
      renderAnime();
    };
    renderAnime();

    document.getElementById('p-mood').innerHTML = DATA.moods.map(m => '<option>' + escapeHtml(m) + '</option>').join('');
    function getPosts() { return JSON.parse(localStorage.getItem(LS.posts) || 'null') || DATA.seedPosts; }
    function renderPosts() {
      const posts = getPosts();
      document.getElementById('posts-list').innerHTML = posts.map(p => {
        const reps = (p.replies || []).map(r =>
          '<div class="reply-item"><strong>★ Re: ' + escapeHtml(r.author) + '</strong> (' + escapeHtml(r.createdAt) + ')<br/>' + escapeHtml(r.text) + '</div>'
        ).join('');
        return '<article class="post-card">' +
          '<div class="post-head"><span>☆☆ ' + escapeHtml(p.title) + '</span><span style="font-size:10px;font-weight:normal;">' + escapeHtml(p.createdAt) + '</span></div>' +
          '<div class="post-body">' +
          '<div style="font-size:11px;color:#c2185b;font-weight:bold;margin-bottom:4px;">' + escapeHtml(p.author) + ' · Mood: ' + escapeHtml(p.mood) + '</div>' +
          '<div>' + escapeHtml(p.message) + '</div>' +
          reps +
          '<form onsubmit="replyPost(event, \\'' + p.id + '\\')" style="display:flex;gap:6px;margin-top:8px;">' +
          '<input type="text" id="rep-' + p.id + '" placeholder="Reply to topic..." style="margin:0;flex:1;" required/>' +
          '<button type="submit" class="btn">Reply</button>' +
          '</form></div></article>';
      }).join('');
    }
    window.submitPost = function(e) {
      e.preventDefault();
      const posts = getPosts();
      const now = new Date().toLocaleDateString('en-US') + ' at ' + new Date().toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit'});
      posts.unshift({
        id: 'post-' + Date.now(),
        author: document.getElementById('p-nick').value.trim(),
        mood: document.getElementById('p-mood').value,
        title: document.getElementById('p-title').value.trim(),
        message: document.getElementById('p-msg').value.trim(),
        createdAt: now,
        replies: []
      });
      localStorage.setItem(LS.posts, JSON.stringify(posts));
      document.getElementById('p-title').value = '';
      document.getElementById('p-msg').value = '';
      renderPosts();
    };
    window.replyPost = function(e, id) {
      e.preventDefault();
      const inp = document.getElementById('rep-' + id);
      const savedMember = JSON.parse(localStorage.getItem(LS.member) || 'null');
      const posts = getPosts();
      const target = posts.find(x => x.id === id);
      if (target && inp.value.trim()) {
        target.replies = target.replies || [];
        target.replies.push({
          id: 'rep-' + Date.now(),
          author: savedMember ? savedMember.nick : 'Otaku_Guest',
          createdAt: new Date().toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit'}),
          text: inp.value.trim()
        });
        localStorage.setItem(LS.posts, JSON.stringify(posts));
        renderPosts();
      }
    };
    renderPosts();

    let trackIdx = 0, playing = false, audioCtx = null, timer = null, noteIdx = 0;
    function renderTrackList() {
      document.getElementById('track-title').textContent = DATA.tracks[trackIdx].title;
      document.getElementById('track-status').textContent = playing ? 'PLAYING MIDI...' : 'PAUSED';
      document.getElementById('play-btn').textContent = playing ? 'Pause' : 'Play';
      document.getElementById('track-list').innerHTML = DATA.tracks.map((t, i) =>
        '<div onclick="selectTrack(' + i + ')" style="padding:4px 6px;cursor:pointer;font-size:10px;border-bottom:1px solid #e6f4ff;' +
        (i === trackIdx ? 'background:#ffd6eb;font-weight:bold;color:#9e1459;' : '') + '">' + escapeHtml(t.title) + '</div>'
      ).join('');
    }
    function stepNote() {
      if (!playing) return;
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t = DATA.tracks[trackIdx];
      const n = t.notes[noteIdx % t.notes.length];
      noteIdx++;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = t.waveform;
      osc.frequency.value = n.freq;
      g.gain.setValueAtTime(0.08, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + n.dur * 0.9);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + n.dur * 0.92);
      timer = setTimeout(stepNote, n.dur * 1000);
    }
    window.togglePlay = function() { playing = !playing; clearTimeout(timer); if (playing) stepNote(); renderTrackList(); };
    window.selectTrack = function(i) { trackIdx = i; noteIdx = 0; playing = true; clearTimeout(timer); stepNote(); renderTrackList(); };
    window.prevTrack = function() { selectTrack((trackIdx - 1 + DATA.tracks.length) % DATA.tracks.length); };
    window.nextTrack = function() { selectTrack((trackIdx + 1) % DATA.tracks.length); };
    renderTrackList();

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, function(m) {
        return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m];
      });
    }
  </script>
</body>
</html>`;
}
