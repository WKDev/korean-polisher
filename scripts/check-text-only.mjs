// 한글 문자열 말고 바뀐 코드가 있는지 TypeScript 구문 단위로 비교한다.
//   node check-text-only.mjs <저장소> [기준 커밋=HEAD] [경로=.]
// 저장소(또는 [경로])에 typescript가 설치되어 있어야 한다. 차이가 있으면 종료 코드 1.
import {createRequire} from 'module';import fs from 'fs';import path from 'path';import {execFileSync} from 'child_process';
const R=path.resolve(process.argv[2]??'.'),BASE=process.argv[3]??'HEAD',SUB=process.argv[4]??'.';
if(!/^[\w./^~-]+$/.test(BASE)||BASE.startsWith('-'))throw new Error('기준 커밋 이름이 이상합니다');
const ts=createRequire(path.join(R,SUB,'package.json'))('typescript');
const ko=/[가-힣]/;
function toks(src,f){src=src.replace(/\r\n/g,'\n');const sf=ts.createSourceFile(f,src,99,true,f.endsWith('x')?4:3);const out=[];
 (function v(n){if(n.kind>=ts.SyntaxKind.FirstJSDocNode&&n.kind<=ts.SyntaxKind.LastJSDocNode)return;
  if(ts.isTemplateExpression(n)){const all=n.head.text+n.templateSpans.map(s=>s.literal.text).join('');
   out.push(ko.test(all)?'TPL_KO['+n.templateSpans.map(s=>s.expression.getText(sf)).sort().join('|')+']':n.getText(sf));
   return;}
  if(ts.isStringLiteralLike(n)){out.push(ko.test(n.text)?'KO':JSON.stringify(n.text));return}
  if(ts.isJsxText(n)){const t=n.text.trim();if(t)out.push(ko.test(t)?'KOX':'X:'+t);return}
  if(n.getChildCount(sf)===0){out.push(n.getText(sf));return}
  n.getChildren(sf).forEach(v)})(sf);return out}
const files=execFileSync('git',['diff','--name-only','--diff-filter=M',BASE,'--',SUB],{cwd:R}).toString().trim().split('\n').filter(f=>/\.[jt]sx?$/.test(f));
let bad=0;for(const f of files){const a=toks(execFileSync("git",["show",`${BASE}:${f}`],{cwd:R,maxBuffer:1e8}).toString(),f),b=toks(fs.readFileSync(path.join(R,f),'utf8'),f);
 let i=0;while(i<a.length&&a[i]===b[i])i++;if(i<a.length||i<b.length){let x=a.length,y=b.length;while(x>i&&y>i&&a[x-1]===b[y-1]){x--;y--}
 bad++;console.log(`\n## ${f}\n- ${a.slice(Math.max(0,i-3),x+2).join(' ').slice(0,900)}\n+ ${b.slice(Math.max(0,i-3),y+2).join(' ').slice(0,900)}`)}}
console.log(`${files.length}개 파일 중 ${bad}개에서 한글 밖의 차이`);process.exit(bad?1:0);
