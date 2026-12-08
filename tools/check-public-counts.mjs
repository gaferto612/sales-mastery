import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();

const files = ['index.html', 'README.md', 'exercises.html', 'case-studies.html'];

console.log('=== CHECKING PUBLIC COUNTS ===');

files.forEach(file => {
  const filePath = path.join(rootDir, file);
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');

  console.log(`\n--- ${file} ---`);

  // Look for module counts (e.g. 43 modules, 43 research notes, 6 levels, 5 paths, 20 drills, 4 capstones, 17 cases)
  const moduleMatch = content.match(/(\d+)\s*(?:interactive\s*)?modules/i);
  const levelMatch = content.match(/(\d+)\s*(?:competency\s*)?levels/i);
  const pathMatch = content.match(/(\d+)\s*(?:learning\s*|role-based\s*)?paths/i);
  const drillMatch = content.match(/(\d+)\s*(?:practical\s*)?drills/i);
  const capstoneMatch = content.match(/(\d+)\s*(?:integrated\s*|real-world\s*)?capstones/i);
  const caseMatch = content.match(/(\d+)\s*(?:composite\s*|real-world\s*)?case/i);
  const researchMatch = content.match(/(\d+)\s*(?:evidence\s*|research\s*)?notes/i);

  console.log(`Modules count: ${moduleMatch ? moduleMatch[0] : 'N/A'}`);
  console.log(`Levels count: ${levelMatch ? levelMatch[0] : 'N/A'}`);
  console.log(`Paths count: ${pathMatch ? pathMatch[0] : 'N/A'}`);
  console.log(`Drills count: ${drillMatch ? drillMatch[0] : 'N/A'}`);
  console.log(`Capstones count: ${capstoneMatch ? capstoneMatch[0] : 'N/A'}`);
  console.log(`Cases count: ${caseMatch ? caseMatch[0] : 'N/A'}`);
  console.log(`Research notes count: ${researchMatch ? researchMatch[0] : 'N/A'}`);
});

// Check course-data.js
const courseDataJs = fs.readFileSync(path.join(rootDir, 'course-data.js'), 'utf8');
const researchDataJs = fs.readFileSync(path.join(rootDir, 'research-data.js'), 'utf8');

let courseObj = { SALES_MASTERY: {} };
new Function('window', courseDataJs)(courseObj);
new Function('window', researchDataJs)(courseObj);

const { modules, levels, paths, capstones, research } = courseObj.SALES_MASTERY;

console.log('\n--- course-data.js & research-data.js ---');
console.log(`Modules array length: ${modules.length}`);
console.log(`Levels array length: ${levels.length}`);
console.log(`Paths keys count: ${Object.keys(paths).length} (keys: ${Object.keys(paths).join(', ')})`);
console.log(`Capstones array length: ${capstones.length}`);
console.log(`Research keys count: ${Object.keys(research).length}`);
