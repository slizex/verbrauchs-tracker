/* ================= AllTrack · Haus-Design (ab 8.0.0) =================
   Zweite Oberfläche neben der bisherigen: das Haus als Bühne im Papierschnitt, Zimmer statt Seiten, Zählwerk beim Ablesen.
   Wird nur geladen, wenn der Haushalt sie eingeschaltet hat (households.design = 'haus'). Gerechnet und gespeichert wird
   ausschließlich in index.html; hierher kommt alles über die Brücke A (hausBruecke in index.html).
   Aufbau: 1 Himmel und Zeit · 2 Szene · 3 Bühne und Kamera · 4 Seiten · 5 Zählwerk · 6 Album · 7 Blätter · 8 Bedienung */
window.AllTrackHaus=function(A){
"use strict";
var ic=A.ic,esc=A.esc,eur=A.eur,signed=A.signed,CATS=A.CATS,fmtVerb=A.fmtVerb,fmtVal=A.fmtVal,deDate=A.deDate;
var MONATE=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
function $(s){return document.querySelector(s);}
function kl(n,a,b){return Math.max(a,Math.min(b,n));}
/* „Weniger Bewegung“ im System: stehende Bilder */
function ruhig(){try{return matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){return false;}}
/* zwei Spalten: Rechner und Handy quer (dieselbe Grenze wie im Stylesheet) */
function flach(){return window.innerWidth>=640&&window.innerHeight<=480;}
function breit(){return window.innerWidth>=900||flach();}
function merk(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){return null;}}
/* Kleine Überraschungen und Vibration: je Gerät abschaltbar unter Mehr › Darstellung */
function extras(){return merk("vt_haus_extras")!=="0";}

/* ================= 1. Himmel und Zeit ================= */
/* Auf- und Untergang der Sonne aus dem Datum (Mitte Deutschlands, auf wenige Minuten genau) – ohne Standort und ohne Netz */
var BREITE=50.6,LAENGE=8.4;
function sonne(d){
  var rad=Math.PI/180,tag=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5);
  var g=2*Math.PI/365*(tag-1),gl=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  var dk=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  var h=Math.acos(Math.cos(90.833*rad)/(Math.cos(BREITE*rad)*Math.cos(dk))-Math.tan(BREITE*rad)*Math.tan(dk))/rad;
  var zone=-d.getTimezoneOffset(),mitte=720-4*LAENGE-gl+zone;
  return {auf:mitte-4*h,unter:mitte+4*h};
}
/* morgen · tag · abend · nacht */
function stimmung(d){
  d=d||new Date();var s=sonne(d),m=d.getHours()*60+d.getMinutes();
  if(m>=s.auf-40&&m<s.auf+90)return "morgen";
  if(m>=s.auf+90&&m<s.unter-75)return "tag";
  if(m>=s.unter-75&&m<s.unter+35)return "abend";
  return "nacht";
}
function jahreszeit(monat){return monat<=2||monat===12?"winter":monat<=5?"fruehling":monat<=8?"sommer":"herbst";}
function monatHeute(){return Number(A.todayISO().slice(5,7));}
/* Wetter = Prognose zur Abrechnung: klar ab +25 €, Regen ab −25 €, dazwischen Wolken; ohne Prognose neutral */
var KNAPP=25;
function wetterArt(summe){return summe==null?"offen":summe>=KNAPP?"klar":summe<=-KNAPP?"regen":"knapp";}
var WETTER_TEXT={klar:"Guthaben in Sicht",knapp:"Es wird knapp",regen:"Nachzahlung droht",offen:""};

/* ================= 2. Szene ================= */
/* Die Welt ist 400 × 440 Einheiten groß, der Boden liegt bei 376. Feste Teile sind ein SVG; alles, was sich bewegt, liegt als
   eigenes Element darüber – sonst müsste das Handy das ganze Haus bei jedem Bild neu zeichnen. */
var BODEN=376;
var ZIMMER={a:{x:101,y:178,w:95,h:91},b:{x:204,y:178,w:95,h:91},c:{x:101,y:277,w:95,h:91},d:{x:204,y:277,w:95,h:99}};
/* welcher Bereich in welchem Zimmer liegt; freie Zimmer bekommen ein Bücherregal */
function plan(cats){var o={},p=["a","b","c"];cats.slice(0,3).forEach(function(c,i){o[c]=p[i];});return o;}

