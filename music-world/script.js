const tracks=[
 {name:"Resistant Variant",song:"Stranded Lullaby",id:"WOtTTkVuCwA",mood:"Тихая меланхолия",symbol:"☾",glow:"#7766b9",tone:"#252044"},
 {name:"Quickening Variant",song:"The Mind Electric",id:"0vfZjdK8Ktw",mood:"Электрический хаос",symbol:"ϟ",glow:"#4e9fa8",tone:"#153c4b"},
 {name:"Strength Variant",song:"Time Machine",id:"88SbyHCOneM",mood:"Энергия времени",symbol:"✧",glow:"#c58b58",tone:"#563d2b"},
 {name:"Fortuitous Variant",song:"Black Rainbows",id:"u8kVTxAX-aI",mood:"Цветной космос",symbol:"✺",glow:"#bd6b9d",tone:"#512d50"},
 {name:"Prismatic Sinfonia",song:"White Ball",id:"bnUZ8HcPKsA",mood:"Светлая загадка",symbol:"◇",glow:"#8c9cce",tone:"#303b66"},
 {name:"Serene Hymn",song:"Isle Unto Thyself",id:"uQnz55oYEA4",mood:"Спокойствие",symbol:"❋",glow:"#6da995",tone:"#234c45"}
];
let current=0,player=null,ready=false,muted=false,timer=null;
const $=id=>document.getElementById(id);
const grid=$("trackGrid");
tracks.forEach((t,i)=>{
 const card=document.createElement("button");
 card.className="track-card";card.type="button";card.dataset.index=i;
 card.innerHTML='<div class="track-top"><span class="track-number">0'+(i+1)+' / 06</span><span class="track-icon" style="--glow:'+t.glow+';background:linear-gradient(145deg,'+t.glow+','+t.tone+')">'+t.symbol+'</span></div><div><div class="track-name">'+t.name+'</div><div class="track-sub">'+t.song+' · '+t.mood+'</div></div><span class="track-arrow">↗</span>';
 card.addEventListener("click",()=>selectTrack(i,true));
 grid.appendChild(card);
});
function selectTrack(index,autoplay){
 current=(index+tracks.length)%tracks.length;
 const t=tracks[current];
 $("nowTitle").textContent=t.name;
 $("nowArtist").textContent=t.song+" · Miracle Musical";
 $("playerCover").style.background="linear-gradient(145deg,"+t.glow+","+t.tone+" 65%,#111528)";
 $("youtubeLink").href="https://www.youtube.com/watch?v="+t.id;
 document.querySelectorAll(".track-card").forEach((c,i)=>c.classList.toggle("active",i===current));
 $("currentTime").textContent="0:00";$("duration").textContent="0:00";$("seek").value=0;
 if(ready){if(autoplay){player.loadVideoById(t.id);$("play").textContent="Ⅱ";}else{player.cueVideoById(t.id);$("play").textContent="▶";}}
 $("player").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function onYouTubeIframeAPIReady(){
 player=new YT.Player("ytPlayer",{height:"1",width:"1",videoId:tracks[0].id,playerVars:{playsinline:1,controls:0,rel:0,modestbranding:1},events:{onReady:()=>{ready=true;player.cueVideoById(tracks[current].id);},onStateChange:onPlayerState}});
}
window.onYouTubeIframeAPIReady=onYouTubeIframeAPIReady;
function onPlayerState(e){
 if(e.data===YT.PlayerState.PLAYING){$("play").textContent="Ⅱ";$("player-status");$("player").classList.add("is-playing");}
 else if(e.data===YT.PlayerState.PAUSED||e.data===YT.PlayerState.ENDED){$("play").textContent="▶";}
 if(e.data===YT.PlayerState.ENDED)selectTrack(current+1,true);
}
$("play").addEventListener("click",()=>{
 if(!ready)return;
 if(player.getPlayerState()===YT.PlayerState.PLAYING){player.pauseVideo();$("play").textContent="▶";}
 else{player.playVideo();$("play").textContent="Ⅱ";}
});
$("prev").addEventListener("click",()=>selectTrack(current-1,true));
$("next").addEventListener("click",()=>selectTrack(current+1,true));
$("mute").addEventListener("click",()=>{if(!ready)return;muted=!muted;muted?player.mute():player.unMute();$("mute").textContent=muted?"ЗВУК ВЫКЛ.":"ЗВУК ВКЛ.";});
$("seek").addEventListener("input",e=>{if(ready&&player.getDuration())player.seekTo((Number(e.target.value)/100)*player.getDuration(),true);});
function fmt(n){if(!Number.isFinite(n)||n<0)return"0:00";const m=Math.floor(n/60),s=Math.floor(n%60);return m+":"+String(s).padStart(2,"0");}
setInterval(()=>{if(!ready)return;const d=player.getDuration(),c=player.getCurrentTime();if(d>0){$("seek").value=(c/d)*100;$("currentTime").textContent=fmt(c);$("duration").textContent=fmt(d);}},700);
selectTrack(0,false);