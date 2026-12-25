const TRACKS=[
 {mode:"Resistant Variant",title:"Stranded Lullaby",id:"WOtTTkVuCwA"},
 {mode:"Quickening Variant",title:"The Mind Electric",id:"0vfZjdK8Ktw"},
 {mode:"Strength Variant",title:"Time Machine",id:"88SbyHCOneM"},
 {mode:"Fortuitous Variant",title:"Black Rainbows",id:"u8kVTxAX-aI"},
 {mode:"Prismatic Sinfonia",title:"White Ball",id:"bnUZ8HcPKsA"},
 {mode:"Serene Hymn",title:"Isle Unto Thyself",id:"uQnz55oYEA4"}
];
const $=id=>document.getElementById(id);let player,ready=false,playing=false,muted=false,ticker=null,beatTimer=null,beat=0,visualMode=0,currentMood=0,currentTrack=0;
const moods=[{name:"Спокойствие",hue:258,energy:24,bpm:76},{name:"Мечтательность",hue:205,energy:38,bpm:84},{name:"Ностальгия",hue:326,energy:50,bpm:92},{name:"Движение",hue:18,energy:78,bpm:108},{name:"Эйфория",hue:46,energy:96,bpm:120},{name:"Затишье",hue:275,energy:30,bpm:80}];
function setMood(i){currentMood=i%moods.length;const m=moods[currentMood];document.documentElement.style.setProperty("--hue",m.hue);$("moodName").textContent=m.name;$("moodMeter").style.width=m.energy+"%";$("bpmLabel").textContent="BEAT · "+m.bpm+" BPM";$("hint").textContent="Атмосфера плавно меняется вместе с ходом композиции."}
function pulse(){document.body.classList.add("playing");document.querySelector(".player-card").animate([{transform:"scale(1)"},{transform:"scale(1.006)"},{transform:"scale(1)"}],{duration:220,easing:"ease-out"});document.querySelector(".ambient-a").style.transform="scale("+(beat++%2?.07:0)+")"}
function stopVisuals(){clearInterval(ticker);clearInterval(beatTimer);document.body.classList.remove("playing");document.querySelector(".ambient-a").style.transform=""}
function fmt(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function paintTrack(){const t=TRACKS[currentTrack];$("trackTitle").textContent=t.title;$("trackArtist").textContent="Miracle Musical · Hawaii: Part II";document.querySelectorAll(".track-pick").forEach((b,i)=>b.classList.toggle("active",i===currentTrack));$("elapsed").textContent="0:00";$("duration").textContent="Загрузка…";$("seekBar").value=0;$("progress").style.width="0%"}
function chooseTrack(i){if(i<0||i>=TRACKS.length)return;currentTrack=i;paintTrack();if(ready){player.loadVideoById(TRACKS[i].id);$("soundState").textContent="ЗАГРУЗКА ТРЕКА"}}
function startVisuals(){stopVisuals();beatTimer=setInterval(pulse,60000/moods[currentMood].bpm);ticker=setInterval(()=>{if(!player||!ready||!playing)return;const t=Math.floor(player.getCurrentTime()),d=Math.floor(player.getDuration()||0);$("elapsed").textContent=fmt(t);$("duration").textContent=d?fmt(d):"YouTube";$("progress").style.width=d?(t/d*100)+"%":"0%";if(d&&document.activeElement!==$("seekBar"))$("seekBar").value=Math.round(t/d*1000);if(d){const n=Math.min(moods.length-1,Math.floor(t/d*moods.length));if(n!==currentMood){setMood(n);clearInterval(beatTimer);beatTimer=setInterval(pulse,60000/moods[n].bpm)}}},500)}
window.onYouTubeIframeAPIReady=()=>{player=new YT.Player("youtubePlayer",{width:"200",height:"200",videoId:TRACKS[currentTrack].id,playerVars:{autoplay:0,controls:1,playsinline:1,rel:0,cc_load_policy:1,cc_lang_pref:"ru"},events:{onReady:()=>{ready=true;$("soundState").textContent="ГОТОВО К ПРОСЛУШИВАНИЮ"},onStateChange:e=>{if(e.data===YT.PlayerState.PLAYING){playing=true;$("playIcon").textContent="Ⅱ";$("soundState").textContent="СЕЙЧАС ИГРАЕТ";startVisuals()}else if(e.data===YT.PlayerState.PAUSED||e.data===YT.PlayerState.ENDED){playing=false;$("playIcon").textContent="▶";$("soundState").textContent=e.data===YT.PlayerState.ENDED?"ТРЕК ЗАВЕРШЁН":"ПАУЗА";stopVisuals()}}}})};
const api=document.createElement("script");api.src="https://www.youtube.com/iframe_api";document.head.appendChild(api);
$("play").addEventListener("click",()=>{if(!ready){$("hint").textContent="Плеер загружается — попробуй ещё раз через пару секунд.";return}if(playing)player.pauseVideo();else player.playVideo()});
$("restart").addEventListener("click",()=>{if(ready){player.seekTo(0,true);player.playVideo();setMood(0)}});
$("mute").addEventListener("click",()=>{if(!ready)return;muted=!muted;if(muted)player.mute();else player.unMute();$("mute").textContent=muted?"×":"♫"});
$("visualMode").addEventListener("click",()=>{visualMode=(visualMode+1)%3;document.body.style.filter=visualMode===1?"saturate(1.4)":visualMode===2?"contrast(1.12)":"";$("visualMode").textContent=visualMode===0?"◌":visualMode===1?"✧":"◈"});
$("trackList").addEventListener("click",e=>{const b=e.target.closest("[data-track]");if(b)chooseTrack(Number(b.dataset.track))});
$("seekBar").addEventListener("input",()=>{if(!ready)return;const d=player.getDuration()||0;if(d>0){const t=(Number($("seekBar").value)/1000)*d;$("progress").style.width=Number($("seekBar").value)/10+"%";$("elapsed").textContent=fmt(Math.floor(t))}});
$("seekBar").addEventListener("change",()=>{if(ready){const d=player.getDuration()||0;if(d>0)player.seekTo((Number($("seekBar").value)/1000)*d,true)}});
const bgPicker=$("bgColor");bgPicker.addEventListener("input",()=>{document.documentElement.style.setProperty("--page-bg",bgPicker.value);document.body.style.background=bgPicker.value});
$("resetBg").addEventListener("click",()=>{bgPicker.value="#09090d";document.body.style.background="#09090d"});
setMood(0);paintTrack();
