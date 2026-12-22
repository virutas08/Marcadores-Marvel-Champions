import {heroImg,slug,precargar,ASPECTOS,DEF_TEMA,durTxt,ADORNOS} from './firebase.js?v=1.1.0';
const W=1080,P=48;
const cargar=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const fit=(c,t,w)=>{t=String(t??'');if(c.measureText(t).width<=w)return t;while(t.length>1&&c.measureText(t+'…').width>w)t=t.slice(0,-1);return t+'…'};
const dentro=(c,im,x,y,w,h)=>{const s=Math.min(w/im.width,h/im.height),dw=im.width*s,dh=im.height*s;c.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh)};
const F=(w,s,it)=>`${it?'italic ':''}${w} ${s}px "Exo 2",Arial,sans-serif`;
export async function informe(d){
 const T={...DEF_TEMA,...(d.tema||{})},V=d.villanos||[],Pl=d.planes||[],R=d.ranking||[],hayP=Pl.length>0,n=V.length+Pl.length;
 await precargar([...new Set(R.flatMap(r=>(r.heroes||[]).map(h=>slug(h.nombre))))]);
 const imgV=await Promise.all([...V,...Pl].map(x=>cargar(x.img)));
 const imgH=await Promise.all(R.map(r=>Promise.all((r.heroes||[]).slice(0,4).map(h=>cargar(heroImg(slug(h.nombre)))))));
 try{await document.fonts?.load(F(800,40));await document.fonts?.load(F(700,40,1))}catch(e){}
 const cw=(W-2*P-3*16)/4,H=P+270+(n?40+Math.ceil(n/4)*250+20:0)+(R.length?70+R.length*280:60)+60;
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 c.fillStyle=T.fondo;c.fillRect(0,0,W,H);c.textBaseline='alphabetic';
 const t=(s,x,y,f,col,al='center',mw)=>{c.font=f;c.fillStyle=col;c.textAlign=al;c.fillText(mw?fit(c,s,mw):s,x,y)};
 // Cabecera
 rr(c,P,P,W-2*P,250,26);c.fillStyle=T.panel;c.fill();c.lineWidth=4;c.strokeStyle=T.acento;c.stroke();
 const ad=ADORNOS[d.adorno];if(ad){c.font='56px sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText(ad.e[0],P+50,P+66);c.fillText(ad.e[1]||ad.e[0],W-P-50,P+66)}
 t(String(d.titulo||'Marvel Champions').toUpperCase(),W/2,P+72,F(800,52),T.texto,'center',ad?W-2*P-230:W-2*P-60);
 t('ESTADÍSTICAS DEL EVENTO · '+new Date(d.fecha||Date.now()).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'}).toUpperCase(),W/2,P+112,F(700,24),T.acento,'center',W-2*P-60);
 const win=d.resultado==='victoria',fin=win||d.resultado==='derrota';
 if(fin){rr(c,W/2-210,P+132,420,64,16);c.fillStyle=win?'#2a9d5c':T.rojo;c.fill();t(win?'¡VICTORIA!':'DERROTA',W/2,P+177,F(800,40),'#fff')}
 const tt=fin&&d.usado!=null?durTxt(d.usado):'';
 if(win&&(d.ultimoGolpe||tt))t([d.ultimoGolpe?'Golpe final: Mesa '+String(d.ultimoGolpe).padStart(2,'0'):'',tt?'Tiempo: '+tt:''].filter(Boolean).join(' · '),W/2,P+228,F(700,26),T.texto,'center',W-2*P-40);
 else if(d.resultado==='derrota')t('El mal ha ganado esta vez'+(tt?' · Se agotó el tiempo: '+tt:''),W/2,P+228,F(700,26),T.texto,'center',W-2*P-40);
 let y=P+270;
 // Villanos y planes
 if(n){t('VILLANOS Y PLANES',P,y+28,F(800,28),T.acento,'left');y+=40;
  [...V,...Pl].forEach((x,i)=>{const pl=i>=V.length,cx=P+(i%4)*(cw+16),cy=y+Math.floor(i/4)*250;
   rr(c,cx,cy,cw,234,18);c.fillStyle=T.panel2;c.fill();c.lineWidth=3;c.strokeStyle=pl?'#f59e0b':T.acento;c.stroke();
   const muerto=!pl&&(x.hp??1)<=0,im=imgV[i];c.globalAlpha=muerto?.45:1;
   if(im)dentro(c,im,cx+12,cy+12,cw-24,128);else{t((x.nombre||'?')[0],cx+cw/2,cy+105,F(800,64),T.panel,'center')}c.globalAlpha=1;
   t(x.nombre||'',cx+cw/2,cy+170,F(800,22),pl?'#f59e0b':T.acento,'center',cw-20);
   t(pl?`Amenaza ${x.valor??0} / ${x.max}`:muerto?'DERROTADO':`${x.hp??0} / ${x.max} PV`,cx+cw/2,cy+205,F(700,20,1),T.texto,'center',cw-20)});
  y+=Math.ceil(n/4)*250+20}
 // Ranking
 if(R.length){t('RANKING DE DAÑO POR MESA',P,y+30,F(800,28),T.acento,'left');y+=50;
  R.forEach((r,i)=>{const cy=y+i*280,iw=W-2*P;
   rr(c,P,cy,iw,264,20);c.fillStyle=T.panel2;c.fill();c.lineWidth=3;c.strokeStyle=i===0?'#f5c82e':T.acento;c.stroke();
   c.beginPath();c.arc(P+46,cy+46,28,0,7);c.fillStyle=['#f5c82e','#c0c6d0','#cd8a4b'][i]||T.panel;c.fill();t(String(i+1),P+46,cy+57,F(800,32),i<3?'#111':T.texto);
   t('MESA '+String(r.mesa).padStart(2,'0'),P+90,cy+58,F(800,40),T.texto,'left');
   const hs=(r.heroes||[]).slice(0,4);
   if(!hs.length)t('Sin héroes registrados',P+90,cy+108,F(600,20),T.texto,'left');
   hs.forEach((h,j)=>{const sx=P+16+j*(iw-32)/4,cx=sx+(iw-32)/8,im=imgH[i][j];
    c.save();c.beginPath();c.arc(cx,cy+112,38,0,7);c.clip();c.fillStyle=T.panel;c.fillRect(cx-38,cy+74,76,76);
    if(im)c.drawImage(im,cx-38,cy+74,76,76);else t((h.nombre||'?')[0],cx,cy+126,F(800,38),T.texto);c.restore();
    c.beginPath();c.arc(cx,cy+112,38,0,7);c.lineWidth=4;c.strokeStyle=ASPECTOS[h.aspecto]||T.acento;c.stroke();
    t(h.nombre||'',cx,cy+170,F(700,18),T.texto,'center',(iw-32)/4-12)});
   const cols=[['DAÑO',r.danio],['CURACIÓN',r.cura],['GOLPES',r.golpes]];if(hayP)cols.push(['AMENAZA',`−${r.amBaja} / +${r.amSube}`]);
   const bw=(iw-32-(cols.length-1)*10)/cols.length;
   cols.forEach(([l,v],j)=>{const bx=P+16+j*(bw+10),by=cy+186;rr(c,bx,by,bw,64,12);c.fillStyle=T.panel;c.fill();
    t(l,bx+bw/2,by+22,F(700,15),T.texto,'center');t(String(v),bx+bw/2,by+53,F(800,30,1),j===0?T.acento:T.texto,'center',bw-10)})});
  y+=R.length*280}
 else t('Sin estadísticas registradas',W/2,y+30,F(600,24),T.texto);
 t('MARVEL CHAMPIONS · CREADA POR VIRUTAS',W/2,H-28,F(700,18),T.texto);
 return cv}
const nom=s=>String(s||'estadisticas').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export async function imagen(cv,nombre){const blob=await new Promise(r=>cv.toBlob(r,'image/png')),f=new File([blob],nom(nombre)+'.png',{type:'image/png'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f],title:nombre});return}catch(e){if(e.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
const script=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)});
export async function pdf(cv,nombre){if(!window.jspdf)await script('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
 const {jsPDF}=window.jspdf,w=cv.width,h=cv.height,p=new jsPDF({unit:'px',format:[w,h],orientation:w>h?'l':'p',compress:true});
 p.addImage(cv.toDataURL('image/jpeg',.92),'JPEG',0,0,w,h);p.save(nom(nombre)+'.pdf')}
