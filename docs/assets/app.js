var WA="77715211195",S=SND;
window.ambient=function(A,out){[220,277.2,329.6].forEach(function(f,i){var o=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type="triangle";o.frequency.value=f/2;g.gain.value=.012;l.frequency.value=.1+i*.05;lg.gain.value=.01;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(out);o.start();l.start()})};
/* goggles look-around */
var gg=$("#gg");function look(x,y){gg.style.setProperty("--ry",(x*14)+"deg");gg.style.setProperty("--rx",(-y*10)+"deg");$$(".eye img").forEach(function(i){i.parentNode.style.setProperty("--ex",(-25-x*22)+"%");i.parentNode.style.setProperty("--ey",(-25-y*22)+"%")})}
addEventListener("pointermove",function(e){look(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)});
addEventListener("deviceorientation",function(e){if(e.gamma!=null)look(Math.max(-1,Math.min(1,e.gamma/40)),Math.max(-1,Math.min(1,(e.beta-50)/40)))});
var imgs=["neon","ride","race","duo","after","duo2"],ii=0;setInterval(function(){ii=(ii+1)%imgs.length;$$(".eye img").forEach(function(i){i.src="img/"+imgs[ii]+".webp"})},3500);
/* city attractions */
var A=[["Star VR Ride","ride",["Садишься в капсулу — и мир вокруг начинает двигаться.","Капсулаға отырасың — айналадағы әлем қозғала бастайды."]],["Star Racing","race",["Гонки на аппарате для машины — руль, педали и скорость.","Машина аппаратындағы жарыс — руль, педаль және жылдамдық."]],["VR Battlefield","duo",["Поле боя в виртуальной реальности.","Виртуал шындықтағы шайқас алаңы."]],["VR Paradrop","after",["Прыжок с парашютом — без парашюта.","Парашютпен секіру — парашютсіз."]],["Star VR Flight","duo2",["Полёт в виртуальном небе.","Виртуал аспандағы ұшу."]],["VR City Space","neon",["Космос VR City.","VR City ғарышы."]]];
function pick(i){$$(".bld").forEach(function(b,k){b.classList.toggle("on",k==i)});var a=A[i];$("#cImg").src="img/"+a[1]+".webp";$("#cN").textContent="0"+(i+1)+" / 06";$("#cT").textContent=a[0];$("#cD").textContent=T(a[2][0],a[2][1]);$("#a").value=a[0];
 if(S.on){S.tone(330+i*80,.2,"sine",.08);S.tone(660+i*160,.3,"sine",.05,.1)}}
$$(".bld").forEach(function(b){b.onclick=function(){pick(+b.dataset.a)};b.onmouseenter=function(){S.tone(1200,.04,"sine",.03)}});pick(0);window.onLang=function(){pick(+($(".bld.on")||{dataset:{a:0}}).dataset.a)};
$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хотим в VR CITY (ТРК ADK) 🥽","Аттракцион: "+$("#a").value,"Человек: "+$("#n").value,"Дата: "+($("#d").value||"—")]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
