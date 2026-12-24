{
// Site settings: add the email address and phone number here.
const FIRM='Bridgeview Fractional Finance', EMAIL='info@bridgeviewfractional.com', PHONE='672-896-2211';

const $=i=>document.getElementById(i), usd=n=>'$'+Math.round(n).toLocaleString('en-US');

// Pages
const pages=[...document.querySelectorAll('.page')];
const go=()=>{if(pages.length<2)return;const id=location.hash.slice(1),p=pages.find(x=>x.id===id)||pages[0];
  pages.forEach(x=>x.classList.toggle('on',x===p));
  document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+p.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  document.title=p.dataset.t+' | '+FIRM;scrollTo(0,0)};
addEventListener('hashchange',go);go();if(pages.length>1)requestAnimationFrame(()=>scrollTo(0,0));

// Cash forecast, in thousands
if($('cash')){
const rec=[58,74,66,81,70,62,88,79,66,90,84,72,95];
const cash=()=>{const d=+$('late').value,r=rec.map((v,i)=>v*.6+(i>=d?rec[i-d]*.4:0));let c=180;
  return r.map((v,i)=>{const w=i+1;c+=v-35-(w%2?0:62)-(w%4===1?28:0)-(w===8?45:0)-(w===6&&$('equip').checked?120:0);return c})};
const draw=()=>{const s=$('cash'),W=s.clientWidth,H=320;const c=cash(),lo=Math.min(...c),at=c.indexOf(lo),d=+$('late').value;
  $('lateV').textContent=d+' extra week'+(d===1?'':'s');
  $('low').textContent=(lo<0?'-':'')+usd(Math.abs(lo)*1000);$('low').classList.toggle('neg',lo<0);
  $('lowT').textContent='In week '+(at+1)+'. '+(lo<0?'You would need a line of credit, a later purchase or faster collections to get through.':lo<60?'That leaves little room for a surprise. Arranging a line of credit now is easier than later.':'There is a cushion, but it is worth knowing when it is thinnest.');
  if(!W)return;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const mx=Math.max(220,...c),mn=Math.min(0,lo),y=v=>28+(mx-v)/(mx-mn)*(H-80),b=W/13;
  s.innerHTML=c.map((v,i)=>{const t=Math.min(y(v),y(0)),h=Math.abs(y(v)-y(0)),x=i*b;
    return `<rect x="${x+b*.12}" y="${t}" width="${b*.76}" height="${Math.max(h,1)}" fill="${v<0?'#b3412a':i===at?'#0f7f83':'#0c2340'}"/><text x="${x+b/2}" y="${v<0?t+h+15:t-7}" text-anchor="middle" font-size="13" font-weight="${i===at?800:500}" fill="#262d35">${Math.round(v)}</text><text x="${x+b/2}" y="${H-4}" text-anchor="middle" font-size="13" fill="#525d69">${i+1}</text>`}).join('')+`<path d="M0 ${y(0)}H${W}" stroke="#525d69"/>`};
$('late').oninput=draw;$('equip').onchange=draw;draw();
const ro=new ResizeObserver(draw);ro.observe($('cash'));
}

// Borrowing estimate
if($('cf')){
const num=i=>Math.max(0,parseFloat($(i).value.replace(/[^\d.]/g,''))||0);
const est=()=>{const room=Math.max(0,num('cf')/+$('cov').value-num('ex')),m=room/12,r=num('rate')/1200,n=num('yrs')*12;
  $('loan').textContent=usd(Math.floor((r?m*(1-(1+r)**-n)/r:m*n)/1000)*1000);$('room').textContent=usd(room);$('pay').textContent=usd(n?m:0)};
['cf','ex','rate','yrs','cov'].forEach(i=>$(i).addEventListener('input',est));est();
}

// Consultation request
if($('intake')){
$('intake').onsubmit=e=>{e.preventDefault();const v=i=>$(i).value.trim(),need=[1,2,3,4,5,6].map(i=>$('n'+i)).filter(x=>x.checked).map(x=>x.value).join(', ');
  const t=`Consultation request\n\nName: ${v('fname')}\nBusiness: ${v('fbiz')}\nEmail: ${v('fmail')}\nPhone: ${v('ftel')||'Not given'}\nOperates in: ${v('fwhere')}\nYearly revenue: ${v('frev')}\nNeeds: ${need||'Not sure yet'}\n\n${v('fmsg')}`;
  $('out').textContent=t;$('how').textContent=EMAIL?'Your email app should open with this message ready. Press Send there to reach us. If it did not open, copy the message and email it to '+EMAIL+'.':'Nothing has been sent. This is a preview: sending starts once the firm\'s email address is connected.';
  $('done').hidden=false;$('done').focus();$('done').scrollIntoView();
  if(EMAIL)location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Consultation request')+'&body='+encodeURIComponent(t)};
$('copy').onclick=()=>navigator.clipboard.writeText($('out').textContent).then(()=>$('copy').textContent='Copied',()=>$('copy').textContent='Select the text to copy');
}
}
