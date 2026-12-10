import fs from 'node:fs';

const source = fs.readFileSync('src/data/cssCompulsorySyllabusMap.ts', 'utf8');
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
const blocks = [...source.matchAll(/\{\s*name:\s*'([^']+)'[\s\S]*?sourcePages:\s*'([^']+)'[\s\S]*?topics:\s*\[([\s\S]*?)\n\s*\]/g)];

for (const name of required) {
  if (!blocks.some(match => match[1] === name)) errors.push('Missing compulsory syllabus map: ' + name);
}
for (const match of blocks) {
  const [, name, sourcePages, topicBlock] = match;
  const topics = [...topicBlock.matchAll(/'([^']+)'/g)].map(item => item[1].trim());
  if (!/PDF p/.test(sourcePages)) errors.push(name + ': missing official PDF page reference');
  if (!topics.length) errors.push(name + ': no mapped syllabus topics');
  if (topics.some(topic => !topic)) errors.push(name + ': blank topic');
  if (new Set(topics).size !== topics.length) errors.push(name + ': duplicate topic label');
}
if (blocks.length !== required.length) errors.push('Expected ' + required.length + ' paper maps, found ' + blocks.length);

const optionalSource = fs.readFileSync('src/data/cssOptionalSyllabusSources.ts', 'utf8');
const optionalEntries = [...optionalSource.matchAll(/^\s*'([^']+)':\s*'([^']+)'/gm)];
if (optionalEntries.length !== 45) errors.push('Expected 45 optional source-page references, found ' + optionalEntries.length);
if (optionalEntries.some(entry => !entry[1].trim() || !entry[2].trim())) errors.push('Optional source-page map contains a blank name or page range');
if (new Set(optionalEntries.map(entry => entry[1])).size !== optionalEntries.length) errors.push('Optional source-page map contains duplicate subject names');

const optionalGroups = fs.readFileSync('src/data/cssOptionalSubjects.ts', 'utf8');
const expectedSubjects = [...optionalGroups.matchAll(/\{name:'([^']+)'/g)].map(match => match[1]);
if (expectedSubjects.length !== 45) errors.push('Expected 45 optional subject entries in app inventory, found ' + expectedSubjects.length);
const optionalBooks = fs.readFileSync('src/data/cssOptionalSubjectBooks.ts', 'utf8');
const bookNames = new Set([
  ...[...optionalBooks.matchAll(/^ '([^']+)': \{/gm)].map(match => match[1]),
  ...[...optionalBooks.matchAll(/^cssOptionalSubjectBooks\['([^']+)'\] = \{/gm)].map(match => match[1])
]);
for (const name of expectedSubjects) {
  if (!bookNames.has(name)) errors.push('Missing dedicated optional subject study module: ' + name);
}
if (bookNames.size !== 45) errors.push('Expected 45 optional subject study modules, found ' + bookNames.size);
for (const name of ['International Relations', 'History of USA', 'Sociology']) {
  if (!optionalBooks.includes("cssOptionalSubjectBooks['" + name + "'] = {")) errors.push('Missing newly added optional study module: ' + name);
}

const optionalMcqSource = fs.readFileSync('src/data/cssOptionalPracticeQuestions.ts', 'utf8');
const optionalMcqIds = [...optionalMcqSource.matchAll(/\{id:'([^']+)'/g)].map(match => match[1]);
const optionalMcqSubjects = [...optionalMcqSource.matchAll(/subject:'([^']+)'/g)].map(match => match[1]);
if (optionalMcqIds.length !== 90) errors.push('Expected 90 optional-subject starter MCQs (two per subject), found ' + optionalMcqIds.length);
if (new Set(optionalMcqIds).size !== optionalMcqIds.length) errors.push('Optional-subject MCQ IDs must be unique');
for (const name of expectedSubjects) {
  if (!optionalMcqSubjects.includes(name)) errors.push('Missing starter MCQs for optional subject: ' + name);
}
if (optionalMcqSubjects.length !== expectedSubjects.length * 2) errors.push('Expected exactly two starter MCQs per optional subject, found ' + optionalMcqSubjects.length);

const groupI = fs.readFileSync('src/data/cssOptionalGroupIMap.ts', 'utf8');
const groupISubjects = ['Accountancy & Auditing', 'Economics', 'Computer Science', 'Political Science', 'International Relations'];
for (const name of groupISubjects) {
  if (!groupI.includes("'" + name + "'")) errors.push('Missing Group I topic map: ' + name);
}
const groupIMapCount = [...groupI.matchAll(/sourcePages:\s*'[^']+'/g)].length;
const groupITopicCount = [...groupI.matchAll(/^\s*'[^']+',?$/gm)].length;
if (groupIMapCount !== 5) errors.push('Expected 5 Group I topic maps, found ' + groupIMapCount);
if (groupITopicCount < 100) errors.push('Expected at least 100 Group I topic labels, found ' + groupITopicCount);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('CSS syllabus validation passed: ' + blocks.length + ' compulsory/alternative paper maps, ' + optionalEntries.length + ' optional source-page references, ' + bookNames.size + ' optional study modules and ' + optionalMcqIds.length + ' optional starter MCQs.');
