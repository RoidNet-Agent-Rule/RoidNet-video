import path from 'node:path';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
// Same rule as rec.mjs: the output directory comes from the first argument or CLIP_OUT.
const OUT = path.resolve(process.argv[2] || process.env.CLIP_OUT || 'assets/clips');
const names = process.argv.slice(2);
for (const name of names) {
  const dir = path.join(OUT, name);
  const ts = JSON.parse(fs.readFileSync(`${dir}/ts.json`, 'utf8'));
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg')).sort();
  const lines = [];
  for (let i = 0; i < files.length; i++) {
    const d = i + 1 < ts.length ? Math.max(0.008, ts[i + 1] - ts[i]) : 0.033;
    lines.push(`file '${dir}/${files[i]}'`, `duration ${d.toFixed(4)}`);
  }
  lines.push(`file '${dir}/${files[files.length - 1]}'`);
  fs.writeFileSync(`${dir}/list.txt`, lines.join('\n'));
  execFileSync('ffmpeg', ['-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',`${dir}/list.txt`,'-vsync','vfr','-vf','scale=780:-2','-pix_fmt','yuv420p','-c:v','libx264','-crf','20','-an',path.join(OUT, `${name}.mp4`)], {stdio:'inherit'});
  const dur = execFileSync('ffprobe', ['-v','error','-show_entries','format=duration','-of','csv=p=0',path.join(OUT, `${name}.mp4`)]).toString().trim();
  console.log(name, files.length, 'frames ->', dur, 's');
  fs.rmSync(dir, {recursive: true, force: true});
}
