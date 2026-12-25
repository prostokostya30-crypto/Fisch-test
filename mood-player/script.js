const TRACKS=[
 {mode:"Resistant Variant",title:"Stranded Lullaby",id:"WOtTTkVuCwA"},
 {mode:"Quickening Variant",title:"The Mind Electric",id:"0vfZjdK8Ktw"},
 {mode:"Strength Variant",title:"Time Machine",id:"88SbyHCOneM"},
 {mode:"Fortuitous Variant",title:"Black Rainbows",id:"u8kVTxAX-aI"},
 {mode:"Prismatic Sinfonia",title:"White Ball",id:"bnUZ8HcPKsA"},
 {mode:"Serene Hymn",title:"Isle Unto Thyself",id:"uQnz55oYEA4"}
];
const $=id=>document.getElementById(id);let player,ready=false,playing=false,muted=false,currentTrack=0,progressTimer=null,bgTimer=null,bgIndex=0;
const palettes=[["#11101c","#57317a","#087d83"],["#10152a","#244ea3","#8e3475"],["#211326","#8a4229","#bd873d"],["#171020","#762c83","#c13c83"],["#0e252d","#278f91","#b9a95c"],["#132438","#527fa2","#c08b9b"]];
function setBackground(i){bgIndex=i%palettes.length;const p=palettes[bgIndex];document.body.style.background=p[0];document.querySelector(".orb-one").style.background=p[1];document.querySelector(".orb-two").style.background=p[2]}
function beginAutoBackground(){clearInterval(bgTimer);setBackground(currentTrack);bgTimer=setInterval(()=>setBackground(bgIndex+1),11500)}
function fmt(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function paintTrack(){const t=TRACKS[currentTrack];$("trackTitle").textContent=t.title;$("trackMode").textContent=t.mode.toUpperCase();$("trackArtist").textContent="Miracle Musical · Hawaii: Part II";document.querySelectorAll(".comic-panel").forEach((b,i)=>b.classList.toggle("active",i===currentTrack));$("elapsed").textContent="0:00";$("duration").textContent="Подготовка композиции";$("seekBar").value=0}
function chooseTrack(i){if(!Number.isInteger(i)||i<0||i>=TRACKS.length)return;currentTrack=i;paintTrack();beginAutoBackground();if(ready){player.loadVideoById(TRACKS[i].id);$("hint").textContent="Загружаем "+TRACKS[i].title+"…"}else{$("hint").textContent="Плеер ещё загружается. Нажми Play через пару секунд."}}
function updateProgress(){if(!player||!ready||!playing)return;const t=Math.floor(player.getCurrentTime()),d=Math.floor(player.getDuration()||0);$("elapsed").textContent=fmt(t);$("duration").textContent=d?fmt(d):"YouTube";if(d&&document.activeElement!==$("seekBar"))$("seekBar").value=Math.round(t/d*1000)}
function stopProgress(){clearInterval(progressTimer);progressTimer=null}
function startProgress(){stopProgress();progressTimer=setInterval(updateProgress,500)}
window.onYouTubeIframeAPIReady=()=>{player=new YT.Player("youtubePlayer",{width:"200",height:"200",videoId:TRACKS[currentTrack].id,playerVars:{autoplay:0,controls:1,playsinline:1,rel:0,cc_load_policy:1,cc_lang_pref:"ru"},events:{onReady:()=>{ready=true;$("duration").textContent="Готово к воспроизведению";$("hint").textContent="Выбери комикс-панель и нажми Play."},onStateChange:e=>{if(e.data===YT.PlayerState.PLAYING){playing=true;$("playIcon").textContent="Ⅱ";$("hint").textContent="Сейчас играет: "+TRACKS[currentTrack].title;startProgress();beginAutoBackground()}else if(e.data===YT.PlayerState.PAUSED||e.data===YT.PlayerState.ENDED){playing=false;$("playIcon").textContent="▶";stopProgress();if(e.data===YT.PlayerState.ENDED)$("hint").textContent="Композиция завершена. Выбери следующую главу."}}}})};
const api=document.createElement("script");api.src="https://www.youtube.com/iframe_api";document.head.appendChild(api);
$("trackList").addEventListener("click",e=>{const panel=e.target.closest("[data-track]");if(panel){chooseTrack(Number(panel.dataset.track));if(ready)player.playVideo()}});
$("play").addEventListener("click",()=>{if(!ready){$("hint").textContent="Плеер загружается. Попробуй ещё раз через пару секунд.";return}if(playing)player.pauseVideo();else player.playVideo()});
$("restart").addEventListener("click",()=>{if(ready){player.seekTo(0,true);player.playVideo()}});
$("mute").addEventListener("click",()=>{if(!ready)return;muted=!muted;if(muted)player.mute();else player.unMute();$("mute").textContent=muted?"×":"♫"});
$("seekBar").addEventListener("input",()=>{if(!ready)return;const d=player.getDuration()||0;if(d>0){const t=Number($("seekBar").value)/1000*d;$("elapsed").textContent=fmt(Math.floor(t))}});
$("seekBar").addEventListener("change",()=>{if(ready){const d=player.getDuration()||0;if(d>0)player.seekTo(Number($("seekBar").value)/1000*d,true)}});
setBackground(0);paintTrack();beginAutoBackground();
