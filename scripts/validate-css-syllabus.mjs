import fs from 'node:fs';

const file = 'src/data/cssCompulsorySyllabusMap.ts';
const source = fs.readFileSync(file, 'utf8');
const required = [
  'English Essay',
  'English (Precis and Composition)',
  'General Science & Ability',
  'Current Affairs',
  'Pakistan Affairs',
  'Islamic Studies',
  'Comparative Study of Major Religions'
];
const errors = [];
const seen = new Set();
const blocks = [...source.matchAll(/\{\s*name:\s*'([^']+)'[\s\S]*?sourcePages:\s*'([^']+)'[\s\S]*?topics:\s*\[([\s\S]*?)\n\s*\]/g)];

for (const name of required) {
  if (!blocks.some(match => match[1] === name)) errors.push('Missing compulsory syllabus map: ' + name);
}
for (const match of blocks) {
  const [, name, sourcePages, topicBlock] = match;
  if (!sourcePages || !/PDF p/.test(sourcePages)) errors.push(name + ': missing official PDF page reference');
  const topics = [...topicBlock.matchAll(/^\s*'((?:\\\\.|[^'])*)',?\s*$/gm)].map(item => item[1].trim());
  if (!topics.length) errors.push(name + ': no mapped syllabus topics');
  if (topics.some(topic => !topic)) errors.push(name + ': blank topic');
  if (new Set(topics).size !== topics.length) errors.push(name + ': duplicate topic label');
  seen.add(name);
}
if (blocks.length !== required.length) errors.push('Expected ' + required.length + ' paper maps, found ' + blocks.length);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
const optionalSourceFile = 'src/data/cssOptionalSyllabusSources.ts';
const optionalSource = fs.readFileSync(optionalSourceFile, 'utf8');
const optionalEntries = [...optionalSource.matchAll(/^\\s*'([^']+)':\\s*'([^']+)'/gm)];
if (optionalEntries.length !== 45) errors.push('Expected 45 optional source-page references, found ' + optionalEntries.length);
if (optionalEntries.some(entry => !entry[1].trim() || !entry[2].trim())) errors.push('Optional source-page map contains a blank name or page range');
if (new Set(optionalEntries.map(entry => entry[1])).size !== optionalEntries.length) errors.push('Optional source-page map contains duplicate subject names');
if (errors.length) {
  console.error(errors.join('\\n'));
  process.exit(1);
}
console.log('CSS syllabus validation passed: ' + blocks.length + ' compulsory/alternative paper maps and ' + optionalEntries.length + ' optional source-page references.');
