# CSS Subject Verification Report

**Repository reviewed:** `sindhaidfoundation-blip/Pak-prep`  
**Branch:** `css-textbook-expansion`  
**Verification basis:** FPSC Revised Scheme and Syllabus for CSS Competitive Examination (CE-2016 and onwards), as listed on the FPSC CSS Syllabi page. Checked 10 December 2026.

Official references:
- FPSC CSS syllabi page: https://www.fpsc.gov.pk/Syllabuses?section=CSS+Syllabi
- FPSC revised syllabus PDF: https://www.fpsc.gov.pk/assets/media/2024-10-22-01-45-26-Syllabus_for_CE-2016_and_onwards.pdf
- FPSC previous CSS question papers: https://www.fpsc.gov.pk/Schedule?section=Previous+Question+Papers%2FCSS

## Result

**All six compulsory paper names and all 45 optional subject names are present in the repository's subject catalogue.** The optional subjects are distributed across the correct seven groups. The subject-name inventory is therefore complete against the official scheme reviewed.

This is a subject-list verification only. It does **not** certify that the app's notes or textbooks cover the complete detailed syllabus.

## Compulsory papers — 600 marks

| FPSC paper | Marks | Repository status |
|---|---:|---|
| English Essay | 100 | Dedicated essay section (31 study essays) |
| English (Precis and Composition) | 100 | Structured guide |
| General Science & Ability | 100 | Structured guide |
| Current Affairs | 100 | Structured guide |
| Pakistan Affairs | 100 | Structured guide |
| Islamic Studies OR Comparative Study of Major Religions (for non-Muslim candidates) | 100 | Combined guide entry; should be presented as two selectable syllabus routes |

**Important correction:** Everyday Science, American Politics and International Relations are useful supplementary study sections in the app, but they are not additional compulsory CSS papers. Pakistan's Foreign Policy is also a supplementary study module, not a separate compulsory paper.

## Optional subjects — 600 marks

### Group I — select one subject of 200 marks

- Accountancy & Auditing
- Economics
- Computer Science
- Political Science
- International Relations

Repository: all five listed.

### Group II — select 200 marks

- Physics — 200
- Chemistry — 200
- Applied Mathematics — 100
- Pure Mathematics — 100
- Statistics — 100
- Geology — 100

**Selection rule:** select Physics or Chemistry (one 200-mark subject), OR select two of the four 100-mark subjects. The app's generic wording “select subject(s) totalling 200 marks” should be made explicit so candidates do not misunderstand the permitted combination.

Repository: all six listed.

### Group III — select one subject of 100 marks

- Business Administration
- Public Administration
- Governance & Public Policies
- Town Planning & Urban Management

Repository: all four listed.

### Group IV — select one subject of 100 marks

- History of Pakistan & India
- Islamic History & Culture
- British History
- European History
- History of USA

Repository: all five listed.

### Group V — select one subject of 100 marks

- Gender Studies
- Environmental Sciences
- Agriculture & Forestry
- Botany
- Zoology
- English Literature
- Urdu Literature

Repository: all seven listed.

### Group VI — select one subject of 100 marks

- Law
- Constitutional Law
- International Law
- Muslim Law & Jurisprudence
- Mercantile Law
- Criminology
- Philosophy

Repository: all seven listed.

### Group VII — select one subject of 100 marks

- Journalism & Mass Communication
- Psychology
- Geography
- Sociology
- Anthropology
- Punjabi
- Sindhi
- Pashto
- Balochi
- Persian
- Arabic

Repository: all eleven listed.

## Repository content status — separate from subject-name verification

- `src/data/cssSubjectBooks.ts` contains eight structured guide entries. Six correspond to the six compulsory papers; Everyday Science and American Politics are supplementary guides.
- `src/data/cssOptionalSubjectBooks.ts` contains 42 optional-subject textbook module entries.
- International Relations, History of USA and Sociology are identified in the app as separate dedicated-notes sections rather than entries in the 42-module optional-book object.
- `src/data/cssOptionalSubjects.ts` lists 45 optional subjects; its current catalogue type uses `outline-only` for 42 and `related-notes` for three. This is a content-status warning: outlines and related notes are not proof of complete textbooks.

## Changes required before textbook writing

1. Keep the six compulsory papers visually distinct from supplementary study modules.
2. Display Islamic Studies and Comparative Study of Major Religions as the official alternative route, with the non-Muslim eligibility note.
3. Spell out Group II's permitted selection combinations.
4. Retain all 45 optional subjects and their official group allocations.
5. Add a syllabus-version/date checked field to every subject.
6. Audit each subject's detailed syllabus point by point before marking its textbook complete.
7. Use FPSC past papers as the paper-practice index; do not label unverified questions as official past-paper questions.

**Verification conclusion:** Subject inventory passes. Detailed syllabus coverage and textbook completeness remain unverified and require a separate subject-by-subject content audit.
