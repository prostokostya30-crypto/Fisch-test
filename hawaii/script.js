const tracks=[
{name:"Resistant Variant",song:"Stranded Lullaby",id:"WOtTTkVuCwA"},
{name:"Quickening Variant",song:"The Mind Electric",id:"0vfZjdK8Ktw"},
{name:"Strength Variant",song:"Time Machine",id:"88SbyHCOneM"},
{name:"Fortuitous Variant",song:"Black Rainbows",id:"u8kVTxAX-aI"},
{name:"Prismatic Sinfonia",song:"White Ball",id:"bnUZ8HcPKsA"},
{name:"Serene Hymn",song:"Isle Unto Thyself",id:"uQnz55oYEA4"}
];
const $=id=>document.getElementById(id);let current=0,player=null,ready=false,muted=false;
const list=$("trackList");
tracks.forEach((t,i)=>{const b=document.createElement("button");b.className="track-item";b.type="button";b.innerHTML='<b>0'+(i+1)+'</b><span>'+t.name+' · '+t.song+'</span>';b.addEventListener("click",()=>selectTrack(i,true));list.appendChild(b);});
function selectTrack(i,play){current=(i+tracks.length)%tracks.length;const t=tracks[current];$("nowTitle").textContent=t.name;$("nowArtist").textContent=t.song+" · Miracle Musical";$("youtubeLink").href="https://www.youtube.com/watch?v="+t.id;$("currentTime").textContent="0:00";$("duration").textContent="0:00";$("seek").value=0;document.querySelectorAll(".track-item").forEach((el,n)=>el.classList.toggle("active",n===current));if(ready){if(play){player.loadVideoById(t.id);$("play").textContent="Ⅱ";}else{player.cueVideoById(t.id);$("play").textContent="▶";}}}
function onYouTubeIframeAPIReady(){player=new YT.Player("ytPlayer",{height:"1",width:"1",videoId:tracks[0].id,playerVars:{playsinline:1,controls:0,rel:0,modestbranding:1},events:{onReady:()=>{ready=true;player.cueVideoById(tracks[current].id);},onStateChange:e=>{if(e.data===YT.PlayerState.PLAYING)$("play").textContent="Ⅱ";if(e.data===YT.PlayerState.PAUSED||e.data===YT.PlayerState.ENDED)$("play").textContent="▶";if(e.data===YT.PlayerState.ENDED)selectTrack(current+1,true);}}});}
window.onYouTubeIframeAPIReady=onYouTubeIframeAPIReady;
$("play").addEventListener("click",()=>{if(!ready)return;if(player.getPlayerState()===YT.PlayerState.PLAYING){player.pauseVideo();$("play").textContent="▶";}else{player.playVideo();$("play").textContent="Ⅱ";}});
$("prev").addEventListener("click",()=>selectTrack(current-1,true));$("next").addEventListener("click",()=>selectTrack(current+1,true));
$("mute").addEventListener("click",()=>{if(!ready)return;muted=!muted;muted?player.mute():player.unMute();$("mute").textContent=muted?"ЗВУК ВЫКЛ.":"ЗВУК ВКЛ.";});
$("seek").addEventListener("input",e=>{if(ready&&player.getDuration())player.seekTo(Number(e.target.value)/100*player.getDuration(),true);});
function fmt(v){if(!Number.isFinite(v)||v<0)return"0:00";return Math.floor(v/60)+":"+String(Math.floor(v%60)).padStart(2,"0");}
setInterval(()=>{if(!ready)return;const d=player.getDuration(),c=player.getCurrentTime();if(d>0){$("seek").value=c/d*100;$("currentTime").textContent=fmt(c);$("duration").textContent=fmt(d);}},700);
$("menuToggle").addEventListener("click",()=>document.querySelector(".nav nav").classList.toggle("open"));
document.querySelectorAll(".nav nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".nav nav").classList.remove("open")));
selectTrack(0,false);