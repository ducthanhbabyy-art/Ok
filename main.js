const ROUND=60;
let balance=1000;
let userBet=null, opened=false, startY=null;

const soundBet=new Audio('assets/sound/bet.mp3');
const soundOpen=new Audio('assets/sound/open.mp3');

function now(){return Math.floor(Date.now()/1000);}
function remain(){return ROUND-(now()%ROUND);}

setInterval(()=>{
  const r=remain();
  document.getElementById('timer').innerText=r+'s';
  if(r===ROUND){resetRound();}
  if(r===0){/* lock */}
},1000);

function seedDice(){
  const seed=Math.floor(now()/ROUND);
  function rnd(n){return (Math.abs(Math.sin(seed+n))*10000)%6+1;}
  return [Math.floor(rnd(1)),Math.floor(rnd(2)),Math.floor(rnd(3))];
}
function resultFromDice(d){const s=d.reduce((a,b)=>a+b,0);return (s>=11)?'TÀI':'XỈU';}

function placeBet(side,amount){
  if(userBet && userBet.side!==side){alert('Đã đặt cửa kia');return;}
  userBet={side,amount};
  soundBet.play();
  if(side==='TÀI')document.getElementById('btnXiu').classList.add('disabled');
  if(side==='XỈU')document.getElementById('btnTai').classList.add('disabled');
}
function placeTai(a){placeBet('TÀI',a)}
function placeXiu(a){placeBet('XỈU',a)}

const bat=document.getElementById('bat');
bat.addEventListener('pointerdown',e=>{if(opened)return;startY=e.clientY});
bat.addEventListener('pointerup',e=>{
  if(opened||startY===null)return;
  if(startY-e.clientY>60)openBat();
  startY=null;
});

function openBat(){
  opened=true;
  soundOpen.play();
  const d=seedDice();
  const res=resultFromDice(d);
  const box=document.getElementById('dice-box'); box.classList.remove('hidden');
  ['d1','d2','d3'].forEach((id,i)=>document.getElementById(id).src=`assets/img/dice${d[i]}.png`);
  if(userBet){
    if(userBet.side===res) balance+=userBet.amount*2;
    else balance-=userBet.amount;
    saveHistory({side:userBet.side,amt:userBet.amount,res,time:Date.now()});
  }
  document.getElementById('balance').innerText='Coin: '+balance;
  userBet=null;
}

function saveHistory(item){
  let h=JSON.parse(localStorage.getItem('hist')||'[]');
  const day=24*3600*1000;
  const nowt=Date.now();
  h=h.filter(x=>nowt-x.time<day);
  h.unshift(item);
  localStorage.setItem('hist',JSON.stringify(h));
  renderHistory();
}
function renderHistory(){
  const h=JSON.parse(localStorage.getItem('hist')||'[]');
  const ul=document.getElementById('betHistory'); ul.innerHTML='';
  h.forEach(x=>{
    const li=document.createElement('li');
    li.textContent=`${new Date(x.time).toLocaleTimeString()} | ${x.side} | ${x.amt} | ${x.res}`;
    ul.appendChild(li);
  });
}
function resetRound(){
  opened=false;
  document.getElementById('dice-box').classList.add('hidden');
  document.getElementById('btnTai').classList.remove('disabled');
  document.getElementById('btnXiu').classList.remove('disabled');
  renderHistory();
}
renderHistory();