import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const output = path.join(root, 'dist');
const staticOutput = path.join(output, 'static');
const serverOutput = path.join(output, 'server');
const staticExtensions = new Set(['.html', '.js', '.css', '.jpg', '.jpeg', '.png', '.webp']);

fs.rmSync(output, {recursive: true, force: true});
fs.mkdirSync(staticOutput, {recursive: true});
fs.mkdirSync(serverOutput, {recursive: true});

for (const entry of fs.readdirSync(root, {withFileTypes: true})) {
  if (!entry.isFile() || !staticExtensions.has(path.extname(entry.name).toLowerCase())) continue;
  fs.copyFileSync(path.join(root, entry.name), path.join(staticOutput, entry.name));
}

fs.writeFileSync(
  path.join(serverOutput, 'index.js'),
  `export default {\n  fetch(request, env) {\n    return env.ASSETS.fetch(request);\n  },\n};\n`,
);

const files = fs.readdirSync(staticOutput);
if (!files.includes('index.html')) throw new Error('Static build is missing index.html');
const courseData = fs.readFileSync(path.join(root, 'course-data.js'), 'utf8');
const expectedModules = Number(courseData.match(/stats:\{modules:(\d+)/)?.[1]);
if (!Number.isInteger(expectedModules)) throw new Error('Static build could not read stats.modules from course-data.js');
const modulePages = files.filter(file => /^module-\d{2}[a-z]?\.html$/.test(file)).length;
if (modulePages !== expectedModules) {
  throw new Error(`Static build must contain all ${expectedModules} module pages (found ${modulePages})`);
}

console.log(`Built ${files.length} static assets and the Sites worker adapter.`);
