const $ = id => document.getElementById(id);
const switchBtn = $('switchBtn');
const drawField = $('drawField');
const drawPanel = $('drawPanel');
let is3 = false;

function setMode(three){
  is3 = three;
  if(is3){
    drawField.style.display = 'block';
    drawPanel.style.display = 'block';
    switchBtn.textContent = 'Switch to 2-Way';
  } else {
    drawField.style.display = 'none';
    drawPanel.style.display = 'none';
    switchBtn.textContent = 'Switch to 3-Way';
    if($('draw')) $('draw').value = '';
  }
  calculateAndRender();
}

switchBtn.addEventListener('click', ()=> setMode(!is3));

const w1 = $('w1'), w2 = $('w2'), draw = $('draw'), total = $('total');
const stake1 = $('stake1'), stake2 = $('stake2'), stakeDraw = $('stakeDraw');
const payout1 = $('payout1'), payout2 = $('payout2'), payoutDraw = $('payoutDraw');
const profit1 = $('profit1'), profit2 = $('profit2'), profitDraw = $('profitDraw');
const totalShown = $('totalShown');

function fmt(v){ 
  if(isNaN(v)||!isFinite(v)) return '—'; 
  return Number(v).toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2}); 
}

function calculateAndRender(){
  const o1 = parseFloat(w1.value);
  const o2 = parseFloat(w2.value);
  const od = draw ? parseFloat(draw.value) : NaN;
  const tot = parseFloat(total.value);

  if(!is3){
    if(!o1 || !o2 || !tot || o1<=0 || o2<=0){ clear2(); return; }
    const inv1 = 1/o1, inv2 = 1/o2, s = inv1+inv2;
    const s1 = (inv1/s)*tot, s2 = (inv2/s)*tot;
    const p1 = s1*o1, p2 = s2*o2;
    const prof1 = p1 - tot, prof2 = p2 - tot;

    stake1.textContent = fmt(s1); 
    stake2.textContent = fmt(s2);
    payout1.textContent = fmt(p1); 
    payout2.textContent = fmt(p2);

    profit1.textContent = (prof1>=0?'+':'')+fmt(prof1); 
    profit2.textContent = (prof2>=0?'+':'')+fmt(prof2);

    profit1.className = prof1>=0 ? 'profit' : 'loss';
    profit2.className = prof2>=0 ? 'profit' : 'loss';

    stakeDraw.textContent = payoutDraw.textContent = profitDraw.textContent = '—';
    totalShown.textContent = fmt(tot);
    return;
  }

  if(is3){
    if(!o1 || !o2 || !od || !tot || o1<=0 || o2<=0 || od<=0){ clear3(); return; }
    const inv1 = 1/o1, inv2 = 1/o2, invd = 1/od;
    const s = inv1+inv2+invd;
    const s1 = (inv1/s)*tot, sd = (invd/s)*tot, s2 = (inv2/s)*tot;
    const p1 = s1*o1, pd = sd*od, p2 = s2*o2;
    const prof1 = p1 - tot, profd = pd - tot, prof2 = p2 - tot;

    stake1.textContent = fmt(s1); 
    stakeDraw.textContent = fmt(sd); 
    stake2.textContent = fmt(s2);

    payout1.textContent = fmt(p1); 
    payoutDraw.textContent = fmt(pd); 
    payout2.textContent = fmt(p2);

    profit1.textContent = (prof1>=0?'+':'')+fmt(prof1);
    profitDraw.textContent = (profd>=0?'+':'')+fmt(profd); 
    profit2.textContent = (prof2>=0?'+':'')+fmt(prof2);

    profit1.className = prof1>=0 ? 'profit' : 'loss';
    profitDraw.className = profd>=0 ? 'profit' : 'loss';
    profit2.className = prof2>=0 ? 'profit' : 'loss';

    totalShown.textContent = fmt(tot);
    return;
  }
}

function clear2(){ 
  stake1.textContent=stake2.textContent=payout1.textContent=payout2.textContent=profit1.textContent=profit2.textContent=totalShown.textContent='—'; 
  profit1.className=profit2.className=''; 
}
function clear3(){ 
  stake1.textContent=stakeDraw.textContent=stake2.textContent=payout1.textContent=payoutDraw.textContent=payout2.textContent=profit1.textContent=profitDraw.textContent=profit2.textContent=totalShown.textContent='—'; 
  profit1.className=profitDraw.className=profit2.className=''; 
}

['w1','w2','draw','total'].forEach(id=>{ 
  const el = document.getElementById(id); 
  if(el) el.addEventListener('input', calculateAndRender); 
});

// init
setMode(false);

// sample
w1.value='1.58'; 
w2.value='2.25'; 
total.value='10000'; 
calculateAndRender();
