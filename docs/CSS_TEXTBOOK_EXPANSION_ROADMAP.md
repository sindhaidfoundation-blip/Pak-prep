# CSS Textbook Expansion — Editorial Roadmap

## Purpose

Turn the CSS-PMS area into a syllabus-led learning library that can support independent preparation. A subject is not considered a complete textbook merely because it has a topic outline, a short note, a generic paragraph, or a list of recommended books.

This roadmap is an editorial control document. It does not claim that the current library is already complete.

## Official syllabus baseline

- Use the Federal Public Service Commission (FPSC) CSS syllabus and examination rules as the controlling source.
- Verify the live FPSC syllabus before each content release: https://www.fpsc.gov.pk/Syllabuses
- Keep compulsory and optional subject rules, marks, group restrictions, and paper format separate from provincial PMS rules.
- Record the syllabus version/date checked in each subject's metadata.
- Do not reproduce copyrighted commercial textbooks or paid question banks. Write original explanations and cite/link lawful primary and open sources.

## Existing repository inventory (initial code review)

- The app already has structured compulsory-subject study books in `src/data/cssSubjectBooks.ts`.
- The compulsory book object currently contains eight subject entries, including some supplemental guides (for example Everyday Science and American Politics) that are not separate compulsory CSS papers.
- The app has a dedicated English Essay section with 31 essay study entries.
- Optional-subject content is stored in `src/data/cssOptionalSubjectBooks.ts`; the subject-group catalogue is in `src/data/cssOptionalSubjects.ts`.
- Sociology, History of USA and International Relations also have dedicated material in separate parts of the app.
- Several optional subject entries are labelled as outline-only or related notes in the catalogue. A catalogue topic list is not equivalent to chapter-level textbook coverage.
- Existing textbook records use chapter/section/analysis/conclusion/answer-focus structures. Some later generated material is still generic and needs subject-specific rewriting, worked examples and syllabus-point verification.

## Definition of a textbook-complete subject

A subject can be marked **Textbook complete — syllabus checked** only when all of the following are present:

1. **Syllabus map:** every official syllabus heading and subheading is mapped to one or more chapters.
2. **Chapter teaching:** clear definitions, foundational concepts, context, mechanisms, classifications and explanations in original prose.
3. **Depth:** competing theories, schools of thought, thinkers, debates, case studies, and limitations where relevant.
4. **Pakistan application:** relevant constitutional provisions, institutions, history, policy examples, provincial/federal context and local case studies.
5. **Global application:** relevant comparative examples and international developments where appropriate.
6. **Evidence:** reliable citations or source links for laws, statistics, dates, quotations and current claims. Time-sensitive facts carry an “updated on” date.
7. **Learning aids:** key terms, timelines, tables/diagrams where useful, chapter summaries and revision points.
8. **Exam practice:** original MCQs, short questions, analytical questions, past-paper mapping and at least one timed answer task per major topic.
9. **Answer guidance:** answer plans, command-word guidance, evaluation criteria and sample outlines. Any model answer must be labelled as an original study example, not an official FPSC answer.
10. **Quality review:** factual, language, syllabus and copyright checks before status changes to complete.

## Required chapter template

Each chapter should contain:

- Learning outcomes
- Why the topic matters for the CSS paper
- Core concepts and definitions
- Detailed explanation with numbered subheadings
- Theoretical or historical development
- Pakistan-focused application
- Comparative/international perspective where relevant
- Evidence, case studies and source notes
- Critical analysis: arguments, counterarguments and limitations
- Chapter summary
- Key terms
- Revision questions
- Original MCQs with answer explanations
- CSS past-paper mapping (year/question only after verification)
- A timed answer-writing task and marking rubric

## Release sequence

### Phase 1 — Compulsory papers

1. English Essay
2. English Precis and Composition
3. General Science & Ability
4. Current Affairs
5. Pakistan Affairs
6. Islamic Studies / Comparative Study of Major Religions

For each paper: map the complete FPSC syllabus first, then expand and review chapters. Current Affairs must be maintained as a dated, regularly refreshed supplement rather than treated as a static textbook.

### Phase 2 — Optional papers

Work through all seven FPSC optional groups. Preserve group selection rules and marks exactly as published by FPSC. Complete one subject at a time; do not label outline-only content as a textbook.

### Phase 3 — Exam practice and maintenance

- Verified year-wise past-paper index
- Topic-to-past-paper mapping
- Timed mock papers and answer-writing practice
- MCQ explanations
- Current-affairs update log
- Annual syllabus and rule review

## Content status labels

- **Outline:** topic headings only.
- **Notes:** selected explanatory material; not full syllabus coverage.
- **Textbook draft:** chapter-based original explanations exist but syllabus mapping/review is incomplete.
- **Syllabus checked:** every official syllabus point is mapped and reviewed.
- **Textbook complete:** all chapter, evidence, learning-aid and exam-practice requirements are met.
- **Needs update:** content is time-sensitive or a source/rule has changed.

Never display “complete” solely because a fixed number of chapters exists.

## Source hierarchy

1. FPSC syllabus, rules, notices and official past papers.
2. Constitution of Pakistan, statutes, judgments, official gazettes and government publications.
3. UN, World Bank, IMF, WTO, WHO, IPCC and other relevant intergovernmental primary publications.
4. Peer-reviewed academic books and journals, with bibliographic details.
5. Reputable journalism for current examples, clearly distinguished from primary evidence.

## First implementation priorities

- Audit every compulsory and optional subject against the current official FPSC syllabus.
- Replace generic filler sections with subject-specific teaching content.
- Expand the six compulsory papers into complete chapter-based textbooks.
- Convert the three separate notes areas (Sociology, History of USA and International Relations) into the same structured textbook format.
- Review every optional module for syllabus coverage, factual depth, examples, references and exam practice.
- Add visible status and “last reviewed” metadata so learners can distinguish a draft from a verified textbook.
