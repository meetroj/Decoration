(()=>{
const ink='#720e2a',gold='#a47b45',rose='#d36369',cream='#ffedf1',PI=Math.PI;
const part=(d,f,s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
let leaf=part('M0 0 Q23 -34 100 0 Q38 24 0 0','#cfb58c','#895b2d',2)+part('M0 0 Q38 -9 98 0 M7 0 Q36 10 83 0 M10 -2 Q36 -23 94 0 M20 -4 Q47 -14 86 -2','none','#9d7749',1.2);
let flower=part('M0 0 C-36 -27 -55 -103 -19 -110 Q-5 -117 5 -111 C32 -116 48 -82 34 -48 Q21 -10 0 0','url(#pink)','#c6444e',2.5);
for(let k=-4;k<=4;k++)flower+=part('M0 0 Q'+k*12+' -70 '+k*7+' '+(-110+k*k*1.5),'none','#ce51565c',1.4);
flower+=part('M0 0 Q-9 -22 1 -38 M0 0 L9 -30','none','#a93829',2)+'<circle cy="-38" r="3" fill="#a93829"/><circle cx="9" cy="-30" r="2.5" fill="#a93829"/>';
const group=(t,d)=>'<g transform="'+t+'">'+d+'</g>';
const blocks=[
part('M772 264 C786 223 750 177 694 178 C618 178 555 266 555 351 C555 436 621 491 704 455 L704 461 C618 502 519 439 519 349 C519 251 611 173 694 173 Q749 173 784 203 Q785 249 776 264Z',ink),
part('M682 306H825L835 351H831Q823 311 775 311H735V560Q735 579 752 579V582H685V579Q703 579 703 560V328Q703 310 682 310Z',ink),
part('M761 457L793 437V611Q793 634 802 634C959 642 960 431 844 401L852 397C1000 446 997 639 807 639H741V636Q761 636 761 616Z',ink),
part('M700 378L739 373 M694 504L797 421','none',cream,14)+part('M866 406 C698 304 470 467 553 565 C630 618 715 373 865 410 C740 375 626 617 551 566 C467 476 698 294 866 406Z','#9a2436')+part('M553 565 C470 467 698 304 866 406','none','#902137',5)+part('M552 566 C637 624 724 366 869 412 M631 558 Q749 452 851 404','none','#c65559',3),
part('M793 441 Q959 350 1007 291 Q1034 251 1059 264 M859 399 Q925 338 1044 312L1080 311 M986 265 Q1017 194 1004 153 M993 254L1022 226 M860 398 Q909 360 916 299','none','#956032',4)+[[1001,244,-33,1.1],[915,378,19,1.14],[992,325,30,.83],[1010,310,-43,.67],[992,227,-113,.68],[866,382,-81,.55]].map(([x,y,a,s])=>group('translate('+x+' '+y+') rotate('+a+') scale('+s+')',leaf)).join(''),
group('translate(916 299)',[[-61,.82,.72],[12,1,.98],[83,.8,.69],[146,.57,.3],[242,.65,.7]].map(([a,x,y])=>group('rotate('+a+') scale('+x+' '+y+')',flower)).join('')+'<circle r="6" fill="#b15429"/>'),
...[[1007,168,-8,.66],[1054,313,101,.51]].map(([x,y,a,s])=>group('translate('+x+' '+y+') rotate('+a+') scale('+s+')',flower+part('M0 0Q-52 -49 -20 -108Q-3 -61 0 0 M0 0Q-10 -40 37 -88Q51 -32 0 0','#ffded8','#c74451',2)+part('M-17 -16L0 18L14 -24L0 -7L-4 -33Z','#997447'))),
'<text x="768" y="762" text-anchor="middle" font-family="Times New Roman,Liberation Serif,serif" font-size="130" letter-spacing="13" textLength="955" lengthAdjust="spacingAndGlyphs" fill="'+ink+'">CHOUDHARY</text>',
'<text x="776" y="828" text-anchor="middle" font-family="Arial,sans-serif" font-size="40" letter-spacing="17" textLength="708" lengthAdjust="spacingAndGlyphs" fill="'+ink+'">FLOWER DECORATOR</text>'];
const svg=d=>'<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1024"><defs><linearGradient id="pink" x2="0%" y2="100%"><stop stop-color="#ffb3ac"/><stop offset=".4" stop-color="#fff0e6"/><stop offset="1" stop-color="#de7164"/></linearGradient></defs>'+d+'</svg>';
const ready=Promise.all(blocks.map(async d=>{let im=new Image;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(d));await im.decode();return im}));
function paint(c,imgs,t){
 const g=c.getContext('2d'),w=c.width,h=c.height,s=Math.min(h/1580,w/1280);
 const ease=(start,d)=>{let x=Math.max(0,Math.min(1,(t-start)/d));return x*x*(3-2*x)};
 g.setTransform(1,0,0,1,0,0);
 const bg=g.createRadialGradient(w*.5,h*.47,0,w*.5,h*.47,Math.hypot(w,h)*.52);
 bg.addColorStop(0,'#fff5f5');bg.addColorStop(.62,'#ffe2e9');bg.addColorStop(1,'#fac2d2');
 g.fillStyle=bg;g.fillRect(0,0,w,h);
 g.translate(w/2,h/2);g.scale(s,s);g.translate(-768,-465);
 const layer=(i,a=1,x=0,y=0,z=1,r=0)=>{if(a<=0)return;g.save();g.globalAlpha=a;let [u,v]=[[670,330],[716,440],[835,510],[685,470],[873,389],[916,299],[1007,168],[1054,313],[768,720],[768,822]][i];g.translate(u+x,v+y);g.rotate(r);g.scale(z,z);g.drawImage(imgs[i],-u,-v);g.restore()};
 for(let i=0;i<8;i++){
  let f=ease([.36,.56,.73,.85,1,1.13,1.33,1.45][i],.65);
  layer(i,f,0,(1-f)*12,i>4?f:.95+.05*f,i>4?-.48*(1-f):0);
 }
 for(let i=8;i<=9;i++){
  let f=ease(i===8?1.42:1.8,.74);
  layer(i,f,0,32*(1-f),.84+.16*f);
 }
 g.setTransform(1,0,0,1,0,0);
 const p=ease(.15,1.95);
 if(p>=1)return;
 const unit=Math.min(h/1670,w/1800);
 const x=p*(w/(2*unit)+400)-300;
 g.fillStyle='#630e22';
 for(const side of [-1,1]){
  g.save();
  g.translate(w/2,h/2);
  g.scale(unit*side,h/1670);
  const top=-h/(2*unit)-10,bottom=-top+1410,right=w/(2*unit)+500;
  g.translate(0,-470);
  g.beginPath();g.moveTo(x,top);g.lineTo(x,-400);
  g.bezierCurveTo(x+380,-80,x+70,650,x+320,1400);
  g.lineTo(x+320,bottom);g.lineTo(right,bottom);g.lineTo(right,top);
  g.closePath();g.fill();g.restore();
 }
}
const cover=document.createElement('canvas');
cover.setAttribute('role','status');
cover.setAttribute('aria-label','Loading Choudhary Flower Decorator');
cover.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647;background:#630e22;transition:opacity .32s';
document.body.append(cover);
let closed=false,loaded=document.readyState==='complete';
window.addEventListener('load',()=>loaded=true,{once:true});
function close(){if(closed)return;closed=true;cover.style.opacity='0';setTimeout(()=>cover.remove(),350)}
setTimeout(close,5500);
ready.then(images=>{
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const start=performance.now();
 function tick(now){
  if(closed)return;
  const d=Math.min(devicePixelRatio||1,2),w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);
  if(cover.width!==w||cover.height!==h){cover.width=w;cover.height=h}
  const time=still?3.2:(now-start)/1000;
  paint(cover,images,time);
  if(loaded&&time>=3.2)close();else requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick)
}).catch(close);
})();
