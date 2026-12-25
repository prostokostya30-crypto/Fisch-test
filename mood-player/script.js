const TRACKS=[
 {mode:"Resistant Variant",title:"Stranded Lullaby",id:"WOtTTkVuCwA",symbol:"☾",colors:["#314d72","#8c6ba8"]},
 {mode:"Quickening Variant",title:"The Mind Electric",id:"0vfZjdK8Ktw",symbol:"◉",colors:["#282e59","#8a578e"]},
 {mode:"Strength Variant",title:"Time Machine",id:"88SbyHCOneM",symbol:"◷",colors:["#81523c","#c49a68"]},
 {mode:"Fortuitous Variant",title:"Black Rainbows",id:"u8kVTxAX-aI",symbol:"✳",colors:["#492b70","#b35d9d"]},
 {mode:"Prismatic Sinfonia",title:"White Ball",id:"bnUZ8HcPKsA",symbol:"◌",colors:["#36777d","#b1b6a0"]},
 {mode:"Serene Hymn",title:"Isle Unto Thyself",id:"uQnz55oYEA4",symbol:"☼",colors:["#49617e","#b5a1a4"]}
];
const $=id=>document.getElementById(id);let player=null,ready=false,playing=false,muted=false,current=0,timer=null;
function formatTime(n){n=Math.max(0,Math.floor(n||0));return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")}
function renderTrack(){const t=TRACKS[current];$("trackTitle").textContent=t.title;$("trackMode").textContent=t.mode.toUpperCase();$("miniArt").innerHTML="<span>"+t.symbol+"</span>";$("miniArt").style.background="linear-gradient(140deg,"+t.colors[0]+","+t.colors[1]+")";document.querySelectorAll(".track-row").forEach((el,i)=>el.classList.toggle("selected",i===current));$("elapsed").textContent="0:00";$("duration").textContent="Загрузка композиции";$("seekBar").value=0}
function selectTrack(i,autoplay=true){if(!Number.isInteger(i)||i<0||i>=TRACKS.length)return;current=i;renderTrack();if(ready){player.loadVideoById({videoId:TRACKS[i].id});if(autoplay)player.playVideo();$("hint").textContent="Загружаем: "+TRACKS[i].title}else{$("hint").textContent="Плеер загружается. Попробуй Play через несколько секунд."}}
function stopTimer(){clearInterval(timer);timer=null}
function tick(){if(!ready||!playing)return;const now=player.getCurrentTime(),duration=player.getDuration();$("elapsed").textContent=formatTime(now);$("duration").textContent=duration?formatTime(duration):"—:—";if(duration&&document.activeElement!==$("seekBar"))$("seekBar").value=Math.round(now/duration*1000)}
function playState(on){playing=on;document.body.classList.toggle("is-playing",on);$("playIcon").textContent=on?"Ⅱ":"▶";if(on){stopTimer();timer=setInterval(tick,500)}else stopTimer()}
window.onYouTubeIframeAPIReady=()=>{player=new YT.Player("youtubePlayer",{height:"200",width:"200",videoId:TRACKS[0].id,playerVars:{autoplay:0,controls:1,playsinline:1,rel:0,cc_load_policy:1,cc_lang_pref:"ru"},events:{onReady:()=>{ready=true;$("duration").textContent="Готово к воспроизведению";$("hint").textContent="Выбери композицию и нажми Play."},onStateChange:e=>{if(e.data===YT.PlayerState.PLAYING){playState(true);$("hint").textContent="Сейчас играет: "+TRACKS[current].title}else if(e.data===YT.PlayerState.PAUSED){playState(false);$("hint").textContent="Воспроизведение на паузе"}else if(e.data===YT.PlayerState.ENDED){playState(false);$("hint").textContent="Композиция завершена. Выбери следующий трек."}},onError:()=>{$("hint").textContent="Не удалось загрузить видео. Возможно, источник недоступен."}}})};
const api=document.createElement("script");api.src="https://www.youtube.com/iframe_api";document.head.appendChild(api);
$("trackList").addEventListener("click",e=>{const row=e.target.closest("[data-track]");if(row)selectTrack(Number(row.dataset.track),true)});
$("play").addEventListener("click",()=>{if(!ready){$("hint").textContent="Плеер ещё загружается. Подожди немного.";return}if(playing)player.pauseVideo();else player.playVideo()});
$("restart").addEventListener("click",()=>{if(ready){player.seekTo(0,true);player.playVideo()}});
$("mute").addEventListener("click",()=>{if(!ready)return;muted=!muted;if(muted)player.mute();else player.unMute();$("mute").textContent=muted?"×":"♫"});
$("seekBar").addEventListener("input",()=>{if(ready){const d=player.getDuration();if(d)$("elapsed").textContent=formatTime(Number($("seekBar").value)/1000*d)}});
$("seekBar").addEventListener("change",()=>{if(ready){const d=player.getDuration();if(d)player.seekTo(Number($("seekBar").value)/1000*d,true)}});
renderTrack();