function r(x,y,w,h,f,rx,mehr){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(rx?' rx="'+rx+'"':"")+' fill="'+f+'"'+(mehr||"")+'/>';}
function p(d,f,mehr){return '<path d="'+d+'" fill="'+f+'"'+(mehr||"")+'/>';}
function k(x,y,rad,f,mehr){return '<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+f+'"'+(mehr||"")+'/>';}
function strich(d,f,w,mehr){return '<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(mehr||"")+'/>';}
/* Papierkante: derselbe Umriss etwas tiefer und dunkler – die Lage liegt sichtbar auf */
function lage(d,f,tief,mehr){return p(d,"#2b1830",' opacity=".16" transform="translate(0 '+(tief||2.4)+')"')+p(d,f,mehr);}

/* Fenster mit Landschaft: Himmel der Stimmung, Laub und Schnee der Jahreszeit (in der Zeitreise wandert sie mit) */
function fenster(x,y,w,h,rund){
  var id=("fx"+x+"_"+y).replace(/\./g,"-"),form=rund?'<ellipse cx="'+(x+w/2)+'" cy="'+(y+h/2)+'" rx="'+w/2+'" ry="'+h/2+'"/>':'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3"/>';
  var f=function(fill,mehr){return form.replace("/>",' fill="'+fill+'"'+(mehr||"")+'/>');};
  return f("#fffaf2",' stroke="#fffaf2" stroke-width="4.4"')+f("#2b1830",' opacity=".14" transform="translate(0 1.4)" stroke="#2b1830" stroke-width="4.4"')+f("#fffaf2",' stroke="#fffaf2" stroke-width="4.4"')+
    '<clipPath id="'+id+'">'+form+'</clipPath><g clip-path="url(#'+id+')">'+r(x,y,w,h,"var(--hx-fh)")+
    p("M"+x+" "+(y+h*.72)+"q"+w*.3+" "+(-h*.22)+" "+w*.55+" "+(-h*.02)+"t"+w*.5+" "+(-h*.04)+"V"+(y+h)+"H"+x+"Z","var(--hx-fw)")+
    k(x+w*.68,y+h*.56,h*.19,"var(--hx-fl)")+r(x+w*.68-.9,y+h*.62,1.8,h*.3,"#6b4630")+
    '<g class="hx-fschnee" fill="#fff">'+[[.2,.2],[.45,.35],[.8,.18],[.3,.55],[.6,.08],[.9,.45]].map(function(q){return '<circle cx="'+(x+w*q[0])+'" cy="'+(y+h*q[1])+'" r="1.1"/>';}).join("")+'</g>'+
    f("none",' stroke="#2b1830" stroke-opacity=".28" stroke-width="2.4" transform="translate(0 .8)"')+'</g>'+
    strich("M"+(x+w/2)+" "+y+"v"+h+"M"+x+" "+(y+h/2)+"h"+w,"#fffaf2",1.8);
}
/* Zimmer liegen als Vertiefung in der Hauswand: Schatten von der oberen Kante (wie beim App-Symbol) */
function raum(z,name,wand,inhalt,boden){
  var q=ZIMMER[z],d="M"+(q.x+7)+" "+q.y+"h"+(q.w-14)+"q7 0 7 7v"+(q.h-(boden===false?7:14))+(boden===false?"h-"+q.w:"q0 7-7 7h-"+(q.w-14)+"q-7 0-7-7")+"v-"+(q.h-(boden===false?7:14))+"q0-7 7-7Z",id="hxr_"+z;
  return '<g class="hx-raum" data-r="'+name+'"><clipPath id="'+id+'"><path d="'+d+'"/></clipPath><g clip-path="url(#'+id+')">'+p(d,wand)+
    '<g transform="translate('+q.x+' '+q.y+')">'+inhalt+'</g>'+
    r(q.x,q.y,q.w,q.h,"#0c1030",0,' class="hx-dunkel" data-r="'+name+'"')+
    '<path d="M-80 -80H480V520H-80Z'+d+'" fill="#2b1830" fill-rule="evenodd" opacity=".5" filter="url(#hxweich)" transform="translate(0 4)"/></g></g>';
}
/* Jedes Zimmer ist 95 breit und hat seine Mittelachse bei 47,5: Lampe über Sofa, Wanne, Ofen und Tür stehen genau darauf.
   Links und rechts davon liegen Gegenstücke gleich weit vom Rand und auf gleicher Höhe. */
var MOEBEL={
  strom:function(){
    var tap="";for(var i=0;i<8;i++)tap+=r((5.93+i*11.13).toFixed(2),0,5.2,80,"#fff",0,' opacity=".13"');
    return tap+r(0,79,95,12,"#b87333")+r(0,79,95,2,"#d39355")+strich("M23.75 82v9M47.5 82v9M71.25 82v9","#8f5622",.8,' opacity=".6"')+
      /* Fenster links, Bild rechts: gleich breit, gleiche Mitte */
      fenster(9.2,19,18,24)+
      lage("M65.6 21.5h22.4v19h-22.4Z","#fffaf2",1.4)+r(68,24,17.6,14,"#e98a5b")+p("M68 38v-3.5l5-5.5 4 4 3-2.8 5.6 5.3V38Z","#7a3b53")+k(80.6,27.6,1.7,"#ffe3a8")+
      '<ellipse cx="47.5" cy="86" rx="44" ry="3.4" fill="#2b1830" opacity=".18"/>'+
      /* Pflanze */
      strich("M10.25 75V56M10.25 75q-1-7-5.2-11M10.25 75q1-7 5.2-11","#2f7d53",1.9)+k(4.9,62.5,2.7,"#46a873")+k(15.6,62.5,2.7,"#46a873")+k(10.25,54.5,3.1,"#58bd86")+k(6.9,69.3,1.9,"#58bd86")+k(13.6,69.3,1.9,"#58bd86")+
      p("M5 75.5h10.5l-1.5 10.5h-7.5Z","#c4532d")+r(4,73.6,12.5,3,"#d9693f",.8)+
      /* Sofa */
      lage("M26.5 58q0-6 6-6h30q6 0 6 6v14h-42Z","#2f8077",1.6)+lage("M23.5 63q5-2 7 3v6h34v-6q2-5 7-3 3 1.4 3 5v12q0 3-3 3h-48q-3 0-3-3V68q0-3.6 3-5Z","#3a9a8f",1.4)+strich("M47.5 72v7","#2a736b",1)+
      r(24.5,82.5,3,4,"#6b3f1c",1)+r(67.5,82.5,3,4,"#6b3f1c",1)+lage("M31.5 60l9-2 2 9-9 2Z","#ffb23e",1)+lage("M63.5 60l-9-2-2 9 9 2Z","#fffaf2",1)+
      /* Beistelltisch mit Büchern und Tasse */
      strich("M80.5 71l-1.2 15M89 71l1.2 15","#6b3f1c",1.7)+lage("M77.25 68.5h15v2.6h-15Z","#a5642c",1.2)+r(79.5,65.7,10.5,2.8,"#7a3b53",.5)+r(80.7,63.1,8.1,2.6,"#ffb23e",.5)+r(82.2,58.7,4.6,4.4,"#fffaf2",.9)+strich("M87 60q2 0 1.8 1.3t-1.9 1.2","#fffaf2",.9);
  },
  /* Hängelampe liegt über dem Lichtkegel */
  stromLampe:function(){return strich("M47.5 0v15","#3b2740",1.3)+lage("M34.5 28q3-13 13-13t13 13q-13 3.4-26 0Z","#fffaf2",1.4)+p("M34.5 28q13 3.4 26 0-13-2.6-26 0Z","#ecd9bd");},
  wasser:function(){
    var g="",i;for(i=1;i<8;i++)g+="M"+i*11.875+" 0v81";for(i=1;i<7;i++)g+="M0 "+(i*11.57).toFixed(2)+"h95";
    return strich(g,"#fff",.8,' opacity=".75"')+r(0,46.28,95,3,"#8fcbe6")+r(0,81,95,10,"#6fa9c6")+r(0,81,95,1.8,"#93c4db")+
      /* Fenster, Brett und Handtuch: gleiche Abstände, eine Höhe */
      fenster(11.2,14,20,20,true)+
      lage("M38.5 28.5h18v2.6h-18Z","#fffaf2",1.2)+r(40.15,20.5,4,8,"#46a873",1.2)+r(46.15,22.5,3.6,6,"#ffb23e",1.2)+r(51.65,19,3.2,9.5,"#e98a5b",1.2)+
      strich("M62.5 14.5h22.6","#c79a5e",1.8)+lage("M66.8 14.5h14v17q-3.5 2-7 0t-7 0Z","#ff9d7a",1.3)+r(66.8,25.5,14,2.2,"#fffaf2")+
      /* Armatur */
      strich("M80 52V42q0-4-4-4h-3q-3 0-3 3v2","#7f8fa3",3)+strich("M80 52V42q0-4-4-4h-3q-3 0-3 3v2","#c3cedb",1.2);
  },
  /* Wanne: vorn offen, man sieht das Wasser stehen (das Wasser selbst ist ein eigenes Element) */
  wanneHinten:function(){return '<ellipse cx="47.5" cy="85.5" rx="36" ry="3" fill="#173a55" opacity=".25"/>'+p("M13 53h69v7q0 20-20 20H33q-20 0-20-20Z","#e4eef4");},
  wanneVorn:function(){return '<path d="M13 53h69v7q0 20-20 20H33q-20 0-20-20Z" fill="none" stroke="#fffdf8" stroke-width="4.2"/>'+strich("M9 53h77","#fffdf8",4.6)+strich("M10 55.8h75","#2b1830",1,' opacity=".14"')+p("M26 81l-3 6h5l2-5ZM69 81l3 6h-5l-2-5Z","#d9a441");},
  gas:function(){
    var z="",i,rippen="";for(var y=0;y<9;y++)for(var x=0;x<(y%2?6:5);x++)z+=r(x*19-(y%2?9.5:0)+.75,(y*8.9+.9).toFixed(1),17.5,7.1,"#fff",1,' opacity=".16"');
    for(i=0;i<5;i++)rippen+=lage("M"+(3.75+i*4.2).toFixed(2)+" 53q0-2 1.6-2t1.6 2v20q0 2-1.6 2t-1.6-2Z","#fffaf2",.9);
    return z+r(0,80,95,11,"#a5674b")+r(0,80,95,1.8,"#c98d70")+
      /* links Fenster über Heizkörper, rechts Uhr über Kohleneimer, in der Mitte der Ofen */
      fenster(6.25,16,15,20)+rippen+strich("M3.5 78h20.5","#c3b1a3",1.4)+
      k(81.25,27.3,9.2,"#2b1830",' opacity=".16"')+k(81.25,26,9.2,"#a5642c")+k(81.25,26,7.3,"#fffaf2")+strich("M81.25 20.3v1M81.25 30.7v1M75.55 26h1M85.95 26h1","#8a6a55",.8)+
      '<g class="hx-uhr">'+strich("M81.25 26v-3.3","#3b2740",1.3,' class="hx-std"')+strich("M81.25 26v-5","#3b2740",.9,' class="hx-min"')+k(81.25,26,.9,"#c4532d")+'</g>'+
      /* Rohr und Ofen */
      r(43.5,0,8,30,"#3f2f46")+r(45.5,0,2,30,"#5d4966")+r(41,26,13,4,"#2f2136",1)+
      '<ellipse cx="47.5" cy="85" rx="25" ry="3" fill="#2b1830" opacity=".28"/>'+r(31.5,78,4,7,"#2f2136")+r(59.5,78,4,7,"#2f2136")+
      lage("M29.5 32q0-3 3-3h30q3 0 3 3v44q0 4-4 4h-28q-4 0-4-4Z","#4a3850",1.6)+r(27.5,28,40,4,"#35263c",1.5)+
      /* Kohleneimer */
      strich("M75.5 70.5q5.75-10 11.5 0","#5e6876",1.3)+k(78,69.5,2.6,"#35263c")+k(84.5,69.5,2.6,"#35263c")+k(81.25,68,2.9,"#46354d")+p("M74.25 70.5h14l-1.5 14h-11Z","#7c8796")+r(73.5,69.8,15.5,2.2,"#929dab",.8);
  },
  ofenTuer:function(){return r(33,38,29,30,"#1e1424",4)+'<rect x="33" y="38" width="29" height="30" rx="4" fill="none" stroke="#7a6484" stroke-width="1.8"/>';},
  ofenVorn:function(){return strich("M33 47.5h29M33 58h29","#7a6484",.9,' opacity=".55"')+k(59.5,53,1.3,"#ffcf7a")+r(34,71.5,27,3.6,"#2f2136",1.2)+strich("M38 73.3h19","#7a6484",.8);},
  regal:function(){
    var b="",f=["#c4532d","#2f8077","#ffb23e","#7a3b53","#fffaf2","#1a9fd8","#e98a5b","#46a873"],n=0;
    [16,38,60].forEach(function(y,j){for(var x=10;x<48;){var w=3+((n*7)%3),h=12+((n*5)%5);b+=r(x,y+17-h,w,h,f[(n*3+j)%8],.6);x+=w+.8;n++;}});
    /* Regal und Sessel: gleicher Abstand zu beiden Wänden, Fenster genau über dem Sessel */
    return r(0,79,95,12,"#8c6b4f")+r(0,79,95,1.8,"#b08f70")+lage("M6 12h46v66H6Z","#a5642c",1.6)+r(9,14,40,19,"#6f3f17")+r(9,36,40,19,"#6f3f17")+r(9,58,40,18,"#6f3f17")+b+
      fenster(63,16,20,24)+'<ellipse cx="73" cy="85" rx="17" ry="2.6" fill="#2b1830" opacity=".2"/>'+lage("M60 56q0-5 5-5h16q5 0 5 5v12H60Z","#7a3b53",1.4)+lage("M57 64q4-2 6 2v5h20v-5q2-4 6-2v14q0 3-3 3H60q-3 0-3-3Z","#96506b",1.3)+r(60.5,80,2.5,4,"#6b3f1c")+r(83,80,2.5,4,"#6b3f1c");
  },
  flur:function(){
    return r(0,0,95,64,"#f4e3cd")+r(0,64,95,35,"#e3c5a1")+r(0,62.5,95,2.5,"#fffaf2")+strich("M9.17 66v33M18.33 66v33M76.67 66v33M85.83 66v33","#d2b089",1)+
      /* links Garderobe über Stiefeln */
      strich("M4 24h19.5","#a5642c",2.2)+k(8.75,26,1.3,"#a5642c")+k(18.75,26,1.3,"#a5642c")+
      lage("M5.75 27q3-2 6 0l2 8-1 17h-8l-1-17Z","#1a7fae",1.2)+strich("M8.75 30v21","#14648a",.8)+strich("M18.75 27q-2 8 0 14t-.5 12","#c4532d",3)+
      p("M6 86.5h4.4v6.3q3 .2 3 2.8V97H6ZM15 86.5h4.4v6.3q3 .2 3 2.8V97H15Z","#5b3d33")+strich("M6.5 88.6h3.4M15.5 88.6h3.4","#8a6250",1)+
      /* rechts Spiegel über Schirmständer */
      '<ellipse cx="81.25" cy="38.2" rx="8.6" ry="13" fill="#2b1830" opacity=".16"/><ellipse cx="81.25" cy="37" rx="8.6" ry="13" fill="#a5642c"/><ellipse cx="81.25" cy="37" rx="6.8" ry="11.2" fill="#cfe3ea"/>'+strich("M78 41l5-9M81 43.5l3.5-6.3","#fff",1.1,' opacity=".8"')+
      strich("M79.25 85V72q0-3-2.5-3","#2f8077",1.6)+strich("M83.5 85V69.5","#ffb23e",1.6)+p("M76 84h10.5l-1 13h-8.5Z","#7a3b53")+r(75.5,83.5,11.5,2,"#96506b",.8)+
      /* Lampe über der Tür */
      strich("M47.5 0v9","#3b2740",1.1)+lage("M42 14q0-5 5.5-5t5.5 5Z","#fffaf2",1.1)+
      /* Tür mit Briefschlitz */
      p("M27.5 99V46q0-18 20-18t20 18v53Z","#fffaf2")+p("M27.5 99V46q0-18 20-18t20 18v53Z","#2b1830",' opacity=".16" transform="translate(0 2)"')+p("M30.5 99V47q0-16 17-16t17 16v52Z","#a5642c")+
      p("M34.5 55V48q0-12.5 13-12.5T60.5 48v7Z","#ffe3a8",' class="hx-tuerfenster"')+strich("M47.5 36v19","#8a4f1f",1.6)+r(34.5,60,11,33,"#955622",1)+r(49.5,60,11,33,"#955622",1)+r(42,66,11,3.2,"#e3c07a",1.2)+r(44,67.2,7,.9,"#5b3512")+k(60.9,66,1.7,"#ffd27a");
  }
};
function laubkrone(){
  /* Baum neben dem Haus: drei Lagen Laub, im Winter kahl mit Schnee */
  return '<g class="hx-laub">'+lage("M330 288q-17-2-17-20 0-15 14-20 3-20 23-20t23 19q15 5 14 21-1 19-18 20Z","var(--hx-l3)",3)+lage("M336 278q-13-3-12-16 1-12 13-14 3-14 16-14t16 14q11 4 10 15-1 13-13 15Z","var(--hx-l2)",2.4)+lage("M344 262q-8-2-7-10 1-8 9-9 3-8 11-7 8 1 9 9 7 3 5 10-2 7-9 7Z","var(--hx-l1)",2)+'</g>';
}
function dachHaut(){
  var z="",i,y;
  for(y=0;y<4;y++){var hb=30+y*28,ny=100+y*19;for(i=-Math.floor(hb/11)-1;i<=Math.floor(hb/11);i++){var x=200+i*11+(y%2?5.5:0);if(Math.abs(x-200)<=hb-5.5)z+="M"+(x-5.5)+" "+ny+"q5.5 7 11 0";}}
  return strich(z,"#8f3517",1.2,' opacity=".34"');
}
var DACH="M66 171q-6 0-2-5l128-92q8-6 16 0l128 92q4 5-2 5Z";
/* die Schneekante ist links und rechts gleich */
function schneeDach(){return "M66 171q-6 0-2-5l128-92q8-6 16 0l128 92q4 5-2 5q-11.17 1.33-22.33-5.33q-11.17 6.33-22.33-5.33q-11.17 3.33-22.33-5.33q-11.17 9.34-22.33-5.33q-11.17 4.33-22.33-5.33q-11.17 8.34-22.33-5.33q-11.17 13.66-22.33 5.33q-11.17 9.66-22.33 5.33q-11.17 14.66-22.33 5.33q-11.17 8.66-22.33 5.33q-11.17 11.66-22.33 5.33q-11.17 6.67-22.33 5.33Z";}
function weltSvg(pl){
  var inv={};Object.keys(pl).forEach(function(c){inv[pl[c]]=c;});
  var wand={strom:"#ffc65c",wasser:"#cbe9f6",gas:"#fbd3c2",regal:"#dbe6cd"};
  function zi(z){var c=inv[z]||"regal";var m=MOEBEL[c]();return raum(z,c==="regal"?"regal-"+z:c,wand[c],c==="regal"&&z!=="b"?'<g transform="translate(95 0) scale(-1 1)">'+m+'</g>':m);}
  var h="M92 172h216v204H92Z",busch=lage("M312 377q-6-16 9-19 4-12 16-7 12-4 14 8 10 6 4 18Z","var(--hx-busch)",2)+'<g class="hx-schnee">'+p("M322 357q4-11 15-6 12-4 14 8-7-4-14 0-7-5-15-2Z","#fff")+'</g>';
  return '<svg class="hx-welt-svg" width="400" height="440" viewBox="0 0 400 440" aria-hidden="true" focusable="false">'+
    '<defs><filter id="hxweich" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.6"/></filter><filter id="hxweich2" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="6"/></filter></defs>'+
    /* Boden bis weit über den Rand – die Bühne ist am Rechner breiter als die Welt */
    p("M-900 390Q-500 366-160 379T120 371 420 377 760 368 1300 384V1200H-900Z","var(--hx-gd)")+p("M-900 390Q-500 366-160 379T120 371 420 377 760 368 1300 384V389Q900 372 560 380T200 376-160 384-900 396Z","#fff",' opacity=".09"')+
    '<g class="hx-schnee">'+p("M-900 390Q-500 366-160 379T120 371 420 377 760 368 1300 384V1200H-900Z","var(--hx-schnee)")+p("M-900 402Q-500 378-160 391T120 384 420 390 760 380 1300 396V1200H-900Z","#8fa3c9",' opacity=".16"')+'</g>'+
    /* Weg von der Tür */
    p("M230.5 376h42q8 24 34 46t60 84H186q20-60 38-84t18-46Z","var(--hx-weg)")+
    '<ellipse cx="200" cy="378" rx="128" ry="7" fill="#120a1c" opacity=".34" filter="url(#hxweich2)"/>'+
    /* Baum und Büsche */
    r(346,280,8,96,"#6b4630",2)+strich("M350 304l-15-17-9-3M335 287l-2-13M350 294l14-18 10-3M364 276l-1-14M349 314l14-9M350 286l-2-24-7-10M348 264l8-12M350 316l-16-7","#6b4630",3.2)+laubkrone()+
    '<g class="hx-schnee">'+strich("M326 282l9 3 13 14M365 274l-13 16M373 271l-7 2M362 304l-11 7M341 250l5 8M334 307l13 5","#fff",2)+'</g>'+
    '<g transform="translate(62.4 75.4) scale(.8)">'+busch+'</g><g transform="translate(337.6 75.4) scale(-.8 .8)">'+busch+'</g>'+
    /* Dachboden: sichtbar, wenn das Dach angehoben ist */
    '<g class="hx-boden">'+lage("M100 172v-22h200v22Z","#7b4a35",0)+r(100,150,200,3,"#96604a")+strich("M130 153v19M165 153v19M200 153v19M235 153v19M270 153v19","#5f3626",1.2)+
      lage("M106 152h30v20h-30Z","#d9a441",1.5)+r(119,152,4,20,"#b9822b")+lage("M150.5 157h20v15h-20Z","#c98d56",1.2)+r(158.5,157,4,15,"#a8713e")+
      /* das Album lehnt an der Wand */
      '<g transform="rotate(-6 200 172)">'+lage("M186.5 140h27v32h-27Z","#2f5cbb",1.8)+r(186.5,140,4,32,"#244790")+r(195.5,148,13,8,"#fffaf2",1)+'</g>'+
      lage("M228 160h26v12h-26Z","#96506b",1.3)+strich("M234 160v-5h14v5","#6e3a4f",1.6)+lage("M268 158h26v14h-26Z","#2f8077",1.3)+r(266,155,30,5,"#3a9a8f",1.5)+r(279,155,4,17,"#fffaf2")+'</g>'+
    /* Haus */
    p(h,"var(--hx-wand)")+p("M92 172h9v204h-9ZM299 172h9v204h-9Z","#2b1830",' opacity=".05"')+p("M92 172h216v5H92Z","#2b1830",' opacity=".2"')+
    zi("a")+zi("b")+zi("c")+raum("d","flur","#f4e3cd",MOEBEL.flur(),false)+
    r(88,373,224,4,"#8d7b74",1.5)+r(228.5,372,46,5,"#b7a49a",1.5)+r(234.5,370.5,34,2.6,"#7a5a3a",1)+
    '</svg>';
}
function dachSvg(){
  return '<svg class="hx-dach-svg" width="400" height="440" viewBox="0 0 400 440" aria-hidden="true" focusable="false">'+
    r(250,84,19,48,"#8a5145")+r(250,84,5,48,"#a3685a")+r(247,80,25,7,"#6f3d33",1.5)+'<g class="hx-schnee">'+p("M246 81q0-5 6-5h15q6 0 6 5Z","var(--hx-dsch)")+'</g>'+
    p(DACH,"#7e2f16",' transform="translate(0 4)"')+p(DACH,"#c4532d")+
    /* helle Oberkante und dunkler Überstand */
    strich("M66 168l128-91.5q6-4.4 12 0L334 168","#dd7549",3.2)+dachHaut()+p("M64 166h272q3 5-2 5H66q-5 0-2-5Z","#9c3d1c")+
    '<g class="hx-schnee">'+p(schneeDach(),"#2b1830",' opacity=".14" transform="translate(0 2.5)"')+p(schneeDach(),"var(--hx-dsch)")+'</g>'+
    '<g class="hx-dachfenster">'+k(200,130,15,"#2b1830",' opacity=".16" transform="translate(0 2)"')+k(200,130,15,"#fffaf2")+k(200,130,11.5,"var(--hx-df)")+strich("M200 118.5v23M188.5 130h23","#fffaf2",2)+'</g></svg>';
}
/* Lichterkette am Dach (Dezember, kleine Überraschung) */
function kette(){
  var f=["#ffd27a","#ff8d80","#7ddcff","#8fe3b0"],o="",i,x,y;
  for(i=0;i<15;i++){x=72.6+i*18.2;y=174.6+(i%2?1:0);o+=k(x.toFixed(1),y,2.5,f[i%4],' class="hx-lk'+(i%2)+'"');}
  return '<svg class="hx-kette" width="400" height="440" viewBox="0 0 400 440" aria-hidden="true">'+strich("M63.5 171"+Array.from({length:15},function(_,j){return "q9.1 "+(j%2?5:3)+" 18.2 0";}).join(""),"#3b2740",.9)+o+'</svg>';
}
/* Postgelb, weil Rot am Dach und Grün in der Landschaft schon vergeben sind; der helle Rand hebt ihn zu jeder Tageszeit ab */
function kasten(){
  var form="M8 47V25Q8 9 22 9H44Q58 9 58 25V47Z";
  return '<svg width="54" height="78" viewBox="0 0 64 92.4" aria-hidden="true"><ellipse cx="32.5" cy="88.5" rx="16" ry="3" fill="#2b1830" opacity=".3"/>'+
    r(28,44,9,45,"#6b4630",1.5)+r(28,44,3,45,"#8f6447",1.5)+
    '<g class="hx-fahne">'+r(50.5,2,3.2,28,"#fffaf2",1.6)+p("M53.7 2.500h15.500l-4.200 5.200 4.200 5.200H53.7Z","#d8442a")+'</g>'+
    '<path d="'+form+'" fill="#2b1830" opacity=".2" transform="translate(0 3)" stroke="#2b1830" stroke-width="4" stroke-linejoin="round"/>'+
    '<path d="'+form+'" fill="#f4ab1d" stroke="#fffaf2" stroke-width="4.500" stroke-linejoin="round" paint-order="stroke"/>'+
    p("M8 47V25Q8 9 21 9T34 25V47Z","#ffcf4d")+p("M8 42.500h50V47H8Z","#8a4a08",' opacity=".22"')+
    r(13,28,16,3.6,"#6b3a0c",1.8)+
    /* Umschlag auf der Seite: daran erkennt man ihn auch klein */
    r(37,23.500,18,13,"#fffaf2",1.6)+strich("M38.300 25.300l7.700 6 7.700-6","#8a4a08",1.800)+
    '<g class="hx-schnee">'+p("M9.500 18Q12 5.500 22 5.500H44Q54 5.500 56.500 18q-4 1.500-8-2.500-5 3.500-10 0-5.500 3.500-10.500 0-5 4-9.500 1-4 2.500-9 1.500Z","var(--hx-dsch)")+'</g></svg>';
}
function katze(schlaeft){
  return schlaeft?'<svg width="26" height="14" viewBox="0 0 26 14" aria-hidden="true">'+p("M3 13q-3-9 8-10 12-1 13 8 0 2-2 2Z","#35263c")+p("M4 8L3 3l4 2 4-2 1 5q0 4-4 4T4 8Z","#46354d")+strich("M23 11q3-3-1-6","#35263c",2)+strich("M5.5 8.5h1.5M9 8.5h1.5","#ffcf7a",.8)+'</svg>'
    :'<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">'+p("M7 23q-2-9 3-13 7-1 8 6 1 5-1 7Z","#1b1426")+p("M4 10L3 3l4 2.5L11 3l0 7q0 3-3.5 3T4 10Z","#1b1426")+strich("M17 21q6-1 4-8","#1b1426",2.2)+k(6,8.5,.8,"#ffd27a")+k(9,8.5,.8,"#ffd27a")+'</svg>';
}
function wolke(kl2){return '<svg class="hx-wolke '+kl2+'" viewBox="0 0 120 52" aria-hidden="true"><path d="M20 50Q4 48 6 36t16-12Q26 6 44 8q12 1 17 11 8-8 20-5 12 3 13 14 18 0 20 11 0 11-14 11Z" fill="#2b1830" opacity=".1" transform="translate(0 2.5)"/><path d="M20 48Q4 46 6 34t16-12Q26 4 44 6q12 1 17 11 8-8 20-5 12 3 13 14 18 0 20 11 0 11-14 11Z" fill="var(--hx-wolke)"/></svg>';}
/* Hügel in zwei Tiefen */
function huegel(){
  var h1="M-900 280C-820 280 -710 248 -620 248C-530 248 -410 288 -320 288C-230 288 -105 240 -25 240C55 240 140 300 200 300C260 300 345 240 425 240C505 240 630 288 720 288C810 288 930 248 1020 248C1110 248 1220 280 1300 280V1200H-900Z",h2="M-900 350C-820 350 -660 312 -560 312C-460 312 -320 344 -230 344C-140 344 -25 318 35 318C95 318 150 345 200 345C250 345 305 318 365 318C425 318 540 344 630 344C720 344 860 312 960 312C1060 312 1220 350 1300 350V1200H-900Z";
  return '<svg class="hx-h1" width="400" height="440" viewBox="0 0 400 440" aria-hidden="true">'+p(h1,"var(--hx-h1)")+
      '<g fill="var(--hx-h1d)">'+[[27,253],[13,249],[-57,245],[-73,247],[-129,258],[359,253],[373,249],[443,245],[459,247],[515,258]].map(function(q){return '<path d="M'+q[0]+' '+q[1]+'l7-24 7 24Z"/>';}).join("")+'</g></svg>'+
    '<svg class="hx-h2" width="400" height="440" viewBox="0 0 400 440" aria-hidden="true">'+p(h2,"#2b1830",' opacity=".12" transform="translate(0 -3)"')+p(h2,"var(--hx-h2)")+
      '<g class="hx-schnee"><clipPath id="hxh2"><path d="'+h2+'"/></clipPath><path d="'+h2+'" clip-path="url(#hxh2)" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="22"/></g></svg>';
}

/* ================= 3. Bühne und Kamera ================= */
var HX={an:false,blick:"haus",cat:null,dach:false,papier:null,lade:{},licht:{},cats:[],hoehe:0,breite:0,erst:true,feier:0,reise:null,spiel:null,ton:0};
var bild=null,buehne=null,welt=null;
/* Element in Welt-Einheiten, gerechnet ab der Ecke eines Zimmers */
function ding(z,x,y,w,h,klasse,inhalt,tag,mehr){
  var q=z?ZIMMER[z]:{x:0,y:0};tag=tag||"div";
  return '<'+tag+' class="'+klasse+'" style="left:'+(q.x+x)+'px;top:'+(q.y+y)+'px;width:'+w+'px;height:'+h+'px"'+(mehr||"")+'>'+(inhalt||"")+'</'+tag+'>';
}
function svg(w,h,inhalt,kl2){return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true"'+(kl2?' class="'+kl2+'"':"")+'>'+inhalt+'</svg>';}
/* bewegliche Teile je Zimmer */
var LEBEN={
  strom:function(z){return ding(z,-16.5,6,128,92,"hx-schein hx-s-strom")+ding(z,0,0,95,40,"hx-teil",svg(95,40,MOEBEL.stromLampe()))+ding(z,40.5,24,14,10,"hx-birne");},
  wasser:function(z){
    var w="";for(var i=0;i<7;i++)w+="q7-4.500 14 0t14 0";
    return ding(z,0,0,95,91,"hx-teil",svg(95,91,MOEBEL.wanneHinten()))+
      ding(z,15,51,65,28,"hx-becken",'<div class="hx-stand"><svg class="hx-welle" width="196" height="40" viewBox="0 0 196 40" aria-hidden="true"><path d="M0 5'+w+'V40H0Z" fill="#7fd0f2"/></svg><svg class="hx-welle hx-w2" width="196" height="40" viewBox="0 0 196 40" aria-hidden="true"><path d="M0 7'+w+'V40H0Z" fill="#1a9fd8"/></svg><button class="hx-ente" type="button" data-h="ente" tabindex="-1" aria-hidden="true">'+svg(16,14,p("M2 8q0 5 6 5t6-6q0-1-2 0-2 .6-3-1Z","#ffcf3f")+k(6,4.400,3.300,"#ffcf3f")+p("M2.900 4.800H0l2.900 1.600Z","#f2762e")+k(5,3.800,.6,"#2b1830"))+'</button></div>')+
      ding(z,0,0,95,91,"hx-teil",svg(95,91,MOEBEL.wanneVorn()))+ding(z,68.500,43,3,5,"hx-tropfen");},
  gas:function(z){return ding(z,-2.5,18,100,74,"hx-schein hx-s-gas")+ding(z,0,0,95,91,"hx-teil",svg(95,91,MOEBEL.ofenTuer()))+
      ding(z,35,40,25,28,"hx-feuer",'<i class="hx-fl f1"></i><i class="hx-fl f2"></i><i class="hx-fl f3"></i>'.replace(/<i class="hx-fl (f\d)"><\/i>/g,function(_,n){var f=n==="f1"?"#ff6a2b":n==="f2"?"#ff9d3c":"#ffe08a";return '<svg class="hx-fl '+n+'" viewBox="0 0 24 30" aria-hidden="true"><path d="M13 1c7 7 10 12 10 18a11 10 0 0 1-22 0c0-5 4-7 5-12 3 2 5-1 7-6Z" fill="'+f+'"/></svg>';}))+
      ding(z,0,0,95,91,"hx-teil",svg(95,91,MOEBEL.ofenVorn()))+ding(z,1,76,26,13,"hx-katze-tag",katze(true));}
};
function szeneHtml(cats){
  var pl=plan(cats),w=weltSvg(pl);
  cats.forEach(function(c){if(LEBEN[c]&&pl[c])w+=LEBEN[c](pl[c]);});
  /* Dachboden-Zugang, Zimmer, Tür, Briefkasten: echte Knöpfe über der Zeichnung */
  cats.forEach(function(c){var z=pl[c],q=ZIMMER[z];if(z)w+='<a class="hx-tuer" href="#/verlauf?cat='+c+'" data-zi="'+c+'" style="left:'+q.x+'px;top:'+q.y+'px;width:'+q.w+'px;height:'+q.h+'px"><span class="sr"></span></a>';});
  w+='<button class="hx-kasten" type="button" data-h="post" style="left:17px;top:303px;width:54px;height:78px">'+kasten()+'<span class="hx-kzahl" hidden></span></button>';
  w+='<div class="hx-rauch" aria-hidden="true"><i></i><i></i><i></i></div>';
  w+='<div class="hx-dach">'+dachSvg()+kette()+'<span class="hx-katze-nacht">'+katze(false)+'</span><button class="hx-dachknopf" type="button" data-h="dach" aria-expanded="false" aria-label="Dach anheben: Beträge und Jahresalbum"></button></div>';
  return '<div class="hx-himmel"></div><div class="hx-sterne"></div><div class="hx-raketen" aria-hidden="true"><i></i><i></i><i></i></div><div class="hx-gestirn"></div>'+wolke("w1")+wolke("w2")+wolke("w3")+
    '<div class="hx-fall hx-fern"></div><div class="hx-ebene hx-land1"></div><div class="hx-ebene hx-land2"></div><div class="hx-fall hx-nah"></div>'+
    '<div class="hx-ebene hx-welt">'+w+'</div><div class="hx-vorn" aria-hidden="true">'+vordergrund()+'</div>';
}
/* Gräser und Blätter am unteren Rand: ganz vorn, bewegen sich am stärksten */
function vordergrund(){
  return '<svg class="hx-vl" viewBox="0 0 160 90" aria-hidden="true">'+p("M0 90V46q14-6 20 10 4-22 18-22-2 14-8 22 12-10 22-4-6 12-16 16 12 0 14 22Z","var(--hx-v2)")+p("M0 90V66q22-8 34 6 12-6 24 0 16 4 22 18Z","var(--hx-v1)")+'<g class="hx-blume">'+k(24,50,4,"#fffaf2")+k(24,50,1.700,"#ffb23e")+k(52,60,3.400,"#ff9d7a")+k(52,60,1.400,"#fffaf2")+'</g></svg>'+
    '<svg class="hx-vr" viewBox="0 0 160 90" aria-hidden="true">'+p("M160 90V38q-16-4-22 14-4-20-20-18 4 12 10 20-14-8-22 0 8 10 18 12-14 2-14 24Z","var(--hx-v2)")+p("M160 90V62q-20-8-32 8-14-8-26 2-14 4-20 18Z","var(--hx-v1)")+'<g class="hx-blume">'+k(132,48,3.800,"#fffaf2")+k(132,48,1.600,"#ffb23e")+k(108,64,3.200,"#c9b3ff")+k(108,64,1.300,"#fffaf2")+'</g></svg>';
}
function buehneBauen(cats){
  HX.cats=cats.slice();
  bild.innerHTML=szeneHtml(cats);
  var h=document.createElement("div");h.innerHTML=huegel();
  bild.querySelector(".hx-land1").appendChild(h.firstChild);bild.querySelector(".hx-land2").appendChild(h.firstChild);
  welt=bild.querySelector(".hx-welt");
}

/* ---- Kamera ---- */
function hoeheFuer(blick){
  var vh=HX.vh||window.innerHeight,w=HX.vw||window.innerWidth,o=HX.oben||0;
  if(breit())return vh;
  if(blick==="haus")return Math.round(kl(vh*.545,290,Math.max(430,w*.92)))+o;
  if(blick==="zimmer")return Math.round(kl(vh*.36,210,Math.max(330,w*.6)))+o;
  if(blick==="ablesen")return Math.round(kl(vh*.255,136,Math.max(250,w*.42)))+o;
  if(blick==="album")return Math.round(kl(vh*.26,160,260))+o;
  return Math.round(kl(vh*.15,96,140))+o;
}
var FOKUS={strom:.43,wasser:.60,gas:.58};
/* Bildausschnitt → {s: Maßstab, x, y: Verschiebung}. Haus, Zimmer, Dachboden, von fern. */
function ausschnitt(blick,W,H){
  var o=HX.oben||0,pc=breit(),fl=flach(),unten=fl?72:pc?112:40,kopf=o+(fl?20:pc?76:58),s,cx=200,cy;
  if(blick==="zimmer"||blick==="ablesen"){
    var z=plan(HX.cats)[HX.cat]||"a",q=ZIMMER[z];
    if(blick==="zimmer"||pc){s=Math.min(W/(q.w+(pc?34:22)),(H-kopf-unten+4)/(q.h+3));s=Math.min(s,pc?4.6:3.6);return {s:s,x:W/2-(q.x+q.w/2)*s,y:kopf+(H-kopf-unten+4)/2-(q.y+q.h/2)*s};}
    s=Math.min(W/(q.w+26),3.4);return {s:s,x:W/2-(q.x+q.w/2)*s,y:(o+H-28)/2-(q.y+q.h*(FOKUS[HX.cat]||.5))*s};
  }
  if(blick==="album"){s=Math.min(W/210,pc?3:2.3);return {s:s,x:W/2-200*s,y:(pc?H*.5:H-34)-166*s};}
  if(blick==="fern"&&!pc){s=kl((H-o-42)/312,.24,.6);return {s:s,x:W/2-200*s,y:H-34-BODEN*s};}
  /* ganzes Haus samt Briefkasten und Baum */
  s=Math.min(W/372,(H-kopf-unten)/310);s=kl(s,.55,2.3);
  if(HX.dach){s=Math.min(s,W/300);return {s:s,x:W/2-200*s,y:H*(pc?.62:.74)-150*s};}
  return {s:s,x:W/2-200*s,y:H-unten-BODEN*s};
}
function transf(a){return "translate("+a.x.toFixed(2)+"px,"+a.y.toFixed(2)+"px) scale("+a.s.toFixed(4)+")";}
function misch(a,b,f){return {s:a.s+(b.s-a.s)*f,x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f};}
function kameraSetzen(sofort){
  if(!welt)return;
  var W=buehne.clientWidth-(breit()?30:0),H=hoeheFuer(HX.blick),dachMerk=HX.dach;
  HX.hoehe=H;HX.breite=W;
  if(sofort)bild.classList.add("hx-sofort");
  var ziel=ausschnitt(HX.blick,W,H);HX.dach=false;var ruhe=ausschnitt("haus",W,hoeheFuer("haus"));HX.dach=dachMerk;
  /* Fernes bewegt sich weniger als das Haus – daher die Tiefe beim Hineingehen */
  var dy=H-hoeheFuer("haus");ruhe.y+=HX.blick==="haus"?0:dy;
  bild.style.height=Math.max(H,breit()?0:hoeheFuer("haus"))+"px";
  welt.style.transform=transf(ziel);
  bild.querySelector(".hx-land2").style.transform=transf(HX.blick==="fern"?misch(ruhe,ziel,.8):misch(ruhe,ziel,.34));
  bild.querySelector(".hx-land1").style.transform=transf(HX.blick==="fern"?misch(ruhe,ziel,.6):misch(ruhe,ziel,.16));
  bild.querySelector(".hx-vorn").style.top=(H-(breit()?0:26))+"px";
  buehne.style.setProperty("--bh",H+"px");
  document.documentElement.style.setProperty("--hx-bh",H+"px");
  /* Dach: gerade so weit nach oben, dass die Zettel darunter Platz haben */
  var zettel=buehne.querySelector(".hx-zettel"),dh=0;
  if(zettel){var kante=ziel.y+150*ziel.s;zettel.style.bottom=(H-kante+4)+"px";dh=(zettel.offsetHeight+14)/ziel.s;}
  welt.querySelector(".hx-dach").style.transform=HX.dach?"translate(0,"+(-dh-19).toFixed(1)+"px)":HX.blick==="album"?"translate(30px,-150px) rotate(9deg)":"none";
  HX.massstab=ziel.s;
  if(sofort){void bild.offsetWidth;requestAnimationFrame(function(){requestAnimationFrame(function(){if(bild)bild.classList.remove("hx-sofort");});});}
}
/* Licht je Zimmer: 0 = fast aus, 0,6 = wie üblich, 1 = viel verbraucht */
function lichtSetzen(o){
  Object.keys(o).forEach(function(c){HX.licht[c]=o[c];if(bild)bild.style.setProperty("--l-"+c,kl(o[c],0,1.15).toFixed(3));});
}
function stimmungSetzen(){
  if(!bild)return;
  var st=HX.stimmungFest||stimmung(),jz=HX.jzFest||jahreszeit(monatHeute()),d=document.documentElement,alt=d.getAttribute("data-hxst"),t=A.todayISO().slice(5);
  d.setAttribute("data-hxst",st);buehne.setAttribute("data-jz",jz);
  buehne.classList.toggle("hx-extras",extras());
  buehne.classList.toggle("hx-advent",extras()&&t>="12-01"&&t<="12-31");
  buehne.classList.toggle("hx-silvester",extras()&&(t==="12-31"||t==="01-01"));
  var u=new Date();bild.style.setProperty("--hx-std",(u.getHours()%12*30+u.getMinutes()/2)+"deg");bild.style.setProperty("--hx-min",u.getMinutes()*6+"deg");
  if(HX.reise===null)fensterZeit(jz);
  if(alt!==st)A.applyTheme(A.themeWahl()==="auto"?st==="nacht":A.themeWahl()==="dark");
}
function fensterZeit(jz){if(buehne)buehne.setAttribute("data-fz",jz);}
/* heller oder dunkler Himmel – für die Schrift der Statusleiste */
function himmelDunkel(){return (HX.stimmungFest||stimmung())==="nacht";}

/* Tiefe: Rechner folgt der Maus, Handy dem Scrollen */
var tiefeT=null;
function tiefe(px,py){
  if(!bild||ruhig()||tiefeT)return;
  tiefeT=requestAnimationFrame(function(){tiefeT=null;if(!bild)return;bild.style.setProperty("--px",px.toFixed(3));bild.style.setProperty("--py",py.toFixed(3));});
}

/* ================= 4. Seiten ================= */
/* Zustand eines Bereichs: letzter Monat gegen denselben Monat im Vorjahr (Verbrauch) */
function zustand(cat,key){
  var m=A.rowsByKey(cat),ks=Object.keys(m).filter(function(x){return isFinite(m[x].verbrauch);}).sort();
  if(!ks.length)return null;
  var kk=key&&m[key]?key:ks[ks.length-1],z=m[kk],v=m[A.keyAdd(kk,-12)],vj=v&&isFinite(v.verbrauch)&&v.verbrauch>0?v.verbrauch:null;
  /* 8.1.0: Erklärt das Wetter den Verbrauch, zählt der Vergleich bei gleichem Wetter */
  var w=vj?A.vorjahr(cat,kk):null;
  return {key:kk,row:z,vj:vj,proz:w?w.proz:vj?Math.round((z.verbrauch-vj)/vj*100):null,wetter:!!(w&&w.wetter)};
}
function lichtVon(proz){return proz==null?.55:kl(.62+proz/100*1.25,.16,1.1);}
function vergleich(z,cat){
  var vj=A.monthName(A.keyAdd(z.key,-12)),was=cat?CATS[cat].label+" ":"";
  if(z.proz==null)return A.monthName(z.key)+", noch ohne Vorjahr";
  if(Math.abs(z.proz)<2)return (z.wetter?"Bei gleichem Wetter so viel ":"So viel ")+was+"wie im "+vj;
  return (z.wetter?"Bei gleichem Wetter ":"")+Math.abs(z.proz)+"\u00a0% "+(z.proz>0?"mehr ":"weniger ")+was+"als im "+vj;
}
function trend(proz,wetter){
  if(proz==null)return "";
  var g=Math.abs(proz)<2;
  return '<span class="hx-tr '+(g?"":proz>0?"mehr":"wen")+'" title="gegenüber dem Vorjahr'+(wetter?", bei gleichem Wetter":"")+'">'+(g?"± ":ic(proz>0?"trendUp":"trendDown",14))+Math.abs(proz)+' %</span>';
}
function betrag(n,kls){return '<b class="num '+(n>=0?"pos-t":"neg-t")+(kls?" "+kls:"")+'">'+signed(n)+'</b>';}
/* höchstens drei Hinweise, das Dringendste zuerst (8.1.0) */
function briefe(){return A.wichtigeHinweise();}
function pruefend(x){return x.s.group==="pruefen";}
function brief(s){return A.sugCard(s).replace(/href="#\/verlauf\?cat=(\w+)"/g,'href="#/verlauf?cat=$1&amp;lade=monate"');}
function knopfKopf(){
  var mehrere=A.HOUSEHOLDS.length>1,name=A.activeHouseholdName()||"AllTrack";
  return (mehrere?'<button class="hx-chip" type="button" data-a="hh-pick" aria-label="Haushalt wählen, jetzt '+esc(name)+'">':'<span class="hx-chip">')+ic("house",17)+'<span class="hx-cn">'+esc(name)+'</span>'+(mehrere?ic("down",15)+'</button>':'</span>')+
    '<span class="hx-luft"></span>'+A.zuAllHomeLink().replace('class="zuah"','class="hx-chip hx-ah"');
}
function zimmerKopf(cat){
  var cats=A.householdCats();
  return '<a class="hx-chip hx-weg" href="#/start">'+A.icZurueck()+'Haus</a><span class="hx-luft"></span>'+
    (cats.length>1?'<nav class="hx-zw-nav" aria-label="Zimmer">'+cats.map(function(c){return '<a class="hx-rund'+(c===cat?" an":"")+'" href="#/verlauf?cat='+c+'"'+(c===cat?' aria-current="page"':"")+' aria-label="'+CATS[c].label+'" title="'+CATS[c].label+'" style="--c:var(--'+c+')">'+ic(c,20)+'</a>';}).join("")+'</nav>':"");
}

/* ---- Haus ---- */
function seiteHaus(){
  var oben=A.appKarten(),cats=A.householdCats(),pg=A.prognoseGesamt(),tot=A.totalSaldo(),out="";
  var rows=cats.some(function(c){return A.catRows(c).length>0;});
  var gz=merk("vt_haus_gesehen")?"":'<section class="hx-gruss"><span class="hx-gi">'+ic("house",22)+'</span><div><b>Das Haus-Design ist an</b><span>Tippe auf ein Zimmer oder aufs Dach.</span></div><div class="hx-gk"><button class="btn sm" type="button" data-h="gesehen">Alles klar</button><button class="btn sm soft" type="button" data-a="haus-klassisch">Zurück zum bisherigen</button></div></section>';
  /* Prognose groß, Saldo klein: Der Saldo allein ist im Herbst zu hoch und im Frühjahr zu niedrig */
  var dachK='<button class="hx-saldo" type="button" data-h="dach"><span>Saldo heute</span>'+(rows?betrag(tot):'<b class="num">–</b>')+ic("right",16)+'</button>';
  if(pg){
    var w=wetterArt(pg.summe),namen=pg.fehlt?pg.fcs.map(function(f){return CATS[f.cat].label;}).join(" + "):"";
    out+='<section class="hx-prog"><button class="hx-pk" type="button" data-h="wetter" aria-label="Wettervorhersage: rund '+A.rundEur(pg.summe)+' zur Abrechnung"><span class="lbl">Prognose zur Abrechnung'+(namen?" "+namen:"")+'</span>'+
      '<span class="big num '+(pg.summe>=0?"pos-t":"neg-t")+'"><small>rund </small>'+A.rundEur(pg.summe)+'</span><span class="hx-wt w-'+w+'">'+wetterBild(w)+'<span>'+WETTER_TEXT[w]+(A.prognoseSpanne(pg)?'<small class="num">'+A.prognoseSpanne(pg)+'</small>':"")+'</span></span></button>'+dachK+'</section>';
  }else out+='<section class="hx-prog ohne"><button class="hx-pk" type="button" data-h="dach"><span class="lbl">Saldo heute</span><span class="big num '+(!rows?"":tot>=0?"pos-t":"neg-t")+'">'+(rows?signed(tot):"–")+'</span><span class="hx-wt">'+(rows?(tot>=0?"Guthaben":"Nachzahlung"):"Erste Auswertung nach der nächsten Ablesung")+'</span></button></section>';
  var due=A.dueOrFresh(),du;
  if(due.length)du='<a class="hx-faellig" href="#/ablesen"><span class="dots">'+due.map(function(c){return A.catBadge(c);}).join("")+'</span><span class="dt"><b>'+due.length+' Zähler fällig</b><small>'+(A.readingsDue().length?"für "+A.monthName(A.billKey(A.todayISO())):"Startwert eintragen")+'</small></span><span class="go">Ablesen'+ic("arrow",17)+'</span></a>';
  else du='<div class="hx-erledigt">'+ic("check",18)+'<span>Alles abgelesen</span><small>wieder ab '+deDate(A.naechsteAblesung())+'</small></div>';
  var br=briefe(),wichtig=br.filter(function(b){return b.r<=2;})[0],post="";
  if(wichtig)post='<div class="hx-brief sugs'+(pruefend(wichtig)?" pruef":"")+'">'+brief(wichtig.s)+'</div>';
  if(br.length>(wichtig?1:0))post+='<button class="hx-mehrpost" type="button" data-h="post">'+briefBild()+(wichtig?(br.length-1)+(br.length===2?" weiterer Brief":" weitere Briefe"):br.length+(br.length===1?" Brief":" Briefe"))+' im Kasten'+ic("right",16)+'</button>';
  var liste='<section class="hx-karte hx-liste">'+cats.map(function(c){
    var z=zustand(c);
    if(!z)return '<a class="hx-zeile" href="#/verlauf?cat='+c+'">'+A.catBadge(c)+'<span class="hx-zt"><b>'+CATS[c].label+'</b><small>Noch keine Auswertung</small></span>'+ic("right",18)+'</a>';
    var ziel=A.householdZiel(c),p100=ziel?Math.round(z.row.verbrauch/ziel*100):null;
    return '<a class="hx-zeile" href="#/verlauf?cat='+c+'">'+A.catBadge(c)+'<span class="hx-zt"><b>'+CATS[c].label+'</b><small>'+A.mShort(z.key)+' · '+fmtVerb(c,z.row.verbrauch)+' '+CATS[c].billUnit+(p100!=null?' · <span class="'+(p100>100?"neg-t":"pos-t")+'">Ziel '+p100+' %</span>':"")+'</small></span>'+
      '<span class="hx-zv"><b class="num">'+(isFinite(z.row.gesamtkosten)?eur(z.row.gesamtkosten):"–")+'</b>'+trend(z.proz,z.wetter)+'</span></a>';
  }).join("")+'</section>';
  return '<h1 class="sr">Haus</h1><div class="hx-spalten"><div>'+gz+oben+out+du+post+'</div><div>'+liste+heizKarte()+letzteAbrechnung()+'</div></div>';
}
/* Heizen (8.1.0): Strom und Gas zusammen und was gerade günstiger ist */
function heizKarte(){
  var h=A.heizen();if(!h)return "";
  return '<button class="hx-karte hx-heiz" type="button" data-h="heizen"><span class="hx-hk"><b>Heizen</b><small>letzte 12 Monate</small><b class="num">'+glatt(h.strom+h.gas)+'</b></span>'+heizBalken(h)+
    (h.jetzt?'<span class="hx-hu">'+heizUrteil(h)+ic("right",16)+'</span>':"")+'</button>';
}
function glatt(n){return A.zf(n,0,0)+"\u00a0€";}   /* gerechnet, nicht abgelesen: ohne Cent */
function heizBalken(h){
  var p=h.strom/(h.strom+h.gas)*100;
  return '<span class="hx-hb" aria-hidden="true"><i style="width:'+p.toFixed(1)+'%;--c:var(--strom)"></i><i style="--c:var(--gas)"></i></span>'+
    '<span class="hx-hl"><span>'+ic("strom",15)+'Strom <b class="num">'+glatt(h.strom)+'</b></span><span>'+ic("gas",15)+'Gas <b class="num">'+glatt(h.gas)+'</b></span></span>';
}
var HEIZ_ART={gas:"Mit Gas",strom:"Mit Strom",gleich:""};
function heizGeld(x){return A.rundEur(x.jahr).slice(1);}
function heizUrteil(h){
  var j=h.jetzt,d=h.dann;
  if(j.art==="gleich")return '<span><b>Strom und Gas kosten gerade gleich viel</b>'+(d&&d.art!=="gleich"?'<small>Ab '+deDate(d.ab)+' spart '+(d.art==="gas"?"Gas":"Strom")+' rund '+heizGeld(d)+' im Jahr</small>':"")+'</span>';
  return '<span><b>'+(j.art==="gas"?"Gas":"Strom")+' ist gerade günstiger</b><small>'+(j.jahr>=20?"Spart rund "+heizGeld(j)+" im Jahr":"")+(d?(j.jahr>=20?", ab ":"Ab ")+deDate(d.ab)+(d.art===j.art?" rund "+heizGeld(d):d.art==="gleich"?" gleich teuer":" ist "+(d.art==="gas"?"Gas":"Strom")+" günstiger"):"")+'</small></span>';
}
function heizBlatt(){
  var h=A.heizen();if(!h)return;
  function ct(n){return A.zf(n*100,1,1)+"\u00a0ct";}
  function reihe(t,x){return '<tr><th scope="row">'+t+'</th><td class="num'+(x.art==="strom"?" best":"")+'">'+ct(x.strom)+'</td><td class="num'+(x.art==="gas"?" best":"")+'">'+ct(x.gas)+'</td></tr>';}
  A.openSheet('<h3>Heizen mit Strom oder Gas</h3><div class="hx-hs"><p class="hx-hz">'+A.mShort(h.von)+' bis '+A.mShort(h.bis)+'</p><b class="big num">'+glatt(h.strom+h.gas)+'</b>'+heizBalken(h)+
    (h.jetzt?'<table class="hx-ht"><thead><tr><th scope="col">Eine kWh Wärme kostet</th><th scope="col">Strom</th><th scope="col">Gas</th></tr></thead><tbody>'+reihe("heute",h.jetzt)+(h.dann?reihe("ab "+deDate(h.dann.ab),h.dann):"")+'</tbody></table>':"")+
    '<ul class="hx-hq"><li>Beim Strom zählt nur, was mit der Kälte steigt: '+fmtVerb("strom",Math.round(h.kwh/10)*10)+' kWh. Gas zählt ganz, mit Kochen und Grundpreis.</li>'+
    (h.ersatz?'<li>1 kWh Strom ersetzt bei euch '+A.zf(h.ersatz,1,1)+' kWh Gas, gemessen vor und nach dem Umstieg.</li>':"")+'<li>Wetter: Deutscher Wetterdienst</li></ul></div>');
}
function letzteAbrechnung(){
  var l=A.SETTLEMENTS.slice().sort(function(a,b){return a.period_to<b.period_to?1:-1;})[0];if(!l)return "";
  return '<a class="hx-fuss" href="#/abrechnung?id='+esc(l.id)+'">'+ic("check",16)+'<span>Letzte Abrechnung '+(CATS[l.category]?CATS[l.category].label+" ":"")+'bis '+deDate(l.period_to)+'</span>'+(l.ergebnis!=null&&isFinite(Number(l.ergebnis))?betrag(Number(l.ergebnis)):"")+'</a>';
}
function leeresHaus(){return '<div class="card empty"><div class="ei">'+ic("sparkles",28)+'</div><h1 style="font-size:var(--fs5)">Noch keine Daten in diesem Haushalt</h1><p>In drei kurzen Schritten ist alles eingerichtet.</p><a class="btn" href="#/einrichtung" data-a="setup-start">Einrichtung starten</a></div>';}
function wetterBild(w){
  var s=k(8,8,4.6,"#ffc53d")+strich("M8 .9v1.600M8 13.500v1.600M.9 8h1.600M13.500 8h1.600M3 3l1.100 1.100M11.900 11.900l1.100 1.100M3 13l1.100-1.100M11.900 4.100L13 3","#ffc53d",1.500),c=function(f){return p("M5 14.500q-3.500 0-3.500-3t3.200-3.200Q5.500 5 9 5t4.200 3.400Q19 8.600 19 11.600t-3.200 2.900Z",f);};
  return svg(20,20,w==="klar"?'<g transform="translate(2 2)">'+s+'</g>':w==="knapp"?'<g transform="translate(6 -1) scale(.8)">'+s+'</g><g transform="translate(0 2)">'+c("#aebccb")+'</g>':c("#8894a8")+strich("M6 17l-1 2M10.500 17l-1 2M15 17l-1 2","#4c9fd8",1.700),"hx-wb");
}
function briefBild(){return svg(22,18,r(1,2,20,14,"#f3dcc2",2)+p("M1 4q0-2 2-2h16q2 0 2 2l-10 7Z","#e3bf9b")+k(11,10,2.600,"#d8552f"),"hx-bb");}

/* ---- Unter dem Dach: Beträge je Bereich und das Jahresalbum ---- */
function dachZettel(){
  var out="",n=0;
  A.householdCats().forEach(function(c){
    var si=A.saldoInfo(c),t=si&&si.tariff,ab=A.abschlagForDate(c,A.todayISO());
    out+='<a class="hx-zet" href="#/vertraege?cat='+c+'" style="--n:'+(n++)+'">'+A.catBadge(c,true)+'<span class="hx-zt"><b>'+CATS[c].label+(t?' <i>'+esc(t.anbieter||"Tarif")+'</i>':"")+'</b><small>'+(ab!=null?eur(ab)+" Abschlag":t?"kein Abschlag":"kein laufender Tarif")+'</small></span>'+(si&&si.rows.length?betrag(si.saldo):'<b class="num">–</b>')+'</a>';
    A.alteSalden(c).forEach(function(a){out+='<button class="hx-zet alt" type="button" data-a="schluss" data-cat="'+c+'" data-d="'+a.ende+'" style="--n:'+(n++)+'">'+A.catBadge(c,true)+'<span class="hx-zt"><b>Schlussrechnung offen</b><small>'+esc(a.anbieter)+' · bis '+deDate(a.ende)+'</small></span>'+betrag(a.saldo)+'</button>';});
  });
  return '<div class="hx-zs">'+out+'</div><a class="hx-zet album" href="#/album" style="--n:'+n+'">'+albumBild()+'<span class="hx-zt"><b>Jahresalbum</b></span>'+ic("right",17)+'</a>';
}
function albumBild(){return svg(26,26,'<g transform="rotate(-6 13 13)">'+r(4,3,18,20,"#2f5cbb",2.400)+r(4,3,3.400,20,"#24468f",1.500)+r(10,7,9,5.500,"#fffaf2",1)+'</g>',"hx-ab");}

/* ---- Zimmer ---- */
var LADEN=[["monate","Monate"],["vertrag","Vertrag"],["abr","Abrechnungen"],["dok","Dokumente"]];
function seiteZimmer(cat){
  var c=CATS[cat],z=zustand(cat),items=A.chartData(cat),VL=A.VL,out;
  out='<div class="hx-zimmerkopf"><h1>'+c.label+'</h1><p id="hxSatz">'+(z?vergleich(z,cat):A.STATE[cat].tariffs.length?"Noch keine Auswertung":"Noch kein Tarif")+'</p></div>';
  var si=A.saldoInfo(cat),fc=null;if(si)try{fc=A.nextBillForecast(cat);}catch(e){}
  if(si&&(si.rows.length||fc))out+='<div class="hx-paar"><div><span>Saldo '+(si.kind==="abrechnung"?"seit Abrechnung":"heute")+'</span>'+betrag(si.saldo)+(fc&&A.prognoseSpanne(fc)?'<small>'+(si.saldo>=0?"Guthaben":"Nachzahlung")+'</small>':"")+'</div><div><span>'+(fc?"Prognose "+A.mShort(fc.endKey):"Prognose")+'</span>'+
    (fc?'<b class="num '+(fc.proj>=0?"pos-t":"neg-t")+'">'+A.rundEur(fc.proj)+'</b>'+(A.prognoseSpanne(fc)?'<small class="num">'+A.prognoseSpanne(fc).replace(/^je nach \S+ /,"")+'</small>':""):'<b class="num mut-t">noch offen</b>')+'</div></div>';
  var links=items?reiseHtml(cat,items):'<section class="hx-karte hx-leer"><p>Nach der zweiten Ablesung erscheinen hier Verbrauch und Kosten.</p>'+(A.STATE[cat].tariffs.length?'<a class="btn" href="#/ablesen?cat='+cat+'">'+c.label+' ablesen</a>':"")+'</section>';
  return '<div class="hx-spalten zimmer"><div>'+out+links+'</div><div>'+kommode(cat)+'</div></div><input type="file" id="vtFile" accept="application/pdf,image/*" hidden>';
}
function ladeOffen(cat){return HX.lade[cat]||null;}
function kommode(cat){
  return '<section class="hx-kommode" aria-label="Kommode">'+LADEN.map(function(l){
    var offen=ladeOffen(cat)===l[0],a=ladeAussen(cat,l[0]);
    return '<div class="hx-lade'+(offen?" offen":"")+'" id="hxl_'+l[0]+'"><button class="hx-front" type="button" data-h="lade" data-v="'+l[0]+'" data-cat="'+cat+'" aria-expanded="'+offen+'" aria-controls="hxf_'+l[0]+'"><span class="hx-lt"><b>'+l[1]+'</b><small>'+a.t+'</small></span>'+(a.b||"")+'<i class="hx-griff"></i></button>'+
      '<div class="hx-fach" id="hxf_'+l[0]+'">'+(offen?'<div class="hx-inhalt">'+ladeInnen(cat,l[0])+'</div>':"")+'</div></div>';
  }).join("")+'</section>';
}
/* das Wichtigste steht außen auf der Schublade */
function ladeAussen(cat,was){
  if(was==="monate"){var z=zustand(cat);return z?{t:A.monthName(z.key),b:isFinite(z.row.differenz)?betrag(z.row.differenz):""}:{t:"noch leer"};}
  if(was==="vertrag"){var t=A.tariffForDate(cat,A.todayISO()),ab=A.abschlagForDate(cat,A.todayISO()),n=A.dataChecks(cat).length;
    return t?{t:esc(t.anbieter||"Tarif")+(ab!=null?" · "+eur(ab)+" im Monat":""),b:n?'<span class="hx-pkt" title="Bitte prüfen">'+n+'</span>':""}:{t:"noch kein Tarif",b:'<span class="hx-pkt">!</span>'};}
  if(was==="abr"){var s=A.settlementsFor(cat)[0],o=A.alteSalden(cat).length;return {t:o?(o===1?"1 Schlussrechnung":o+" Schlussrechnungen")+" offen":s?"zuletzt bis "+deDate(s.period_to):"noch keine",b:s&&!o&&s.ergebnis!=null&&isFinite(Number(s.ergebnis))?betrag(Number(s.ergebnis)):""};}
  var d=A.docsFor(cat).length;return {t:d?d+(d===1?" Dokument":" Dokumente"):"noch leer"};
}
function ladeInnen(cat,was){
  var VL=A.VL,o;
  if(was==="monate"){
    if(!A.catRows(cat).length&&!A.STATE[cat].readings.length)return '<p class="hx-nix">Noch keine Ablesung.</p>';
    return '<div class="seg wide" role="group" aria-label="Ansicht"><button class="'+(VL.view==="monate"?"on":"")+'" data-a="vl-view" data-v="monate">Monate</button><button class="'+(VL.view==="jahre"?"on":"")+'" data-a="vl-view" data-v="jahre">Jahresvergleich</button></div>'+(VL.view==="jahre"?A.yearCompare(cat):A.monthList(cat));
  }
  if(was==="vertrag"){
    var v=A.vertragTeile(cat);
    return v.head+(v.t?v.grid+(v.lines?'<div class="vlines">'+v.lines+'</div>':"")+'<div class="vact"><button class="btn sm soft" data-a="vt-new-choice" data-cat="'+cat+'">Neuer Tarif</button><button class="btn sm soft" data-a="vt-ab" data-cat="'+cat+'">Abschlag</button></div>':v.leer)+v.past;
  }
  if(was==="abr"){
    o=A.alteSalden(cat).map(function(a){return '<button class="vline info" data-a="schluss" data-cat="'+cat+'" data-d="'+a.ende+'">'+ic("wallet",16)+'<span>'+esc(a.anbieter)+': Schlussrechnung offen · '+signed(a.saldo)+'</span><b>Öffnen</b></button>';}).join("")+
      A.settlementsFor(cat).map(function(s){return '<a class="vline good" href="#/abrechnung?id='+esc(s.id)+'">'+ic("check",16)+'<span>'+(s.period_from?deDate(s.period_from)+" – ":"bis ")+deDate(s.period_to)+(A.settlementErgebnisText(s)?": "+A.settlementErgebnisText(s):"")+'</span><b>'+(A.abrVonHand(s)?"Ansehen":"Bericht")+'</b></a>';}).join("");
    return (o?'<div class="vlines">'+o+'</div>':"")+'<div class="vact"><a class="btn sm" href="#/abrechnung?cat='+cat+'">Jahresabrechnung prüfen</a></div>';
  }
  var ds=A.docsFor(cat);
  return (ds.length?'<div class="drow">'+ds.slice(0,6).map(A.docChip).join("")+'</div>':"")+
    '<div class="vact"><button class="btn sm" data-a="da-start" data-cat="'+cat+'">'+ic("sparkles",16)+' Dokument hochladen</button>'+(ds.length?'<button class="btn sm soft" data-a="vt-docs" data-cat="'+cat+'">Alle verwalten</button>':"")+'</div>';
}

/* ---- Zeitreise: mit dem Finger über die Monate; Zimmer, Licht und Fenster reisen mit ---- */
function reiseWahl(cat,items){
  var VL=A.VL;
  if(VL.sel==null||VL.sel<0||VL.sel>=items.length||VL.selCat!==cat||VL.selPeriod!==VL.period){var li=-1;items.forEach(function(it,i){if(!it.fc&&it.v!=null)li=i;});VL.sel=li<0?0:li;VL.selCat=cat;VL.selPeriod=VL.period;}
  return VL.sel;
}
function letzterMonat(items){var l=-1;items.forEach(function(it,i){if(!it.fc&&it.v!=null)l=i;});return l;}
function reiseHtml(cat,items){
  var VL=A.VL,sel=reiseWahl(cat,items),mx=1,kosten=VL.metric==="kosten";
  items.forEach(function(it){[it.v,it.prev,kosten?it.ab:null].forEach(function(x){if(x!=null&&x>mx)mx=x;});});mx*=1.04;
  var h=function(v){return kl(v/mx*100,0,100).toFixed(2);};
  var bars=items.map(function(it,i){
    return '<span class="hx-bk'+(i===sel?" an":"")+(it.fc?" fc":"")+(it.syn?" syn":"")+'" data-i="'+i+'"><span class="hx-bs">'+
      (it.v!=null?'<i class="v" style="height:'+h(it.v)+'%"></i>':"")+(it.prev!=null?'<i class="vj" style="bottom:'+h(it.prev)+'%"></i>':"")+(kosten&&it.ab!=null?'<i class="ab" style="bottom:'+h(it.ab)+'%"></i>':"")+
      '</span><em><b>'+A.MN[Number(it.key.slice(5,7))-1]+'</b><i>'+A.MN[Number(it.key.slice(5,7))-1].charAt(0)+'</i></em></span>';}).join("");
  var jahre=A.yearsOf(cat);
  return '<section class="hx-karte hx-reise" style="--c:var(--'+cat+')" data-cat="'+cat+'"><div class="hx-rk"><div class="seg" role="group" aria-label="Kennzahl"><button class="'+(kosten?"on":"")+'" data-a="vl-metric" data-v="kosten">Kosten</button><button class="'+(kosten?"":"on")+'" data-a="vl-metric" data-v="verbrauch">Verbrauch</button></div>'+
    '<span class="hx-luft"></span><select class="sel" data-vl-period aria-label="Zeitraum"><option value="12"'+(VL.period==="12"?" selected":"")+'>1 Jahr</option>'+jahre.map(function(y){return '<option value="'+y+'"'+(VL.period===y?" selected":"")+'>'+y+'</option>';}).join("")+'</select>'+
    '<button class="hx-spiel" type="button" data-h="spiel" aria-label="Zeitreise abspielen">'+spielBild(false)+'</button></div>'+
    '<div class="hx-info" id="hxInfo" aria-live="off">'+reiseInfo(cat,items[sel])+'</div>'+
    '<div class="hx-balken" id="hxBalken" role="slider" tabindex="0" aria-label="Monat" aria-valuemin="0" aria-valuemax="'+(items.length-1)+'" aria-valuenow="'+sel+'" aria-valuetext="'+esc(reiseText(cat,items[sel]))+'">'+bars+'</div>'+
    '<div class="hx-legende"><span><i class="l1"></i>'+(kosten?"Kosten":"Verbrauch")+'</span><span><i class="l2"></i>Vorjahr</span>'+(kosten?'<span><i class="l3"></i>Abschlag</span>':"")+(VL.period==="12"?'<span><i class="l4"></i>Prognose</span>':"")+'</div></section>';
}
function spielBild(an){return '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">'+(an?'<path d="M4 3h3v10H4ZM9 3h3v10H9Z" fill="currentColor"/>':'<path d="M4.500 2.600q0-1 .9-.5l8 5q.8.5 0 1l-8 5q-.9.5-.9-.5Z" fill="currentColor"/>')+'</svg>';}
function wertText(cat,v){return v==null?"–":A.VL.metric==="kosten"?eur(v):fmtVerb(cat,v)+" "+CATS[cat].billUnit;}
function reiseText(cat,it){return A.monthName(it.key)+": "+wertText(cat,it.v)+(it.fc?" Prognose":it.syn?" geschätzt":"")+(it.prev!=null?", Vorjahr "+wertText(cat,it.prev):"");}
function reiseInfo(cat,it){
  var d=it.v!=null&&it.prev?Math.round((it.v-it.prev)/it.prev*100):null;
  return '<div><span class="mo">'+A.monthName(it.key)+(it.fc?' <i>Prognose</i>':it.syn?' <i>geschätzt</i>':"")+'</span><b class="num">'+wertText(cat,it.v)+'</b></div><div class="re"><span>Vorjahr <span class="num">'+wertText(cat,it.prev)+'</span></span>'+(d!=null?trend(d):"")+(A.VL.metric==="kosten"&&it.ab!=null?'<span>Abschlag <span class="num">'+eur(it.ab)+'</span></span>':"")+'</div>';
}
/* Auswahl ohne Neuzeichnen: Balken, Text, Licht und Fenster */
function reisen(i,sanft){
  var b=$("#hxBalken"),rk=b&&b.closest(".hx-reise");if(!b)return;
  var cat=rk.getAttribute("data-cat"),items=A.chartData(cat);if(!items)return;
  i=kl(i,0,items.length-1);if(i===A.VL.sel&&!sanft)return;
  A.VL.sel=i;var it=items[i],l=letzterMonat(items);
  [].forEach.call(b.children,function(x,n){x.classList.toggle("an",n===i);});
  $("#hxInfo").innerHTML=reiseInfo(cat,it);b.setAttribute("aria-valuenow",i);b.setAttribute("aria-valuetext",reiseText(cat,it));
  HX.reise=i===l?null:i;zimmerLicht(cat,items);
  fuehle(6);
}
function zimmerLicht(cat,items){
  var it=HX.reise!=null&&items?items[HX.reise]:null,z=zustand(cat),satz=$("#hxSatz");
  if(!it){buehne.classList.remove("hx-reist");fensterZeit(HX.jzFest||jahreszeit(monatHeute()));var o={};o[cat]=lichtVon(z?z.proz:null);lichtSetzen(o);if(satz&&z)satz.textContent=vergleich(z,cat);return;}
  var m=A.rowsByKey(cat),rw=m[it.key],vj=m[A.keyAdd(it.key,-12)],v=rw?rw.verbrauch:null,o2={},proz=null;
  if(it.fc){var f=A.forecastRows(cat,3).filter(function(x){return A.billKey(x.reading.datum)===it.key;})[0];v=f?f.verbrauch:null;}
  var wv=!it.fc&&rw?A.vorjahr(cat,it.key):null;
  if(wv)proz=wv.proz;else if(v!=null&&isFinite(v)&&vj&&vj.verbrauch>0)proz=Math.round((v-vj.verbrauch)/vj.verbrauch*100);
  /* ohne Vorjahr zählt der Durchschnitt der Reihe – das Zimmer soll sich auch dann regen */
  if(proz==null&&v!=null){var vs=Object.keys(m).map(function(x){return m[x].verbrauch;}).filter(isFinite),av=vs.reduce(function(s,x){return s+x;},0)/(vs.length||1);o2[cat]=lichtVon(av?kl((v/av-1)*60,-40,40):null);}
  else o2[cat]=v==null?.1:lichtVon(proz);
  lichtSetzen(o2);buehne.classList.add("hx-reist");fensterZeit(jahreszeit(Number(it.key.slice(5,7))));
  if(satz)satz.textContent=it.fc?"Prognose für "+A.monthName(it.key):v==null?"Keine Ablesung im "+A.monthName(it.key):vergleich({key:it.key,proz:proz,wetter:!!(wv&&wv.wetter)},cat);
}
function spielen(){
  if(HX.spiel){clearInterval(HX.spiel);HX.spiel=null;spielKnopf(false);return;}
  var b=$("#hxBalken");if(!b)return;
  var n=b.children.length,items=A.chartData(b.closest(".hx-reise").getAttribute("data-cat")),i=0,ziel=letzterMonat(items);
  while(i<n-1&&items[i].v==null)i++;
  spielKnopf(true);reisen(i,true);
  HX.spiel=setInterval(function(){i++;if(!$("#hxBalken")||i>=n){clearInterval(HX.spiel);HX.spiel=null;spielKnopf(false);if($("#hxBalken"))reisen(ziel,true);return;}reisen(i,true);},360);
}
function spielKnopf(an){var s=$(".hx-spiel");if(s){s.innerHTML=spielBild(an);s.setAttribute("aria-label",an?"Zeitreise anhalten":"Zeitreise abspielen");}}

/* ================= 5. Zählwerk ================= */
/* Jede Stelle ist eine Walze mit drei Ziffernsätzen; der Wert v steht als ganze Zahl samt Nachkommastellen. */
var ZW={};
function zwDaten(cat){
  var F=A.FLOW,iso=F.iso,last=A.lastReadingBefore(cat,iso),e=A.smartOn("ablesen")?A.expectedMeter(cat,iso):null,dez=CATS[cat].valDec,f=Math.pow(10,dez),v=F.v[cat];
  var start=v.mc?0:e?e.value:last?last.zaehlerstand:0;
  return {dez:dez,f:f,last:last,e:v.mc?null:e,start:Math.round(start*f)};
}
function zwWert(cat){var v=A.FLOW.v[cat],d=zwDaten(cat),n=v.z.trim()?A.parseMeterVal(cat,v.z):NaN;return {d:d,blass:!v.z.trim(),n:isFinite(n)&&n>=0?Math.round(n*d.f):d.start,ok:isFinite(n)};}
function zwText(cat,n){var d=CATS[cat].valDec,s=String(Math.max(0,Math.round(n)));if(!d)return s;while(s.length<=d)s="0"+s;return s.slice(0,-d)+","+s.slice(-d);}
function zwStellen(cat,n){var d=zwDaten(cat),g=Math.max(n,d.start,d.last?Math.round(d.last.zaehlerstand*d.f*1.02):0);return Math.max(5+d.dez,String(Math.floor(g)).length);}
function zaehlwerk(cat){
  var w=zwWert(cat),st=Math.min(12,zwStellen(cat,w.n)),out="",band="";
  for(var j=0;j<30;j++)band+="<i>"+j%10+"</i>";
  for(var i=st-1;i>=0;i--){
    out+='<span class="hx-rad'+(i<w.d.dez?" rot":"")+'" data-i="'+i+'" role="spinbutton" tabindex="0" aria-label="'+(i<w.d.dez?(w.d.dez-i)+". Nachkommastelle":"Stelle "+A.zf(Math.pow(10,i-w.d.dez),0,0))+'" aria-valuemin="0" aria-valuemax="9" aria-valuenow="'+Math.floor(w.n/Math.pow(10,i))%10+'"><span class="hx-band">'+band+'</span></span>';
    if(w.d.dez&&i===w.d.dez)out+='<span class="hx-komma">,</span>';
  }
  var v=A.FLOW.v[cat],tipp=breit()||v.tippen;
  return '<div class="hx-zw'+(w.blass?" blass":"")+(st>7?" eng":"")+'" id="hxZw" data-cat="'+cat+'"><div class="hx-platte"><div class="hx-raeder" role="group" aria-label="Zählwerk '+CATS[cat].label+'">'+out+'</div><span class="hx-eh">'+CATS[cat].unit+'</span></div>'+
    '<div class="hx-zk">'+(tipp?'<label class="minp"><span class="sr">Zählerstand '+CATS[cat].label+'</span><input data-mz="'+cat+'" value="'+esc(v.z)+'" inputmode="decimal" autocomplete="off" enterkeyhint="next" placeholder="Stand eintippen"><span class="u">'+CATS[cat].unit+'</span></label>'
      :'<button type="button" class="btn soft" data-h="tippen">'+ic("pencil",18)+' Tippen</button>')+
    '<button type="button" class="'+(tipp?"camb":"btn soft")+'" data-a="flow-cam" data-cat="'+cat+'" aria-label="Zähler fotografieren, die KI liest die Zahl"'+(v.cam?" disabled":"")+'>'+(v.cam?'<span class="spin"></span>'+(tipp?"":" Liest …"):ic("camera",tipp?24:18)+(tipp?"":" Foto"))+(tipp?'<span class="ki">KI</span>':"")+'</button>'+
    '<input type="file" accept="image/*" capture="environment" hidden data-photo="'+cat+'"></div></div>';
}
function zwHoehe(z){var i=z.querySelector(".hx-band i");return i?i.offsetHeight:44;}
/* Walzen stellen: ohne Rollen (Aufbau) oder mit – dann auf dem kürzesten Weg */
function zwStelle(z,cat,n,rollen){
  var h=zwHoehe(z),alt=ZW[cat],raeder=z.querySelectorAll(".hx-rad");
  [].forEach.call(raeder,function(rd){
    var i=Number(rd.getAttribute("data-i")),zi=Math.floor(n/Math.pow(10,i))%10,b=rd.firstChild,von=alt!=null?Math.floor(alt/Math.pow(10,i))%10:zi,d=((zi-von)%10+10)%10;if(d>5)d-=10;
    rd.setAttribute("aria-valuenow",zi);
    b.style.transition="none";
    if(!rollen||ruhig()||!d){b.style.transform="translateY("+(-(10+zi)*h)+"px)";return;}
    b.style.transform="translateY("+(-(10+von)*h)+"px)";void b.offsetHeight;
    b.style.transition="transform "+(260+Math.min(5,Math.abs(d))*40)+"ms cubic-bezier(.3,1.35,.5,1)";b.style.transform="translateY("+(-(10+von+d)*h)+"px)";
  });
  ZW[cat]=n;
}
/* neuer Wert aus Walze, Tastatur oder Foto */
function zwSetze(cat,n,quelle){
  var F=A.FLOW,v=F&&F.v[cat],z=$("#hxZw");if(!v)return;
  n=Math.max(0,Math.round(n));
  if(quelle!=="tippen"){v.z=zwText(cat,n);v.ai=null;delete F.err[cat];var inp=z&&z.querySelector("[data-mz]");if(inp)inp.value=v.z;}
  if(z){
    if(zwStellen(cat,n)>z.querySelectorAll(".hx-rad").length&&quelle!=="tippen"){A.render();return;}
    zwStelle(z,cat,n,true);
  }
  A.refreshHint(cat);zwLage(cat);
}
/* blass oder gesetzt, Kosten, Licht im Zimmer, Knopf */
function zwLage(cat){
  var F=A.FLOW,z=$("#hxZw");if(!F||F.done||!F.v[cat])return;
  var w=zwWert(cat),v=F.v[cat],iso=F.iso;
  if(z)z.classList.toggle("blass",w.blass);
  var kn=$("#hxSpeichern");if(kn&&!F.busy){var t=w.blass&&w.d.e?"Stimmt genau":F.i<F.cats.length-1?"Speichern & weiter":"Speichern";if(kn.getAttribute("data-t")!==t){kn.setAttribute("data-t",t);kn.innerHTML=(w.blass&&w.d.e?ic("check",18)+" ":"")+esc(t)+(w.blass&&w.d.e?"":" "+ic("arrow",18));}}
  var ko=$("#hxKosten"),L={},stand=w.n/w.d.f,licht=.5,txt="";
  if(w.d.last&&!v.mc){
    var dv=stand-w.d.last.zaehlerstand;
    if(dv<0)licht=.03;
    else if(w.d.e&&w.d.e.delta>0)licht=kl(.62+(dv/w.d.e.delta-1)*.8,.12,1.12);
    var eins=A.billIndex(iso)-A.billIndex(w.d.last.datum)===1,c=dv>=0&&eins?A.compute(cat,iso,stand):null;
    if(c&&isFinite(c.gesamtkosten)&&c.gesamtkosten!=null)txt='<b class="num">≈ '+eur(c.gesamtkosten)+'</b>'+(isFinite(c.differenz)&&c.differenz!=null?'<span class="'+(c.differenz>=0?"pos-t":"neg-t")+'"><span class="num">'+eur(Math.abs(c.differenz))+'</span> '+(c.differenz>=0?"unter":"über")+' dem Abschlag</span>':"");
  }
  if(ko)ko.innerHTML=txt;
  L[cat]=licht;lichtSetzen(L);
}
function seiteAblesen(prm){
  var F=A.FLOW;
  if(!F||F.key!==A.flowKey(prm)){A.startFlow(prm);F=A.FLOW;ZW={};}
  if(F.done)return fertigSeite();
  if(!F.cats.length||F.mode==="all")return A.screenAblesen(prm).replace(' href="#/vertraege"',' href="#/start"').replace("Zu den Verträgen","Zum Haus");
  var cat=F.cats[F.i],v=F.v[cat],c=CATS[cat],last=A.lastReadingBefore(cat,F.iso),meter=A.householdMeter(cat),meta=[];
  if(meter)meta.push("Zähler "+esc(meter));
  if(last)meta.push("zuletzt "+fmtVal(cat,last.zaehlerstand)+" "+c.unit+" am "+deDate(last.datum));
  else if(!A.STATE[cat].readings.length)meta.push("erster Stand = Startwert");
  return '<form class="flow hx-flow" id="flowForm" novalidate>'+A.flowHead()+
    (F.allCurrent&&F.i===0?'<div class="hx-erledigt">'+ic("check",18)+'<span>Alle Zähler sind aktuell</span></div>':"")+
    '<div class="mhead">'+A.catBadge(cat)+'<div><h1>'+c.label+'</h1><div class="mmeta">'+meta.join(" · ")+'</div></div></div>'+
    zaehlwerk(cat)+A.hintEl(cat)+'<div class="hx-kosten" id="hxKosten"></div>'+
    (v.mc?'<div class="mchange"><div style="font-weight:var(--fw-title);margin-bottom:10px">Neuer Zähler eingebaut</div><label class="fld"><span>Anfangsstand des neuen Zählers ('+c.unit+')</span><input class="inp" data-msw="'+cat+'" value="'+esc(v.sw)+'" inputmode="decimal" placeholder="z. B. 0"></label>'+
        (A.IAM_ADMIN?'<label class="fld" style="margin:0"><span>Neue Zählernummer (optional)</span><input class="inp" data-mmn="'+cat+'" value="'+esc(v.mn)+'" autocomplete="off"></label>':"")+
        '<button type="button" class="linkbtn" data-a="flow-mc" data-cat="'+cat+'" style="margin-top:10px">Doch kein neuer Zähler</button></div>':"")+
    A.dateLine()+
    '<div class="factions"><button class="btn lg full" type="submit" id="hxSpeichern" data-h="genau"'+(F.busy?" disabled":"")+'>'+(F.busy?"Speichert …":"Speichern")+'</button>'+
    '<div class="frow2"><button type="button" class="linkbtn" data-a="flow-skip">Überspringen</button>'+(v.mc?"":'<button type="button" class="linkbtn" data-a="flow-mc" data-cat="'+cat+'">Neuer Zähler?</button>')+(F.cats.length>1?'<button type="button" class="linkbtn" data-a="flow-mode" data-mode="all">Alle auf einmal</button>':"")+'</div></div></form>';
}
/* nach dem Einsetzen: Walzen auf den alten Stand, dann auf den neuen rollen (Foto, neues Datum) */
function zwBereit(){
  var z=$("#hxZw");if(!z||!A.FLOW)return;
  var cat=z.getAttribute("data-cat"),w=zwWert(cat),alt=ZW[cat];
  if(alt!=null&&alt!==w.n){zwStelle(z,cat,alt,false);var h=z;setTimeout(function(){if($("#hxZw")===h){ZW[cat]=alt;zwStelle(h,cat,zwWert(cat).n,true);}},120);ZW[cat]=alt;}
  else zwStelle(z,cat,w.n,false);
  zwLage(cat);
}
/* ---- Fertig: Feier, Monatskarte, Zusammenfassung ---- */
function fertigSeite(){
  var F=A.FLOW,h=A.flowSummary();
  if(F.busy)return h;
  var g=F.saved.length?/<div class="donehero">[\s\S]*?<\/p><\/div>/.exec(h):null;
  h=h.replace("Zur Startseite","Zum Haus").replace(/<a class="btn soft full" href="#\/verlauf" data-a="flow-reset">Verlauf ansehen<\/a>/,'<a class="btn soft full" href="#/album" data-a="flow-reset">Zum Jahresalbum</a>');
  if(!g)return h;
  var key=A.billKey(F.iso),kd=kartenDaten(key),satz=/<p class="mut-t"[^>]*>([\s\S]*?)<\/p>/.exec(g[0]);
  return h.replace(g[0],'<div class="hx-fertig"><h1>Geschafft!</h1><p>'+(satz?satz[1]:"")+'</p>'+(kd?'<button class="hx-neuekarte" type="button" data-h="karte" data-v="'+key+'" aria-label="Monatskarte '+A.monthName(key)+' ansehen">'+karteSvg(kd)+'</button>':"")+'</div>');
}

/* ================= 6. Jahresalbum ================= */
function kartenDaten(key){
  var o={key:key,cats:[],kosten:0,diff:0,hatK:false};
  A.householdCats().forEach(function(c){var rw=A.rowsByKey(c)[key];if(!rw||!isFinite(rw.verbrauch))return;
    var w=A.vorjahr(c,key);o.cats.push({cat:c,row:rw,proz:w?w.proz:null,wetter:!!(w&&w.wetter)});
    if(isFinite(rw.gesamtkosten)&&rw.gesamtkosten!=null){o.kosten+=rw.gesamtkosten;o.hatK=true;}if(isFinite(rw.differenz)&&rw.differenz!=null)o.diff+=rw.differenz;});
  return o.cats.length?o:null;
}
function albumMonate(){var m={};A.householdCats().forEach(function(c){var x=A.rowsByKey(c);Object.keys(x).forEach(function(k2){if(isFinite(x[k2].verbrauch))m[k2]=1;});});return Object.keys(m).sort();}
var KF={winter:["#b9d3ea","#eef4fb","#f4f7ff","#dfe8f6"],fruehling:["#bfe6e4","#f3f6df","#a5d69a","#86c484"],sommer:["#a5dbee","#fdf3cf","#93d1a2","#6cbb84"],herbst:["#f6cda0","#fdebcf","#dd9a58","#c27a42"]};
var KATF={strom:"#f0a21c",wasser:"#1a9fd8",gas:"#ec6431"};
/* Monatskarte im Stil des App-Symbols: das Haus, darin ein Streifen je Bereich, dahinter Jahreszeit und Wetter */
function karteSvg(d){
  var mo=Number(d.key.slice(5,7)),jz=jahreszeit(mo),f=KF[jz],w=!d.hatK?"offen":d.diff>=0?"klar":d.diff>-10?"knapp":"regen",out="",id="ka"+d.key;
  out+=r(0,0,120,150,f[0])+r(0,60,120,50,f[1],0,' opacity=".55"');
  out+=w==="regen"?p("M14 34q-8 0-8-8t9-8q2-9 12-9t12 8q11 0 11 9t-9 8Z","#8d97ab")+strich("M16 40l-3 7M26 40l-3 7M36 40l-3 7","#6fa8d6",2):k(92,26,11,"#fff0b0")+k(92,26,15,"#fff0b0",' opacity=".4"')+(w==="knapp"?p("M74 36q-6 0-6-6t7-6q2-7 9-7t9 6q9 0 9 7t-7 6Z","#ffffff"):"");
  if(jz==="winter")out+=[[14,58],[40,14],[60,30],[104,56],[72,8],[110,12],[8,82]].map(function(q){return k(q[0],q[1],1.800,"#ffffff");}).join("");
  out+=p("M0 96q34-20 66-8t54-6v68H0Z",f[2])+p("M0 110q40-12 74-2t46-4v46H0Z",f[3]);
  /* Haus */
  out+='<clipPath id="'+id+'"><path d="M34 66L60 44 86 66V108Q86 111 83 111H37Q34 111 34 108Z"/></clipPath><g transform="translate(0 2.500)" opacity=".16"><path d="M26 66L60 37 94 66H86V113H34V66Z" fill="#2b1830"/></g>'+p("M34 64L60 42 86 64V108Q86 111 83 111H37Q34 111 34 108Z","#fffaf2");
  var n=d.cats.length,br=44/n;d.cats.forEach(function(c,i){var h=kl(26+(c.proz==null?0:c.proz*.35),14,40);out+='<g clip-path="url(#'+id+')"><rect x="'+(38+i*br+1.500)+'" y="'+(107-h)+'" width="'+(br-3)+'" height="'+h+'" rx="3" fill="'+KATF[c.cat]+'"/></g>';});
  out+=p("M60 34q3 0 5 2l31 25q3 3 1 5t-5 0L60 41 28 66q-3 2-5 0t1-5l31-25q2-2 5-2Z",jz==="winter"?"#ffffff":"#c4502b")+(jz==="winter"?p("M28 66q-3 2-5 0t1-5l2-1.500 4 5ZM92 66l-2-2 4-4.500 2 1.500q3 3 1 5t-5 0Z","#c4502b"):"");
  if(jz==="herbst")out+=p("M12 100q6-6 10 0-4 6-10 0ZM98 120q6-6 10 0-4 6-10 0Z","#e8792b");if(jz==="fruehling")out+=k(16,104,3,"#ffb3cd")+k(102,118,3,"#ffb3cd")+k(24,114,2.400,"#fffaf2");if(jz==="sommer")out+=k(18,106,2.600,"#fff0b0")+k(104,116,2.600,"#fff0b0");
  out+=r(0,118,120,32,"#fffaf2")+'<text x="60" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#2b1830">'+MONATE[mo-1]+'</text><text x="60" y="144" text-anchor="middle" font-size="9" font-weight="650" fill="#6a5560">'+(d.hatK?eur(d.kosten):d.key.slice(0,4))+'</text>';
  return '<svg class="hx-ka" viewBox="0 0 120 150" role="img" aria-label="'+A.monthName(d.key)+(d.hatK?", "+eur(d.kosten):"")+'">'+out+'</svg>';
}
function seiteAlbum(){
  var ms=albumMonate(),jahre={},out="";
  if(!ms.length)return '<h1 class="pt">Jahresalbum</h1><div class="card empty"><h3>Noch keine Monatskarte</h3><p>Die erste entsteht nach der zweiten Ablesung.</p><a class="btn" href="#/ablesen">Ablesen</a></div>';
  ms.forEach(function(m){(jahre[m.slice(0,4)]=jahre[m.slice(0,4)]||[]).push(m);});
  Object.keys(jahre).sort().reverse().forEach(function(y,j){
    var l=jahre[y],voll=l.length===12;
    out+='<section class="hx-jahr"><div class="sect"><span>'+y+'</span>'+(voll?'<button class="more" type="button" data-h="jahr" data-v="'+y+'">Jahresrückblick</button>':'<small>'+l.length+' von 12</small>')+'</div><div class="hx-karten">';
    for(var m=1;m<=12;m++){var key=y+"-"+String(m).padStart(2,"0");
      if(l.indexOf(key)>=0)out+='<button type="button" class="hx-kk" data-h="karte" data-v="'+key+'">'+karteSvg(kartenDaten(key))+'</button>';
      else if(key>ms[0]&&(j===0||key<ms[ms.length-1]))out+='<span class="hx-platz"><span>'+A.MN[m-1]+'</span></span>';}
    out+='</div></section>';
  });
  return '<h1 class="pt">Jahresalbum</h1>'+out;
}
function karteBlatt(key){
  var d=kartenDaten(key);if(!d)return;
  A.openSheet('<h3>'+A.monthName(key)+'</h3><div class="hx-kbl">'+karteSvg(d)+'<div class="hx-kz">'+d.cats.map(function(c){
      return '<a class="hx-zeile" href="#/verlauf?cat='+c.cat+'&amp;monat='+key+'">'+A.catBadge(c.cat,true)+'<span class="hx-zt"><b>'+CATS[c.cat].label+'</b><small>'+fmtVerb(c.cat,c.row.verbrauch)+' '+CATS[c.cat].billUnit+(c.row.synthetic?" · geschätzt":"")+'</small></span><span class="hx-zv"><b class="num">'+(isFinite(c.row.gesamtkosten)&&c.row.gesamtkosten!=null?eur(c.row.gesamtkosten):"–")+'</b>'+trend(c.proz,c.wetter)+'</span></a>';}).join("")+
    (d.hatK?'<div class="hx-summe"><span>gegenüber den Abschlägen</span>'+betrag(d.diff)+'</div>':"")+'</div></div>');
}
function jahrBlatt(y){
  var k0,ks=0,ds=0,best=null,teuer=null,z=A.householdCats().map(function(c){
    var m=A.rowsByKey(c),s=0,n=0,g=0;for(k0=1;k0<=12;k0++){var key=y+"-"+String(k0).padStart(2,"0"),a=m[key];if(a&&isFinite(a.verbrauch)){s+=a.verbrauch;n++;if(isFinite(a.gesamtkosten)&&a.gesamtkosten!=null)g+=a.gesamtkosten;}}
    return n?{c:c,s:s,g:g,p:n===12?A.vorjahrJahr(c,y):null}:null;}).filter(Boolean);
  for(k0=1;k0<=12;k0++){var d=kartenDaten(y+"-"+String(k0).padStart(2,"0"));if(!d||!d.hatK)continue;ks+=d.kosten;ds+=d.diff;if(!best||d.kosten<best.kosten)best=d;if(!teuer||d.kosten>teuer.kosten)teuer=d;}
  A.openSheet('<h3>Jahresrückblick '+y+'</h3><div class="hx-jb"><div class="hx-jz"><span>Kosten im Jahr</span><b class="num">'+eur(ks)+'</b><small>'+signed(ds)+' gegenüber den Abschlägen</small></div>'+
    (best&&teuer&&best!==teuer?'<div class="hx-jk"><figure>'+karteSvg(best)+'<figcaption>am günstigsten</figcaption></figure><figure>'+karteSvg(teuer)+'<figcaption>am teuersten</figcaption></figure></div>':"")+
    z.map(function(x){return '<div class="hx-zeile">'+A.catBadge(x.c,true)+'<span class="hx-zt"><b>'+CATS[x.c].label+'</b><small>'+fmtVerb(x.c,x.s)+' '+CATS[x.c].billUnit+'</small></span><span class="hx-zv"><b class="num">'+eur(x.g)+'</b>'+trend(x.p)+'</span></div>';}).join("")+'</div>');
}

/* ================= 7. Blätter: Briefkasten und Wettervorhersage ================= */
function postBlatt(){
  var b=briefe();
  if(!b.length){A.openSheet('<h3>Briefkasten</h3><p class="hx-nix">Keine Post.</p>'+einwurf());return;}
  HX.brief=kl(HX.brief||0,0,b.length-1);var i=HX.brief,x=b[i];
  A.openSheet('<h3>Briefkasten</h3><div class="hx-post"><div class="hx-brief sugs'+(pruefend(x)?" pruef":"")+'">'+brief(x.s)+'</div>'+
    (b.length>1?'<div class="hx-blaettern"><button class="ibtn" type="button" data-h="brief" data-v="-1" aria-label="Vorheriger Brief"'+(i?"":" disabled")+'>'+ic("right",20)+'</button><span>'+(i+1)+' von '+b.length+'</span><button class="ibtn" type="button" data-h="brief" data-v="1" aria-label="Nächster Brief"'+(i<b.length-1?"":" disabled")+'>'+ic("right",20)+'</button></div>':"")+'</div>'+einwurf());
}
function einwurf(){return '<div class="factions"><button class="btn soft full" type="button" data-a="da-start">'+ic("sparkles",18)+' Dokument einwerfen</button></div>';}
/* Was wäre, wenn: Verbrauch ab heute mehr oder weniger – das Wetter überm Haus rechnet mit */
function wetterLage(){
  var pg=A.prognoseGesamt();if(!pg)return null;
  var vk=0;
  pg.fcs.forEach(function(f){
    var rs=A.catRows(f.cat),l=rs[rs.length-1],n=l?idx(f.endKey)-idx(A.billKey(l.reading.datum)):0;if(n<=0)return;
    var si=A.saldoInfo(f.cat),ab=si&&!si.rows.length?(si.settlement?si.settlement.period_to:A.addDays(si.supplierStart,-1)):null;
    A.forecastRows(f.cat,Math.min(24,n)).forEach(function(x){if(ab&&A.billISO(x.reading.datum)<=ab)return;if(isFinite(x.verbrauchskosten))vk+=x.verbrauchskosten;});
  });
  return {summe:pg.summe,vk:vk,plus:pg.plus,winter:pg.winter};
  function idx(q){return Number(q.slice(0,4))*12+Number(q.slice(5,7));}
}
function wetterBlatt(){
  var l=wetterLage();if(!l)return;
  HX.lage=l;window.scrollTo(0,0);
  A.openSheet('<h3>Wettervorhersage</h3><div class="hx-wv"><div class="hx-wz"><span class="big num" id="hxWv"></span><span id="hxWt"></span><small class="num" id="hxWs"></small></div>'+
    (l.vk>0?'<label for="hxWr">Verbrauch ab heute <b id="hxWp"></b></label><input type="range" id="hxWr" min="-30" max="30" step="1" value="0"><div class="hx-ws"><span>−30 %</span><span>wie erwartet</span><span>+30 %</span></div><p id="hxWk"></p>':"")+'</div>');
  var s=document.querySelector(".scrim:last-of-type")||document.querySelector(".scrim");if(s)s.classList.add("hx-klar");
  wetterRechne(0);
}
function wetterRechne(x){
  var l=HX.lage,s=l.summe-l.vk*x/100,w=wetterArt(s),e=$("#hxWv");if(!e)return;
  e.textContent="rund "+A.rundEur(s);$("#hxWs").textContent=A.prognoseSpanne({summe:s,plus:l.plus,winter:l.winter});e.className="big num "+(s>=0?"pos-t":"neg-t");$("#hxWt").innerHTML=wetterBild(w)+WETTER_TEXT[w];
  var pr=$("#hxWp");if(pr)pr.textContent=x?(x>0?"+":"−")+Math.abs(x)+" %":"wie erwartet";
  var kp=$("#hxWk");if(kp){var g=l.summe/l.vk*100;kp.textContent=Math.abs(g)>=100?"":g>=0?"Bis "+Math.floor(g)+" % Mehrverbrauch bleibt es beim Guthaben.":"Ab "+Math.ceil(-g)+" % weniger Verbrauch gibt es keine Nachzahlung.";}
  buehne.setAttribute("data-w",w);
}

/* ================= 8. Zeichnen und Bedienung ================= */
/* Vibration: ganz kurz beim Drehen und Reisen, doppelt beim Speichern. In der App übers Handy-eigene Klicken (ab App 1.0.4). */
var fuehlT=0;
function fuehle(ms){
  if(merk("vt_haus_fuehlen")==="0")return;
  var n=Date.now();if(ms<20&&n-fuehlT<28)return;fuehlT=n;
  try{
    if(A.istApp()){if(A.APP&&A.APP.code>=5)window.Capacitor.Plugins.AllTrack.fuehlen({art:ms<20?"tick":"fertig"});}
    else if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(ms<20?ms:[18,60,28]);
  }catch(e){}
}
/* welche Seite zu welcher Adresse gehört; blick = Bildausschnitt der Bühne */
function seite(){
  var ro=A.route(),n=ro.name,q=ro.params,cats=A.householdCats(),b=function(blick,cat,html,o){return Object.assign({blick:blick,cat:cat,html:html,key:n+"|"+(cat||"")+"|"+(q.id||"")},o||{});};
  var laedt='<div class="hx-warten"><div class="sk" style="height:96px"></div><div class="sk" style="height:62px"></div><div class="sk" style="height:190px"></div></div>';
  if(n==="start"){
    if(A.LOADING)return b("haus",null,laedt,{leise:true});
    if(A.LOAD_FAILED)return b("haus",null,A.appKarten()+A.loadFailedNote(),{aus:true});
    A.ensureDocs(false);
    return cats.some(A.hasData)?b("haus",null,seiteHaus()):b("haus",null,A.appKarten()+leeresHaus(),{aus:true});
  }
  if(n==="verlauf"||n==="vertraege"){
    var cat=q.cat&&cats.indexOf(q.cat)>=0?q.cat:(A.VL.lastCat&&cats.indexOf(A.VL.lastCat)>=0?A.VL.lastCat:cats[0]);
    if(A.LOADING)return b("zimmer",cat,laedt,{leise:true});
    if(A.LOAD_FAILED)return b("haus",null,A.loadFailedNote(),{aus:true});
    A.VL.lastCat=cat;
    var neu=HX.adresse!==location.hash;
    if(neu){
      if(n==="vertraege")HX.lade[cat]="vertrag";else if(q.lade)HX.lade[cat]=q.lade;
      if(q.monat){A.VL.period="12";var it=A.chartData(cat)||[],gi=it.map(function(x){return x.key;}).indexOf(q.monat);
        if(gi<0&&A.yearsOf(cat).indexOf(q.monat.slice(0,4))>=0){A.VL.period=q.monat.slice(0,4);it=A.chartData(cat)||[];gi=it.map(function(x){return x.key;}).indexOf(q.monat);}
        if(gi>=0){A.VL.sel=gi;A.VL.selCat=cat;A.VL.selPeriod=A.VL.period;}}
      else if(HX.cat!==cat||HX.blick!=="zimmer")A.VL.sel=null;
    }
    A.dokumente(function(){if(HX.an&&HX.blick==="zimmer"&&!A.eingabeOffen())A.render();});
    return b("zimmer",cat,seiteZimmer(cat),{key:"zimmer|"+cat,kopf:zimmerKopf(cat),sprung:neu&&(n==="vertraege"||q.lade)?"hxl_"+HX.lade[cat]:null});
  }
  if(n==="ablesen"){
    if(A.LOADING)return b("haus",null,laedt,{leise:true});
    if(A.LOAD_FAILED)return b("haus",null,A.loadFailedNote(),{aus:true});
    var h=seiteAblesen(q),F=A.FLOW;
    if(F&&F.done)return b("haus",null,h,{key:"fertig|"+(F.busy?1:2),feier:!F.busy&&F.saved.length?F:null,leise:F.busy});
    if(!F||!F.cats.length)return b("haus",null,h);
    return b("ablesen",F.mode==="all"?F.cats[0]:F.cats[F.i],h,{key:"ablesen|"+F.mode+"|"+F.i,ohneLeiste:true,kopf:""});
  }
  if(n==="album"){if(A.LOADING)return b("album",null,laedt,{leise:true});if(A.LOAD_FAILED)return b("haus",null,A.loadFailedNote(),{aus:true});return b("album",null,seiteAlbum(),{kopf:'<a class="hx-chip hx-weg" href="#/start">'+A.icZurueck()+'Haus</a>'});}
  /* Mehr, Abrechnung, Tarif und Einrichtung: dieselben Seiten wie im bisherigen Design, nur im neuen Kleid */
  var s=n==="abrechnung"?A.screenAbrechnung(q):n==="tarif"?A.screenTarif(q):n==="einrichtung"?A.screenEinrichtung():A.screenMehr(q);
  var c2=n==="abrechnung"?(A.ABR&&A.ABR.cat||q.cat):n==="tarif"?q.cat:null;
  if(c2&&CATS[c2])s=s.replace(/(<\/svg>|‹) Verträge<\/(a|button)>/,"$1 "+CATS[c2].label+"</$2>");
  return b("fern",null,s,{key:n+"|"+(q.sub||q.id||q.cat||""),kopf:"",ohneLeiste:n==="tarif"||n==="einrichtung",form:n==="tarif"});
}
function aufbauen(root){
  root.innerHTML='<div class="hx" id="hx"><section class="hx-buehne" aria-label="Haus"><div class="hx-bild"></div><div class="hx-kopf"></div><div class="hx-zettel" hidden></div></section><main class="main hx-papier" id="main"></main><nav class="hx-leiste" aria-label="Hauptnavigation"></nav></div>';
  buehne=root.querySelector(".hx-buehne");bild=root.querySelector(".hx-bild");HX.papier=null;HX.key=null;HX.cats=null;HX.kopf=null;HX.leiste=null;HX.erst=true;HX.licht={};HX.dach=false;
}
function leiste(name){
  var n=A.LOADING||A.LOAD_FAILED?0:A.dueOrFresh().length;
  return [["start","house","Haus"],["ablesen","gauge","Ablesen"],["mehr","more","Mehr"]].map(function(x){
    var an=x[0]===name||(x[0]==="start"&&/^(verlauf|vertraege|album|abrechnung|tarif)$/.test(name));
    return '<a class="'+(x[0]==="ablesen"?"lese":"")+'" href="#/'+x[0]+'"'+(an?' aria-current="'+(x[0]===name?"page":"true")+'"':"")+'>'+ic(x[1],22)+'<span>'+x[2]+'</span>'+(x[0]==="ablesen"&&n?'<i class="zahl" aria-label="'+n+' fällig">'+n+'</i>':"")+'</a>';}).join("");
}
function schluessel(e){return e&&e.getAttribute?["data-a","data-h","data-v","data-cat","data-id","data-i","data-mz","data-msw","href","id"].map(function(n){return e.getAttribute(n)||"";}).join("|"):"";}
function zeichne(){
  var root=$("#root"),d=document.documentElement;
  if(!HX.an){HX.an=true;d.classList.add("haus");HX.papier=null;}
  if(!$("#hx")||$("#hx").parentNode!==root)aufbauen(root);
  d.classList.toggle("hx-auto",A.themeWahl()==="auto");
  stimmungSetzen();
  var s=seite(),cats=A.LOADING&&!HX.cats?A.householdCats():A.householdCats(),name=A.route().name,main=$("#main");
  var neueSeite=HX.key!==s.key,neuerBlick=HX.blick!==s.blick||HX.cat!==s.cat;
  if(neueSeite){HX.reise=null;if(HX.spiel){clearInterval(HX.spiel);HX.spiel=null;}if(HX.dach)HX.dach=false;}
  if(!A.LOADING)HX.adresse=location.hash;
  if(!HX.cats||HX.cats.join()+HX.nh!==cats.join()+A.HOUSEHOLDS.length){HX.nh=A.HOUSEHOLDS.length;buehneBauen(cats);HX.erst=true;neuerBlick=true;}
  HX.vh=window.innerHeight;HX.vw=window.innerWidth;HX.oben=messeOben();HX.warBreit=breit();
  /* 1. alte Lage merken, 2. alles einsetzen, 3. das Papier von der alten zur neuen Lage gleiten lassen */
  var vorher=!HX.erst&&neueSeite&&!breit()?main.getBoundingClientRect().top:null;
  HX.blick=s.blick;HX.cat=s.cat;
  buehne.setAttribute("data-blick",s.blick);buehne.setAttribute("data-dach",HX.dach?"auf":"zu");
  d.classList.toggle("hx-ohne",!!s.ohneLeiste);
  var kopf=s.kopf!=null?s.kopf:knopfKopf(),ke=buehne.querySelector(".hx-kopf");
  if(HX.kopf!==kopf){HX.kopf=kopf;ke.innerHTML=kopf;}
  var le=$(".hx-leiste"),lh=s.ohneLeiste?"":leiste(name);if(HX.leiste!==lh){HX.leiste=lh;le.innerHTML=lh;le.hidden=!lh;}
  main.className="main hx-papier"+(s.form?" m-form":"")+" b-"+s.blick;
  var html=(A.UPD.ready?A.updBarHtml():"")+A.netBarHtml()+s.html;
  if(HX.papier!==html||HX.papierDom!==main.innerHTML){
    var ak=main.contains(document.activeElement)?schluessel(document.activeElement):null;
    main.innerHTML=html;HX.papier=html;
    if(name==="ablesen")zwBereit();
    HX.papierDom=main.innerHTML;
    if(ak&&!neueSeite)[].some.call(main.querySelectorAll("a,button,input,select,[tabindex]"),function(e){if(schluessel(e)!==ak)return false;try{e.focus({preventScroll:true});}catch(x){}return true;});
  }
  if(neueSeite&&!HX.erst)window.scrollTo(0,0);
  zimmerDaten(s,cats);zettelZeigen();kameraSetzen(HX.erst||ruhig());
  if(neueSeite&&!HX.erst&&!ruhig()){
    if(vorher!=null){var dy=kl(vorher-main.getBoundingClientRect().top,-420,420);if(Math.abs(dy)>2)main.animate([{transform:"translateY("+dy+"px)"},{transform:"none"}],{duration:480,easing:"cubic-bezier(.3,.85,.25,1)"});}
    main.classList.remove("hx-neu");void main.offsetWidth;main.classList.add("hx-neu");
  }
  if(name==="tarif")A.tarifBereit();
  if(s.sprung)setTimeout(function(){var e=document.getElementById(s.sprung);if(e)e.scrollIntoView({block:"start",behavior:ruhig()?"auto":"smooth"});},neuerBlick?380:60);
  passend();
  if(s.feier&&HX.feier!==s.feier){HX.feier=s.feier;feiern();}
  HX.key=s.key;HX.erst=false;ruhen();
}
function messeOben(){var e=buehne.querySelector(".hx-kopf");if(!e)return 0;return parseFloat(getComputedStyle(e).getPropertyValue("padding-top"))-10||0;}
/* Licht, Wetter, Post: was auf der Bühne zu sehen ist */
function zimmerDaten(s,cats){
  var pg=null,o={};
  if(!A.LOADING&&!A.LOAD_FAILED&&!s.aus)try{pg=A.prognoseGesamt();}catch(e){}
  buehne.setAttribute("data-w",wetterArt(pg?pg.summe:null));
  cats.forEach(function(c){
    var z=A.LOADING||A.LOAD_FAILED||s.aus?null:zustand(c),t=bild.querySelector('.hx-tuer[data-zi="'+c+'"] .sr');
    if(!(s.blick==="ablesen"&&c===s.cat)&&!(HX.reise!=null&&c===s.cat))o[c]=A.LOADING||A.LOAD_FAILED||s.aus?.04:lichtVon(z?z.proz:null);
    if(t)t.textContent=CATS[c].label+(z?", "+vergleich(z,c):"");
  });
  lichtSetzen(o);
  if(s.blick==="ablesen"&&A.FLOW&&A.FLOW.mode==="all"){var o2={};o2[s.cat]=.62;lichtSetzen(o2);}
  if(s.blick==="zimmer"&&!A.LOADING&&s.cat){var it=A.chartData(s.cat);if(it){var l=letzterMonat(it);HX.reise=A.VL.sel!=null&&A.VL.sel!==l?A.VL.sel:null;zimmerLicht(s.cat,it);}}
  else{buehne.classList.remove("hx-reist");HX.reise=null;fensterZeit(HX.jzFest||jahreszeit(monatHeute()));}
  var n=A.LOADING||A.LOAD_FAILED||s.aus?0:briefe().length,ka=bild.querySelector(".hx-kasten"),kz=ka.querySelector(".hx-kzahl");
  ka.classList.toggle("voll",n>0);ka.setAttribute("aria-label",n?"Briefkasten: "+n+(n===1?" Brief":" Briefe"):"Briefkasten");kz.hidden=!n;kz.textContent=n;
  /* außerhalb der Hausansicht sind Türen, Kasten und Dach nicht erreichbar */
  var hb=s.blick==="haus";[].forEach.call(bild.querySelectorAll(".hx-tuer,.hx-kasten,.hx-dachknopf"),function(e){e.tabIndex=hb&&!A.LOADING?0:-1;e.setAttribute("aria-hidden",hb?"false":"true");});
  bild.querySelector(".hx-dachknopf").disabled=!hb||A.LOADING||A.LOAD_FAILED||!!s.aus;
}
function zettelZeigen(){
  var z=buehne.querySelector(".hx-zettel");
  if(!HX.dach){z.hidden=true;return;}
  var h=dachZettel();if(HX.zettel!==h||z.hidden){HX.zettel=h;z.innerHTML=h;}
  z.hidden=false;
}
function dachSchalten(auf){
  if(HX.blick!=="haus"||A.LOADING||A.LOAD_FAILED)return;
  HX.dach=auf==null?!HX.dach:auf;
  buehne.setAttribute("data-dach",HX.dach?"auf":"zu");
  bild.querySelector(".hx-dachknopf").setAttribute("aria-expanded",HX.dach);
  zettelZeigen();kameraSetzen(ruhig());
  if(HX.dach&&window.scrollY>0)window.scrollTo({top:0,behavior:ruhig()?"auto":"smooth"});
}
/* Feier nach dem Speichern: höchstens zwei Sekunden, ein Tippen beendet sie */
function feiern(){
  fuehle(40);if(ruhig())return;
  var cats=HX.cats,jz=buehne.getAttribute("data-jz"),st="",dunkel={},T=[];
  cats.forEach(function(c){dunkel[c]=.05;});lichtSetzen(dunkel);
  cats.forEach(function(c,i){T.push(setTimeout(function(){var o={};o[c]=1.1;lichtSetzen(o);},180+i*230));});
  var form={winter:["#ffffff","#e3ecfb"],fruehling:["#ffb3cd","#ffd9e6","#fffaf2"],sommer:["#ffcf3f","#fffaf2","#8fd38a"],herbst:["#ee7f2d","#ffb13d","#c1531f"]}[jz];
  for(var i=0;i<26;i++)st+='<i style="left:'+(4+Math.random()*92).toFixed(1)+'%;--d:'+(Math.random()*.5).toFixed(2)+'s;--x:'+(Math.random()*70-35).toFixed(0)+'px;--r:'+(Math.random()*540-270).toFixed(0)+'deg;background:'+form[i%form.length]+'"></i>';
  var e=document.createElement("div");e.className="hx-schauer "+jz;e.setAttribute("aria-hidden","true");e.innerHTML=st;buehne.appendChild(e);
  function ende(){document.removeEventListener("pointerdown",ende,true);T.forEach(clearTimeout);if(e.parentNode)e.remove();if(!bild)return;var o={};cats.forEach(function(c){var z=zustand(c);o[c]=lichtVon(z?z.proz:null);});lichtSetzen(o);}
  T.push(setTimeout(ende,1950));document.addEventListener("pointerdown",ende,true);
}
/* Passt der große Betrag nicht in die Zeile, wird er kleiner statt abgeschnitten */
function passend(){
  [].forEach.call(document.querySelectorAll(".hx-pk .big"),function(e){
    var g=document.createRange(),f=1;g.selectNodeContents(e);e.style.removeProperty("--k");
    for(var i=0;i<4;i++){var w=g.getBoundingClientRect().width,b=e.clientWidth;if(!(b>0)||w<=b)return;f*=b/w*.99;e.style.setProperty("--k",f.toFixed(4));}
  });
}
/* Bewegungen ruhen, wenn das Papier die Bühne verdeckt */
function ruhen(){
  if(!HX.an||!buehne)return;
  var y=window.scrollY||0,zu=!breit()&&y>HX.hoehe-40;
  buehne.classList.toggle("hx-ruht",zu||document.visibilityState==="hidden");
  var dc=document.documentElement.classList,hoch=!breit()&&y>HX.hoehe-HX.oben-30;if(hoch!==dc.contains("hx-hoch")){dc.toggle("hx-hoch",hoch);A.systemLeisten();}
  if(!breit())tiefe(0,kl(-y/260,-1.4,0));
}
function lade(b){
  var cat=b.getAttribute("data-cat"),was=b.getAttribute("data-v"),zu=HX.lade[cat]===was,fach=document.getElementById("hxf_"+was),alt=HX.lade[cat]&&!zu?document.getElementById("hxf_"+HX.lade[cat]):null;
  HX.lade[cat]=zu?null:was;
  function schliesse(f){var l=f.parentNode;l.classList.remove("offen");l.firstChild.setAttribute("aria-expanded","false");if(ruhig()){f.innerHTML="";return;}
    var a=f.animate([{height:f.offsetHeight+"px"},{height:"0px"}],{duration:240,easing:"cubic-bezier(.3,.8,.3,1)"});f.style.height="0px";a.onfinish=function(){if(!l.classList.contains("offen"))f.innerHTML="";f.style.height="";};}
  if(zu){schliesse(fach);return;}
  if(alt)schliesse(alt);
  fach.style.height="";fach.innerHTML='<div class="hx-inhalt">'+ladeInnen(cat,was)+'</div>';fach.parentNode.classList.add("offen");b.setAttribute("aria-expanded","true");
  if(!ruhig())fach.animate([{height:"0px"},{height:fach.offsetHeight+"px"}],{duration:300,easing:"cubic-bezier(.25,.9,.3,1)"});
  setTimeout(function(){var q=b.getBoundingClientRect();if(q.top<(HX.oben||0)||q.top>window.innerHeight*.72)b.scrollIntoView({block:"start",behavior:ruhig()?"auto":"smooth"});},310);
}
/* eigene Knöpfe (data-h); läuft vor dem allgemeinen Klick-Verteiler */
document.addEventListener("click",function(e){
  if(!HX.an)return;
  var b=e.target.closest&&e.target.closest("[data-h]");
  if(HX.dach&&!e.target.closest(".hx-zettel")&&!(b&&b.getAttribute("data-h")==="dach")&&buehne.contains(e.target)){dachSchalten(false);e.preventDefault();return;}
  if(!b){var ds=e.target.closest&&e.target.closest('.hx-post [data-a="dismiss"]');if(ds&&!ds.getAttribute("data-datum"))setTimeout(function(){if(HX.an&&briefe().length)postBlatt();},320);return;}   /* mit Frist fragt erst ein Blatt nach */
  var a=b.getAttribute("data-h"),v=b.getAttribute("data-v");
  if(a==="dach")dachSchalten();
  else if(a==="post"){HX.brief=0;postBlatt();}
  else if(a==="brief"){HX.brief=(HX.brief||0)+Number(v);postBlatt();}
  else if(a==="wetter")wetterBlatt();
  else if(a==="heizen")heizBlatt();
  else if(a==="lade")lade(b);
  else if(a==="spiel")spielen();
  else if(a==="karte")karteBlatt(v);
  else if(a==="jahr")jahrBlatt(v);
  else if(a==="gesehen"){merk("vt_haus_gesehen","1");A.render();}
  else if(a==="ente"){b.classList.remove("hops");void b.offsetWidth;b.classList.add("hops");}
  else if(a==="tippen"){var F=A.FLOW,c=F.cats[F.i];F.v[c].tippen=true;A.render();var i=document.querySelector('[data-mz="'+c+'"]');if(i)i.focus();}
  else if(a==="genau"){var G=A.FLOW,g=G&&!G.busy&&G.cats[G.i];if(g){var w=zwWert(g);if(w.blass&&w.d.e){G.v[g].z=zwText(g,w.d.start);G.v[g].ai=null;var ip=document.querySelector('[data-mz="'+g+'"]');if(ip)ip.value=G.v[g].z;}}}
},true);

/* ---- Walzen: ziehen, Pfeiltasten, Ziffern ---- */
var ZUG=null;
document.addEventListener("pointerdown",function(e){
  if(!HX.an||e.button>0)return;
  var rd=e.target.closest&&e.target.closest(".hx-rad");
  if(rd){var z=rd.closest(".hx-zw"),cat=z.getAttribute("data-cat");if(A.FLOW.busy||A.FLOW.v[cat].cam)return;
    ZUG={art:"rad",rad:rd,z:z,cat:cat,i:Number(rd.getAttribute("data-i")),y:e.clientY,rest:0,h:zwHoehe(z),n:zwWert(cat).n,id:e.pointerId};try{rd.setPointerCapture(e.pointerId);}catch(x){}rd.classList.add("zieht");return;}
  var ba=e.target.closest&&e.target.closest("#hxBalken");
  if(ba){ZUG={art:"reise",b:ba,x:e.clientX,y:e.clientY,maus:e.pointerType==="mouse",los:e.pointerType==="mouse",id:e.pointerId};if(ZUG.maus)reiseZu(ba,e.clientX);return;}
  if(buehne&&buehne.contains(e.target)&&!breit()&&e.pointerType!=="mouse"){ZUG={art:"wisch",x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId};}
});
function reiseZu(b,x){var q=b.getBoundingClientRect(),n=b.children.length;reisen(Math.floor(kl((x-q.left)/q.width,0,.9999)*n));}
document.addEventListener("pointermove",function(e){
  if(!HX.an)return;
  if(!ZUG){if(breit()&&e.pointerType==="mouse"&&buehne&&buehne.contains(e.target))tiefe((e.clientX/buehne.clientWidth-.5)*1.4,(e.clientY/window.innerHeight-.5)*1.2);return;}
  if(ZUG.id!==e.pointerId)return;
  if(ZUG.art==="rad"){
    /* 34 px Fingerweg je Ziffer; nach oben ziehen zählt hoch */
    var weg=ZUG.y-e.clientY+ZUG.rest,schritte=weg>0?Math.floor(weg/34+.5):Math.ceil(weg/34-.5);
    if(schritte){var nn=ZUG.n+schritte*Math.pow(10,ZUG.i);ZUG.y=e.clientY;ZUG.rest=weg-schritte*34;if(nn>=0&&nn!==ZUG.n){ZUG.n=nn;zwSetze(ZUG.cat,nn,"rad");fuehle(8);if(!document.contains(ZUG.rad)){var z2=$("#hxZw");ZUG.z=z2;ZUG.rad=z2&&z2.querySelector('[data-i="'+ZUG.i+'"]');}}}
    return;
  }
  if(ZUG.art==="reise"){
    if(!ZUG.los&&Math.abs(e.clientX-ZUG.x)>6&&Math.abs(e.clientX-ZUG.x)>Math.abs(e.clientY-ZUG.y))ZUG.los=true;
    if(ZUG.los){if(HX.spiel)spielen();reiseZu(ZUG.b,e.clientX);}
  }
});
function zugEnde(e){
  var z=ZUG;if(!z||z.id!==e.pointerId)return;ZUG=null;
  if(z.art==="rad"){if(z.rad)z.rad.classList.remove("zieht");return;}
  if(e.type==="pointercancel")return;
  if(z.art==="reise"){if(!z.los){if(HX.spiel)spielen();reiseZu(z.b,e.clientX);}return;}
  var dx=e.clientX-z.x,dy=e.clientY-z.y;if(Math.abs(dx)<48||Math.abs(dy)>60||Date.now()-z.t>700)return;
  if(HX.blick==="zimmer")nachbarZimmer(dx<0?1:-1);
  else if(HX.blick==="haus"&&!HX.dach&&A.route().name==="start")nachbarHaus(dx<0?1:-1);
}
document.addEventListener("pointerup",zugEnde);document.addEventListener("pointercancel",zugEnde);
function nachbarZimmer(d){var cs=A.householdCats(),i=cs.indexOf(HX.cat)+d;if(cs[i])A.go("#/verlauf?cat="+cs[i]);}
/* mehrere Haushalte stehen nebeneinander in der Straße */
function nachbarHaus(d){
  var hs=A.HOUSEHOLDS;if(hs.length<2)return;var i=hs.findIndex(function(h){return h.id===A.activeHousehold;})+d,z=hs[(i+hs.length)%hs.length];
  if(!ruhig()&&bild)bild.animate([{transform:"none",opacity:1},{transform:"translateX("+(-d*34)+"%)",opacity:0}],{duration:240,easing:"ease-in",fill:"forwards"});
  A.switchHousehold(z.id).then(function(){if(!bild)return;bild.getAnimations().forEach(function(x){if(x.effect&&x.effect.target===bild)x.cancel();});if(!ruhig())bild.animate([{transform:"translateX("+(d*30)+"%)",opacity:.2},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.3,.85,.25,1)"});});
}
/* in der Fangphase: Esc schließt sonst erst das Blatt (index.html), und hier sähe es aus, als wäre keins offen gewesen */
document.addEventListener("keydown",function(e){
  if(!HX.an||e.altKey||e.ctrlKey||e.metaKey||document.querySelector(".sheet.on"))return;
  var t=e.target,feld=/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName),rd=t.classList&&t.classList.contains("hx-rad")?t:null;
  if(rd){
    var cat=rd.closest(".hx-zw").getAttribute("data-cat"),i=Number(rd.getAttribute("data-i")),n=zwWert(cat).n,s=Math.pow(10,i),neu=null,zi=Math.floor(n/s)%10,alle=[].slice.call($("#hxZw").querySelectorAll(".hx-rad")),pos=alle.indexOf(rd);
    if(e.key==="ArrowUp")neu=n+s;else if(e.key==="ArrowDown")neu=n-s;
    else if(/^\d$/.test(e.key)){neu=n+(Number(e.key)-zi)*s;}
    else if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();var g=alle[pos+(e.key==="ArrowRight"?1:-1)];if(g)g.focus();return;}
    else if(e.key==="Enter"){e.preventDefault();var kn=$("#hxSpeichern");if(kn)kn.click();return;}
    if(neu!=null){e.preventDefault();if(neu>=0){zwSetze(cat,neu,"rad");var z=$("#hxZw").querySelectorAll(".hx-rad"),zl=z[pos+(z.length-alle.length)+(/^\d$/.test(e.key)?1:0)];if(zl)zl.focus();}}
    return;
  }
  if(t.id==="hxBalken"){
    var m=t.children.length,x={ArrowRight:A.VL.sel+1,ArrowUp:A.VL.sel+1,ArrowLeft:A.VL.sel-1,ArrowDown:A.VL.sel-1,Home:0,End:m-1}[e.key];
    if(x!=null){e.preventDefault();reisen(x);}return;
  }
  if(feld)return;
  if(e.key==="Escape"){if(HX.dach)dachSchalten(false);else if(HX.blick==="zimmer"||HX.blick==="album")A.go("#/start");return;}
  if(HX.blick==="zimmer"&&(e.key==="ArrowRight"||e.key==="ArrowLeft"))nachbarZimmer(e.key==="ArrowRight"?1:-1);
},true);
document.addEventListener("input",function(e){
  if(!HX.an)return;var t=e.target;
  if(t.id==="hxWr"){wetterRechne(Number(t.value));fuehle(6);return;}
  var c=t.getAttribute&&t.getAttribute("data-mz");
  if(c&&A.FLOW&&A.FLOW.v[c]&&$("#hxZw")){
    /* der allgemeine Verteiler setzt FLOW.v erst nach diesem – deshalb einen Takt später */
    setTimeout(function(){var F=A.FLOW;if(!F||!F.v[c])return;var w=zwWert(c),z=$("#hxZw");if(!z)return;if(w.blass||w.ok){zwStelle(z,c,w.n,true);}zwLage(c);},0);
  }
});
/* Wettervorhersage zu: das echte Wetter kommt zurück */
new MutationObserver(function(){if(HX.lage&&!$("#hxWv")){HX.lage=null;if(HX.an&&buehne){var g=null;try{g=A.prognoseGesamt();}catch(e){}buehne.setAttribute("data-w",wetterArt(g?g.summe:null));}}}).observe(document.body,{childList:true});
var rT=null;
window.addEventListener("resize",function(){
  if(!HX.an||!buehne||rT)return;
  rT=requestAnimationFrame(function(){rT=null;if(!HX.an||!$("#hx"))return;
    /* Bildschirmtastatur: nur die Höhe ändert sich – das Haus bleibt stehen, sonst springt die Seite beim Tippen */
    var nurHoehe=window.innerWidth===HX.vw&&!breit(),tippt=/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName||"");
    if(!(nurHoehe&&tippt)){var warBreit=HX.warBreit;HX.vh=window.innerHeight;HX.vw=window.innerWidth;HX.oben=messeOben();kameraSetzen(true);HX.warBreit=breit();if(warBreit!==breit()&&A.route().name==="ablesen"&&!A.eingabeOffen())A.render();}
    var z=$("#hxZw");if(z&&A.FLOW&&!A.FLOW.done){var c=z.getAttribute("data-cat");ZW[c]=zwWert(c).n;zwStelle(z,c,ZW[c],false);}
    passend();ruhen();});
});
window.addEventListener("scroll",ruhen,{passive:true});
document.addEventListener("visibilitychange",function(){ruhen();if(HX.an&&document.visibilityState==="visible"&&$("#hx"))stimmungSetzen();});
/* der Himmel zieht weiter, auch wenn die App offen bleibt */
setInterval(function(){if(HX.an&&document.visibilityState==="visible"&&$("#hx"))stimmungSetzen();},60000);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(HX.an){passend();var z=$("#hxZw");if(z&&A.FLOW)zwStelle(z,z.getAttribute("data-cat"),zwWert(z.getAttribute("data-cat")).n,false);}});

/* zurück zum bisherigen Design: alle Spuren am Dokument weg */
function weg(){
  if(!HX.an)return;HX.an=false;if(HX.spiel){clearInterval(HX.spiel);HX.spiel=null;}
  var d=document.documentElement;d.classList.remove("haus","hx-auto","hx-hoch","hx-ohne");d.removeAttribute("data-hxst");d.style.removeProperty("--hx-bh");
  buehne=bild=welt=null;HX.cats=null;HX.papier=null;HX.key=null;HX.erst=true;HX.kopf=null;HX.leiste=null;HX.lade={};
}
/* Zurück-Taste am Handy: erst das Dach zu */
function zurueck(){if(HX.an&&HX.dach){dachSchalten(false);return true;}return false;}
function fokus(){setTimeout(function(){var i=document.querySelector("[data-mz]");if(i&&breit())try{i.focus({preventScroll:true});}catch(e){}},60);}
var HIMMEL={morgen:"#ffc9ad",tag:"#a5dbee",abend:"#f4946a",nacht:"#141b3d"};
return {zeichne:zeichne,weg:weg,zurueck:zurueck,fokus:fokus,HX:HX,
  nacht:function(){return (HX.stimmungFest||stimmung())==="nacht";},himmelfarbe:function(){return HIMMEL[HX.stimmungFest||stimmung()];},
  /* Statusleiste: über dem Himmel nach der Tageszeit, über dem hochgeschobenen Papier nach Hell/Dunkel */
  leisteDunkel:function(){return document.documentElement.classList.contains("hx-hoch")?A.isDark():himmelDunkel();},
  /* für die Prüfwerkzeuge */
  test:{stimmung:stimmung,sonne:sonne,wetterArt:wetterArt,jahreszeit:jahreszeit,lage:wetterLage,briefe:briefe,setze:function(o){Object.assign(HX,o);A.render();}}};
};
