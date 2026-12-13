import {build, context} from 'esbuild';
import {copyFile, mkdir} from 'node:fs/promises';
await mkdir('dist', {recursive:true});
await Promise.all(['index.html', 'style.css', 'logo.svg'].map(name => copyFile(name, 'dist/' + name)));
const options = {entryPoints:['app.jsx'], bundle:true, minify:true, outfile:'dist/app.js'};
if (process.argv.includes('--serve')) {
  const app = await context(options);
  const {port} = await app.serve({servedir:'dist', host:'127.0.0.1', port:3101});
  console.log('Golden Hour: http://127.0.0.1:' + port);
} else {
  await build(options);
}

