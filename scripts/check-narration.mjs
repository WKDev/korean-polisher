// 듣는 글의 숫자와 말끝을 확인한다. 단락은 빈 줄로 나눈다.
//   node check-narration.mjs <전.txt> [후.txt]
// 단락 수나 숫자가 다르면 종료 코드 1. 말끝은 참고로만 알린다.
import fs from 'fs';
const [A,B]=process.argv.slice(2);
if(!A){console.error('사용법: node check-narration.mjs <전.txt> [후.txt]');process.exit(2)}
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n\s*\r?\n/).map(p=>p.replace(/\s+/g,' ').trim());
const nums=s=>(s.match(/\d+(?:[.,]\d+)*/g)??[]).sort().join(' ');
const sentences=p=>p.split(/(?<=[.?!][”’"']?)\s+/).filter(Boolean);
function endings(ps){let run=0,max=0,from=0,start=0;
 ps.forEach((p,i)=>sentences(p).forEach(s=>{if(/다\.[”’"']?$/.test(s)){if(!run)start=i+1;run++;if(run>max){max=run;from=start}}else run=0}));
 return {max,from,de:ps.join(' ').match(/는데요\./g)?.length??0}}
const show=(name,ps)=>{const e=endings(ps);console.log(`${name}: ${ps.length}단락, "~다." 최장 ${e.max}문장 연속${e.max?` (${e.from}단락부터)`:''}, "~는데요." ${e.de}번`)};
const a=read(A);show('전',a);
if(B){const b=read(B);let bad=0;show('후',b);
 if(a.length!==b.length){console.log(`단락 수가 다릅니다: ${a.length} -> ${b.length}`);bad++}
 else a.forEach((x,i)=>{if(nums(x)!==nums(b[i])){bad++;console.log(`${i+1}단락 숫자: [${nums(x)}] -> [${nums(b[i])}]`)}});
 console.log(`길이 ${(b.join('').length/a.join('').length).toFixed(2)}배`);process.exit(bad?1:0)}
