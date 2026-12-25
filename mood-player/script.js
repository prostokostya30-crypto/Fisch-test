// Музыка загружается официальным YouTube-плеером. Нажмите Play, чтобы начать.
const VIDEO_ID = "WOtTTkVuCwA";
const $ = (id) => document.getElementById(id);
let player, ready = false, playing = false, muted = false, ticker = null;
let elapsed = 0, duration = 0, beatTimer = null, beat = 0, visualMode = 0;

// Атмосферные цветовые сцены: они плавно чередуются во время трека.
// YouTube не отдаёт веб-странице аудиопоток для анализа частот, поэтому визуал
// синхронизируется по времени воспроизведения и заданному ритму, а не по спектру звука.
const moods = [
  { name: "Спокойствие", hue: 258, energy: 24, bpm: 76 },
  { name: "Мечтательность", hue: 205, energy: 38, bpm: 84 },
  { name: "Ностальгия", hue: 326, energy: 50, bpm: 92 },
  { name: "Движение", hue: 18, energy: 78, bpm: 108 },
  { name: "Эйфория", hue: 46, energy: 96, bpm: 120 },
  { name: "Затишье", hue: 275, energy: 30, bpm: 80 }
];
let currentMood = 0;

function setMood(index) {
  currentMood = index % moods.length;
  const m = moods[currentMood];
  document.documentElement.style.setProperty("--hue", m.hue);
  $("moodName").textContent = m.name;
  $("moodMeter").style.width = m.energy + "%";
  $("bpmLabel").textContent = "BEAT · " + m.bpm + " BPM";
  $("hint").textContent = "Атмосфера плавно меняется вместе с ходом композиции.";
}
function pulse() {
  document.body.classList.add("playing");
  document.querySelector(".player-card").animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.006)" }, { transform: "scale(1)" }],
    { duration: 220, easing: "ease-out" }
  );
  const a = document.querySelector(".ambient-a");
  a.style.transform = `scale(${1 + (beat % 2 ? .07 : 0)})`;
  beat++;
}
function startVisuals() {
  stopVisuals();
  const mood = moods[currentMood];
  beatTimer = setInterval(pulse, 60000 / mood.bpm);
  ticker = setInterval(() => {
    if (!player || !ready || !playing) return;
    elapsed = Math.floor(player.getCurrentTime());
    duration = Math.floor(player.getDuration() || 0);
    $("elapsed").textContent = fmt(elapsed);
    $("duration").textContent = duration ? fmt(duration) : "YouTube audio";
    $("progress").style.width = duration ? (elapsed / duration * 100) + "%" : "0%";
    // Мягкая смена настроения по мере развития трека.
    if (duration > 0) {
      const next = Math.min(moods.length - 1, Math.floor((elapsed / duration) * moods.length));
      if (next !== currentMood) { setMood(next); clearInterval(beatTimer); beatTimer = setInterval(pulse, 60000 / moods[next].bpm); }
    }
  }, 500);
}
function stopVisuals() {
  clearInterval(ticker); clearInterval(beatTimer);
  document.body.classList.remove("playing");
  document.querySelector(".ambient-a").style.transform = "";
}
function fmt(sec) { return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); }

window.onYouTubeIframeAPIReady = function() {
  player = new YT.Player("youtubePlayer", {
    videoId: VIDEO_ID,
    playerVars: { autoplay: 0, controls: 1, playsinline: 1, rel: 0, cc_load_policy: 1, cc_lang_pref: "ru" },
    events: {
      onReady: () => { ready = true; $("soundState").textContent = "ГОТОВО К ПРОСЛУШИВАНИЮ"; },
      onStateChange: (e) => {
        if (e.data === YT.PlayerState.PLAYING) {
          playing = true; $("playIcon").textContent = "Ⅱ"; $("soundState").textContent = "СЕЙЧАС ИГРАЕТ"; startVisuals();
        } else if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.ENDED) {
          playing = false; $("playIcon").textContent = "▶"; $("soundState").textContent = e.data === YT.PlayerState.ENDED ? "ТРЕК ЗАВЕРШЁН" : "ПАУЗА"; stopVisuals();
        }
      }
    }
  });
};
const api = document.createElement("script");
api.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(api);

$("play").addEventListener("click", () => {
  if (!ready) { $("hint").textContent = "Плеер загружается — попробуй ещё раз через пару секунд."; return; }
  if (playing) player.pauseVideo(); else player.playVideo();
});
$("restart").addEventListener("click", () => { if (ready) { player.seekTo(0, true); player.playVideo(); setMood(0); } });
$("mute").addEventListener("click", () => {
  if (!ready) return;
  muted = !muted;
  if (muted) player.mute(); else player.unMute();
  $("mute").textContent = muted ? "×" : "♫";
});
$("visualMode").addEventListener("click", () => {
  visualMode = (visualMode + 1) % 3;
  document.body.style.filter = visualMode === 1 ? "saturate(1.4)" : visualMode === 2 ? "contrast(1.12)" : "";
  $("visualMode").textContent = visualMode === 0 ? "◌" : visualMode === 1 ? "✧" : "◈";
});
setMood(0);