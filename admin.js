function lg(){
  if(u.value==='thanhbgok'&&p.value==='12345678t'){
    login.classList.add('hidden'); panel.classList.remove('hidden');
    setInterval(tick,1000);
  } else e.innerText='Sai';
}
function tick(){
  const ROUND=60;
  const now=Math.floor(Date.now()/1000);
  t.innerText=(ROUND-(now%ROUND))+'s';
  const seed=Math.floor(now/ROUND);
  function rnd(n){return (Math.abs(Math.sin(seed+n))*10000)%6+1;}
  const d=[Math.floor(rnd(1)),Math.floor(rnd(2)),Math.floor(rnd(3))];
  const s=d.reduce((a,b)=>a+b,0);
  r.innerText=`${d.join('-')} => ${(s>=11)?'TÀI':'XỈU'}`;
}