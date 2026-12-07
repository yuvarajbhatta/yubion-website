import { build, context } from 'esbuild';
import { cp } from 'node:fs/promises';

await cp('public', 'dist', { recursive: true });
const options = {
  entryPoints: ['site.jsx'],
  bundle: true,
  outfile: 'dist/site.js',
  format: 'esm',
  minify: true,
  define: { 'process.env.NODE_ENV': '"production"' },
};

if (process.argv.includes('--serve')) {
  const builder = await context(options);
  await builder.watch();
  const { port } = await builder.serve({ servedir: 'dist', host: '127.0.0.1' });
  console.log(`Yubion preview: http://127.0.0.1:${port}`);
} else {
  await build(options);
}
