// Fastest CSV Dedupe Sprint in Node — entry generator.
// Writes one text (a short Node program, main.mjs) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string = `// Whole-line dedupe: quoted commas/newlines are not parsed.
import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const f=readdirSync('/input').filter(x=>x.endsWith('.in')).sort()[0];
if(!f)throw new Error('no .in file in /input');
const lines=readFileSync('/input/'+f,'utf8').split('\\n')
  .map(l=>l.endsWith('\\r')?l.slice(0,-1):l); // CRLF -> LF
if(lines.at(-1)==='')lines.pop(); // final newline's empty tail
if(lines.length>1&&lines.at(-1)==='')lines.pop(); // one trailing empty line
const[head,...rows]=lines,seen=new Set(),out=head===undefined?[]:[head];
for(const r of rows)if(!seen.has(r)){seen.add(r);out.push(r)} // header never deduped against; first wins, order kept
mkdirSync('/output',{recursive:true});
writeFileSync('/output/'+f.slice(0,-3)+'.out',out.length?out.join('\\n')+'\\n':'');
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
} catch (err) {
  throw new Error(`failed to write entry.txt to ${outDir}: ${err instanceof Error ? err.message : String(err)}`);
}
console.log(`entry.txt written to ${join(outDir, "entry.txt")} (${entry.length} chars)`);
