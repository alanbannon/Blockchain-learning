// Web3 Learning Lab v2.0. Educational models only; no network, wallets, real funds or credentials.
'use strict';
const lab2fmt=(n,d=4)=>Number(n).toLocaleString('en-GB',{maximumFractionDigits:d});
const lab2num=(id,min,max)=>{const raw=$(id).value.trim();const n=Number(raw);if(!raw||!Number.isFinite(n)||n<min||n>max)throw Error('Enter a number from '+min+' to '+max+'.');return n;};
const lab2out=(id,s)=>{$(id).textContent=s;};
function lab2mark(name){if(!stats.experiments.includes(name)){stats.experiments.push(name);save();}}
function lab2run(id,fn){return async()=>{const b=$(id);if(b.disabled)return;b.disabled=true;try{await fn();}catch(e){lab2out(b.dataset.result,e.message);}finally{b.disabled=false;}};}
// Merkle tree: domain-separated leaf and branch hashes over UTF-8 strings.
async function demoMerkle(lines){
 if(!lines.length)throw Error('Enter at least one record.');
 let row=await Promise.all(lines.map(s=>sha256('leaf:'+s)));const levels=[row.slice()];
 while(row.length>1){const next=[];for(let i=0;i<row.length;i+=2)next.push(await sha256('node:'+row[i]+(row[i+1]||row[i])));row=next;levels.push(row.slice());}
 return {root:row[0],levels};
}
let oldMerkle='';
async function merkleUI(){
 if(!globalThis.crypto?.subtle)throw Error('SHA-256 needs a secure browser context (HTTPS).');
 const lines=$('merkleInput').value.split('\n').map(s=>s.trim()).filter(Boolean);if(lines.length>16||lines.some(s=>s.length>250))throw Error('Use up to 16 records, maximum 250 characters each.');
 const m=await demoMerkle(lines);lab2out('merkleRoot',m.root);lab2out('merkleResult',oldMerkle?(oldMerkle===m.root?'Same root: records unchanged.':'Root changed: the record set or ordering changed.'):'Root calculated. Edit one line and calculate again.');oldMerkle=m.root;
 $('merkleTree').replaceChildren();m.levels.forEach((row,i)=>{const d=el('div','',$('merkleTree'));d.className='line';el('strong',i===0?'Leaf hashes':i===m.levels.length-1?'Root':'Branch level '+i,d);row.forEach(s=>el('code',s,d).className='hash');});lab2mark('Merkle tree');
}
function consensusUI(){
 const votes=['voteA','voteB','voteC','voteD','voteE'].map(id=>$(id).value);const a=votes.filter(x=>x==='A').length,b=votes.filter(x=>x==='B').length;
 const result=a>=3?'History A accepted':b>=3?'History B accepted':'No majority; no history accepted';
 lab2out('consensusResult',result+' · A: '+a+' · B: '+b+' · Abstain: '+(5-a-b));lab2mark('Consensus voting');
}
// Integer demo units (hundredths) to avoid floating-point balance errors.
const walletNames=['Alice','Bob','Carol'];
const walletInitial=()=>({Alice:10000,Bob:5000,Carol:2500});
let walletBalances=walletInitial(),walletLog=[],walletFees=0;
function demoTransfer(from,to,amount,fee){
 if(!walletNames.includes(from)||!walletNames.includes(to)||from===to)throw Error('Choose two different demo accounts.');
 if(!Number.isSafeInteger(amount)||amount<=0||!Number.isSafeInteger(fee)||fee<0)throw Error('Use positive amounts and non-negative fees, in hundredths.');
 if(walletBalances[from]<amount+fee)throw Error('Insufficient simulated balance, including the fee.');
 walletBalances[from]-=amount+fee;walletBalances[to]+=amount;walletFees+=fee;
 const tx={id:'DEMO-'+String(walletLog.length+1).padStart(4,'0'),from,to,amount,fee};walletLog.push(tx);return tx;
}
function renderWallet(){
 $('walletBalances').replaceChildren();walletNames.forEach(n=>{const d=el('div','',$('walletBalances'));d.className='tile';el('strong',lab2fmt(walletBalances[n]/100,2)+' DEMO',d);el('span',n,d);});
 lab2out('walletFees',lab2fmt(walletFees/100,2)+' DEMO collected as fees · Total including fee account: '+lab2fmt((Object.values(walletBalances).reduce((a,b)=>a+b,0)+walletFees)/100,2));
 $('walletHistory').replaceChildren();if(!walletLog.length)el('p','No demo transactions yet.',$('walletHistory'));
 walletLog.slice().reverse().forEach(t=>{const d=el('div','',$('walletHistory'));d.className='line';el('strong',t.id+' · '+t.from+' → '+t.to,d);el('p',lab2fmt(t.amount/100,2)+' DEMO transferred · fee '+lab2fmt(t.fee/100,2)+' DEMO · confirmed instantly in this model',d);});
}
function walletQuote(){const from=$('walletFrom').value,to=$('walletTo').value;const amount=lab2num('walletAmount',.01,100000),fee=lab2num('walletFee',0,100000);if(Math.abs(amount*100-Math.round(amount*100))>1e-7||Math.abs(fee*100-Math.round(fee*100))>1e-7)throw Error('Use at most two decimal places.');if(from===to)throw Error('Choose different accounts.');const total=Math.round(amount*100)+Math.round(fee*100);if(walletBalances[from]<total)throw Error('Insufficient simulated balance, including fee.');return {from,to,amount:Math.round(amount*100),fee:Math.round(fee*100)};}
let walletPending=null;
function walletPreview(){walletPending=null;$('walletConfirm').disabled=true;const t=walletQuote();walletPending=t;lab2out('walletResult','Review: '+t.from+' sends '+lab2fmt(t.amount/100,2)+' DEMO to '+t.to+'; fee '+lab2fmt(t.fee/100,2)+'; total debit '+lab2fmt((t.amount+t.fee)/100,2)+' DEMO.');$('walletConfirm').disabled=false;}
function walletConfirm(){const t=walletQuote();if(!walletPending||JSON.stringify(t)!==JSON.stringify(walletPending))throw Error('Details changed. Preview again before confirming.');const tx=demoTransfer(t.from,t.to,t.amount,t.fee);walletPending=null;$('walletConfirm').disabled=true;renderWallet();lab2out('walletResult',tx.id+' recorded. This is a fictional local ledger entry, not a blockchain transaction.');lab2mark('Virtual wallet');}
function resetWallet(){walletBalances=walletInitial();walletLog=[];walletFees=0;walletPending=null;$('walletConfirm').disabled=true;lab2out('walletResult','Demo balances reset.');renderWallet();}
// Constant product AMM with fee retained in the input reserve.
let dexX=1000,dexY=1000,dexPending=null;
function ammQuote(x,y,amount,feeRate){if(![x,y,amount,feeRate].every(Number.isFinite)||x<=0||y<=0||amount<=0||feeRate<0||feeRate>=1)throw Error('Invalid pool inputs.');const net=amount*(1-feeRate),out=y*net/(x+net),spot=y/x,ideal=amount*spot;return {out,fee:amount*feeRate,spot,impact:(1-out/ideal)*100,newX:x+amount,newY:y-out};}
function renderDex(){lab2out('dexReserves','Pool: '+lab2fmt(dexX)+' A · '+lab2fmt(dexY)+' B · A spot price: '+lab2fmt(dexY/dexX)+' B per A');}
function readDex(){const amount=lab2num('dexAmount',.01,100000),fee=lab2num('dexFee',0,5)/100,dir=$('dexDirection').value;const x=dir==='AB'?dexX:dexY,y=dir==='AB'?dexY:dexX;return {amount,fee,dir,x,y,...ammQuote(x,y,amount,fee)};}
function dexQuote(){dexPending=null;$('dexExecute').disabled=true;const q=readDex(),inToken=q.dir==='AB'?'A':'B',outToken=q.dir==='AB'?'B':'A';dexPending=q;lab2out('dexResult','Input: '+lab2fmt(q.amount)+' '+inToken+' · Fee: '+lab2fmt(q.amount*q.fee)+' '+inToken+' · Output: '+lab2fmt(q.out)+' '+outToken+' · Effective shortfall versus pre-trade spot (fee + price impact): '+lab2fmt(q.impact,2)+'%.');$('dexExecute').disabled=false;}
function dexExecute(){const q=readDex();if(!dexPending||JSON.stringify(q)!==JSON.stringify(dexPending))throw Error('Pool or inputs changed. Request a new quote.');if(q.dir==='AB'){dexX=q.newX;dexY=q.newY;}else{dexY=q.newX;dexX=q.newY;}dexPending=null;$('dexExecute').disabled=true;renderDex();lab2out('dexResult','Simulated swap executed. Received '+lab2fmt(q.out)+' '+(q.dir==='AB'?'B':'A')+'. Notice how the pool ratio changed.');lab2mark('DEX swap');}
function resetDex(){dexX=1000;dexY=1000;dexPending=null;$('dexExecute').disabled=true;renderDex();lab2out('dexResult','Pool reset.');}
function lendingMath(units,price,debt,threshold){const collateral=units*price,ratio=debt?collateral/debt:Infinity,health=debt?collateral*threshold/debt:Infinity,liquidPrice=units?debt/(units*threshold):Infinity;return {collateral,ratio,health,liquidPrice,liquidatable:debt>0&&health<1};}
function lendingUI(){const units=lab2num('lendUnits',.01,100000),price=lab2num('lendPrice',.01,1000000),debt=lab2num('lendDebt',0,100000000),threshold=lab2num('lendThreshold',1,99)/100;const q=lendingMath(units,price,debt,threshold);lab2out('lendResult','Collateral value: '+lab2fmt(q.collateral,2)+' units · Collateral ratio: '+(debt?lab2fmt(q.ratio*100,2)+'%':'No debt')+' · Health factor: '+(debt?lab2fmt(q.health,3):'No debt')+' · Threshold price: '+(debt?lab2fmt(q.liquidPrice,4):'Not applicable')+' · '+(q.liquidatable?'Below threshold: liquidation eligible in this model.':debt&&q.health===1?'Exactly at threshold.':'Not below threshold.'));lab2mark('DeFi lending');}
function lpMath(r){const held=1+r,pooled=2*Math.sqrt(r);return {held,pooled,loss:(pooled/held-1)*100};}
function lpUI(){const r=lab2num('lpRatio',.01,100);const q=lpMath(r);lab2out('lpResult','Relative price multiplier: '+lab2fmt(r)+'× · Holding value: '+lab2fmt(q.held)+' · Pool value: '+lab2fmt(q.pooled)+' · Difference versus holding: '+lab2fmt(q.loss,2)+'%.');lab2mark('Liquidity provider comparison');}
function stableUI(){const reserve=lab2num('stableReserve',0,100000000),supply=lab2num('stableSupply',.01,100000000),redeem=lab2num('stableRedeem',0,100000000);if(redeem>supply)throw Error('Redemptions cannot exceed outstanding tokens.');const paid=Math.min(redeem,reserve),left=reserve-paid,remaining=supply-paid;lab2out('stableResult','Initial reserve coverage: '+lab2fmt(reserve/supply*100,2)+'% · Redemption requests: '+lab2fmt(redeem)+' · Paid: '+lab2fmt(paid)+' · Unpaid: '+lab2fmt(redeem-paid)+' · Remaining reserves: '+lab2fmt(left)+' · Remaining tokens: '+lab2fmt(remaining)+'.');lab2mark('Stablecoin reserves');}
// Local-only illustrative token registry and optional file SHA-256.
let nftRegistry=[],nftBusy=false;
async function nftInputHash(){if(!globalThis.crypto?.subtle)throw Error('SHA-256 needs HTTPS or a compatible secure browser context.');const file=$('nftFile').files?.[0];if(file){if(file.size>10*1024*1024)throw Error('Choose a file no larger than 10 MB.');const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');}const text=$('nftText').value;if(!text.trim())throw Error('Enter sample content or select a file.');return sha256(text);}
function renderNfts(){ $('nftRegistry').replaceChildren();$('nftSelect').replaceChildren();if(!nftRegistry.length){el('p','No demo certificates created.',$('nftRegistry'));$('nftSelect').disabled=true;$('nftVerify').disabled=true;return;} $('nftSelect').disabled=false;$('nftVerify').disabled=false;nftRegistry.forEach(t=>{const d=el('div','',$('nftRegistry'));d.className='line';el('strong',t.id+' · '+t.title,d);el('p','Claimed issuer: '+t.issuer+' · Local timestamp: '+t.date,d);el('code',t.hash,d).className='hash';const o=el('option',t.id+' — '+t.title,$('nftSelect'));o.value=t.id;});}
async function nftMint(){if(nftBusy)return;nftBusy=true;try{if(nftRegistry.length>=20)throw Error('Demo registry limit: 20 certificates. Reset to continue.');const title=$('nftTitle').value.trim().slice(0,100),issuer=$('nftIssuer').value.trim().slice(0,100);if(!title||!issuer)throw Error('Enter a fictional artwork title and issuer.');const hash=await nftInputHash();const t={id:'NFT-DEMO-'+String(nftRegistry.length+1).padStart(3,'0'),title,issuer,hash,date:new Date().toISOString()};nftRegistry.push(t);renderNfts();$('nftSelect').value=t.id;lab2out('nftResult','Demo certificate created: '+t.id+'. Not minted or timestamped on a real blockchain.');lab2mark('NFT certificate');}finally{nftBusy=false;}}
async function nftVerify(){if(nftBusy)return;nftBusy=true;try{const t=nftRegistry.find(x=>x.id===$('nftSelect').value);if(!t)throw Error('Create a demo certificate first.');const hash=await nftInputHash();lab2out('nftResult',hash===t.hash?'MATCH: the current bytes have the same SHA-256 digest as the demo certificate. This is not proof of authorship.':'NO MATCH: the current digest differs from the recorded digest.');lab2mark('File integrity verification');}finally{nftBusy=false;}}
function resetNfts(){if(nftBusy)return;nftRegistry=[];renderNfts();lab2out('nftResult','Local demo certificates cleared.');}
const securityCases=[
['A support message asks for your wallet recovery phrase.',['Refuse and contact support through an independently verified channel','Share the phrase to confirm your identity','Enter it into a form linked in the message'],'Nobody needs your recovery phrase for routine support. Anyone obtaining it may gain control.'],
['A new website promises guaranteed 5% returns every day.',['Treat the guarantee and pressure as red flags; do not send funds','Invest quickly before the offer closes','Assume an on-chain record proves the offer is safe'],'Guaranteed extraordinary returns are a warning sign. Blockchain does not establish legitimacy.'],
['A site requests unlimited token spending permission for a small purchase.',['Stop and verify the contract and allowance','Approve because the purchase is small','Share your private key to cancel the request'],'An allowance can permit future token spending beyond the immediate purchase.'],
['An address copied from transaction history differs from the verified recipient.',['Reject the transfer and verify the full address and network','Use the address because the first letters match','Send more tokens to check'],'Address poisoning and clipboard substitution can misdirect transfers.'],
['A stranger offers to recover your stolen crypto for an advance fee.',['Avoid the stranger and seek independently verified help','Pay immediately to avoid losing your chance','Share your recovery phrase'],'Recovery scams target victims of earlier fraud. Recovery is never guaranteed.'],
['An NFT listing claims purchase automatically gives copyright.',['Check the actual licence and legal agreement','Assume the NFT includes all rights','Treat the token price as proof of copyright'],'Token ownership is separate from intellectual property rights.'],
['You receive an unexpected token and a link to claim a reward.',['Do not interact with the link; verify independently','Approve the unknown contract to investigate','Enter recovery words to unlock the reward'],'Unsolicited tokens and reward links can be lures.'],
['A token bridge advertises zero security risk.',['Examine its design and risks; no bridge is risk-free','Assume transfers are guaranteed','Ignore destination-network checks'],'Bridges can depend on contracts, validators and other security assumptions.'],
['A wallet popup asks you to sign a message you do not understand.',['Reject the signature until you understand its purpose','Sign because it does not look like a payment','Share your private key instead'],'Signatures may authorise actions even if they do not look like ordinary transfers.'],
['A stablecoin is trading below its intended peg.',['Recognise that redemption and market risks may remain','Assume a guaranteed return to the peg','Assume a central bank must cover the loss'],'A peg is a design objective, not a guarantee.']
];
let secOrder=[],secIndex=0,secScore=0,secLocked=false,secDone=false;
function startSecurity(){secOrder=shuffle(securityCases);secIndex=0;secScore=0;secLocked=false;secDone=false;renderSecurity();}
function renderSecurity(){const q=secOrder[secIndex];$('secOptions').replaceChildren();$('secNext').hidden=true;lab2out('secFeedback','');if(!q){lab2out('secCount','Assessment complete');lab2out('secPrompt','You scored '+secScore+' / '+secOrder.length+'.');return;}secLocked=false;lab2out('secCount','Scenario '+(secIndex+1)+' of '+secOrder.length+' · Score '+secScore);lab2out('secPrompt',q[0]);shuffle(q[1]).forEach(t=>button(t,()=>{if(secLocked||secDone)return;secLocked=true;const right=t===q[1][0];if(right)secScore++;stats.securityAnswered++;if(right)stats.securityCorrect++;save();[...$('secOptions').children].forEach(b=>{b.disabled=true;if(b.textContent===q[1][0])b.classList.add('correct');else if(b.textContent===t)b.classList.add('wrong');});lab2out('secFeedback',(right?'Correct! ':'Safer choice: '+q[1][0]+'. ')+q[2]);$('secNext').textContent=secIndex===secOrder.length-1?'Finish assessment':'Next scenario';$('secNext').hidden=false;},$('secOptions')));}
function nextSecurity(){if(!secLocked||secDone)return;secIndex++;if(secIndex===secOrder.length){secDone=true;stats.securitySessions++;stats.securityBest=Math.max(stats.securityBest,secScore);lab2mark('Security assessment');save();}renderSecurity();}
function tutorBuild(){const topic=$('tutorTopic').value==='custom'?$('tutorCustom').value.trim().slice(0,150)||'blockchain fundamentals':$('tutorTopic').value;$('tutorCustomWrap').hidden=$('tutorTopic').value!=='custom';$('tutorPrompt').value='Act as a patient blockchain educator. My level is '+$('tutorLevel').value+'. Teach me about '+topic+'. Use British English, plain explanations and practical fictional examples. Ask one question at a time, wait for my answer, explain any misunderstanding and then increase difficulty gradually. Include risks and distinguish cryptographic integrity from trust in real-world data. Never request private keys, recovery phrases, personal data or real transactions. Do not provide investment recommendations. After approximately 10 minutes, summarise three concepts and two points to revise. Start with a short question.';lab2out('tutorStatus','');}
async function copyTutor2(){const t=$('tutorPrompt');try{await navigator.clipboard.writeText(t.value);lab2out('tutorStatus','Instructions copied. Open ChatGPT, paste and send.');}catch(e){t.focus();t.select();lab2out('tutorStatus','Copy the selected instructions manually (Ctrl+C), then open ChatGPT.');}}
function initLab2(){
 if(!Array.isArray(stats.experiments))stats.experiments=[];
 $('merkleGo').onclick=lab2run('merkleGo',merkleUI);$('consensusGo').onclick=consensusUI;
 $('walletPreview').onclick=lab2run('walletPreview',walletPreview);$('walletConfirm').onclick=async()=>{if($('walletConfirm').disabled)return;try{walletConfirm();}catch(e){walletPending=null;$('walletConfirm').disabled=true;lab2out('walletResult',e.message);}};$('walletReset').onclick=resetWallet;
 ['walletFrom','walletTo','walletAmount','walletFee'].forEach(id=>$(id).oninput=()=>{walletPending=null;$('walletConfirm').disabled=true;});renderWallet();
 $('dexQuote').onclick=lab2run('dexQuote',dexQuote);$('dexExecute').onclick=()=>{if($('dexExecute').disabled)return;try{dexExecute();}catch(e){dexPending=null;$('dexExecute').disabled=true;lab2out('dexResult',e.message);}};$('dexReset').onclick=resetDex;
 ['dexAmount','dexDirection','dexFee'].forEach(id=>$(id).oninput=()=>{dexPending=null;$('dexExecute').disabled=true;});renderDex();
 [['lendGo',lendingUI],['lpGo',lpUI],['stableGo',stableUI],['nftMint',nftMint],['nftVerify',nftVerify]].forEach(([id,fn])=>$(id).onclick=lab2run(id,fn));
 $('nftReset').onclick=resetNfts;renderNfts();$('secStart').onclick=startSecurity;$('secNext').onclick=nextSecurity;
 ['tutorTopic','tutorLevel'].forEach(id=>$(id).onchange=tutorBuild);$('tutorCustom').oninput=tutorBuild;$('tutorCopy').onclick=copyTutor2;tutorBuild();
}
function resetLearningV2(){secOrder=[];secIndex=0;secScore=0;secLocked=false;secDone=true;$('secOptions').replaceChildren();$('secNext').hidden=true;lab2out('secCount','');lab2out('secPrompt','Select Start assessment to begin.');lab2out('secFeedback','');}
