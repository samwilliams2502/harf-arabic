// Harf daily reminder. `decide` writes send/date to GITHUB_OUTPUT; `send` pushes to every saved subscription.
import fs from 'node:fs';
import {createRequire} from 'node:module';
const VAPID_PUB='BEJ5gYZ-KbM_az1Y7cONEx1avssyzS6vKy1CgRWTk_dvLJPmEMIbwyXwW8OvZKoL9Pgb0NPvr8IFBm2JEEjX4JM';
const {GIST_ID,OWNER,FORCE}=process.env,mode=process.argv[2];
const out=(k,v)=>process.env.GITHUB_OUTPUT&&fs.appendFileSync(process.env.GITHUB_OUTPUT,`${k}=${v}\n`);
if(!GIST_ID){console.log('HARF_GIST_ID secret not set; nothing to do.');out('send','false');process.exit(0)}
const raw=f=>fetch(`https://gist.githubusercontent.com/${OWNER}/${GIST_ID}/raw/${f}?t=${Date.now()}`,{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null);
const push=await raw('harf-push.json');
if(!push||!push.subs||!push.subs.length){console.log('No reminder subscriptions saved yet.');out('send','false');process.exit(0)}
const tz=push.tz||'Europe/London',hour=push.hour??19,now=new Date();
const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
const date=`${parts.year}-${parts.month}-${parts.day}`,h=+parts.hour;
const P=await raw('harf-progress.json')||{};
const studied=!!(P.done&&P.done[date]&&Object.keys(P.done[date]).length);
// Pause Week freeze (P.frz without an end): nothing is due, so send nothing. The daily cap (P.pref.cap) limits the count shown.
const frozen=!!(P.frz&&P.frz.s&&!P.frz.e&&now.getTime()<(()=>{const[y,m,d]=P.frz.w.split('-').map(Number);return Date.UTC(y,m-1,d+7)})());
const cap=+((P.pref||{}).cap||0);
let due=frozen?0:Object.values(P.items||{}).filter(r=>r&&r.d&&r.d<=now.getTime()).length;if(cap)due=Math.min(due,cap);
if(mode==='decide'){const send=FORCE==='true'||(h>=hour&&!studied&&!frozen);console.log({date,localHour:h,hour,studied,due,send});out('send',send);out('date',date);process.exit(0)}
const webpush=createRequire(process.cwd()+'/')('web-push');
// Tolerate a pasted secret with spaces, line breaks, quotes or '=' padding.
const vkey=(process.env.VAPID_PRIVATE_KEY||'').replace(/[\s"'=]/g,'').replace(/\+/g,'-').replace(/\//g,'_');
if(!vkey){console.log('VAPID_PRIVATE_KEY secret is empty.');process.exit(1)}
webpush.setVapidDetails('https://samwilliams2502.github.io/harf-arabic/',VAPID_PUB,vkey);
const st=P.streak&&P.streak.n||0;
// iOS adds "from Harf Arabic" under the title of every web-app notification; it cannot be turned off.
const body=due?`${due===1?'1 quick review is':`${due} quick reviews are`} ready for you.${st>1?` You're on a ${st}-day streak, keep it rolling!`:' A few minutes and you are done.'}`:st>1?`You're on a ${st}-day streak! One quick letters test keeps it rolling.`:'One quick letters test today and you are a step closer to reading Arabic.';
const msg=JSON.stringify({title:'Time for Arabic',body,url:'./'});
let ok=0;for(const s of push.subs){try{await webpush.sendNotification(s.sub,msg,{TTL:6*3600});ok++}catch(e){console.log('push failed',e.statusCode,(e.body||'').slice(0,120))}}
console.log(`sent to ${ok}/${push.subs.length}`);if(!ok)process.exit(1);
