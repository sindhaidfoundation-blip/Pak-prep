# CSS syllabus completion audit

## Authoritative baseline

Use the Federal Public Service Commission's **Revised Scheme and Syllabus for CSS Competitive Examination (CE-2016 and onwards)** as the baseline. The official FPSC syllabus page was listed as updated on 29 December 2025 when checked for this work.

- Official FPSC syllabus page: https://www.fpsc.gov.pk/Syllabuses?section=CSS+Syllabi
- Official syllabus PDF: https://www.fpsc.gov.pk/assets/media/2024-10-22-01-45-26-Syllabus_for_CE-2016_and_onwards.pdf

The published scheme is a 1,200-mark written examination: 600 compulsory marks and 600 optional marks. There are six compulsory papers. The optional selection must obey the group restrictions in the official PDF; a list of subjects alone is not enough to validate a candidate's combination.

## Existing Pak-Prep inventory (baseline, not a completion claim)

- Six compulsory paper slots are represented in the CSS library, with an additional comparative-religions alternative for eligible non-Muslim candidates.
- The app currently reports 45 optional subjects across seven groups.
- The app now has dedicated textbook-style study modules for all 45 optional subjects. Forty-two modules existed before this update; International Relations, History of USA and Sociology were added as eight-chapter original study modules in the current branch.
- The eight compulsory subject-guide entries are not eight separate FPSC compulsory papers; the inventory includes overlapping/alternate and supplementary guide material.
- Existing outlines and chapter counts do not prove exact official syllabus-point coverage.

## Work completed in the current implementation branch

- Added a machine-readable compulsory-paper map in `src/data/cssCompulsorySyllabusMap.ts` for English Essay, Precis & Composition, General Science & Ability, Current Affairs, Pakistan Affairs, Islamic Studies and the eligible-candidate Comparative Religions alternative.
- The map is based on the official PDF page ranges shown in the app and paraphrases the syllabus headings into auditable checklist points.
- The CSS-PMS subject detail screen now displays the relevant official checklist when a compulsory paper is opened.
- Added official FPSC PDF page references for all 45 optional subjects and display each reference on its subject screen. These are source-navigation references only; optional topic-by-topic mapping is still pending.
- Added Group I detailed topic maps for all five 200-mark subjects.
- Added an optional-subject chapter index to the app for Groups II–VII, using the existing original textbook chapters and section headings. This index helps navigate learning material but is explicitly not represented as a line-by-line official FPSC syllabus audit.
- Added dedicated textbook-style modules for International Relations, History of USA and Sociology so every optional subject has a study module entry.
- Added 90 original starter MCQs (two per optional subject) and connected them to the CSS optional-subject screen. These are practice questions, not official past-paper questions; this is a starter bank, not full topic-by-topic MCQ coverage.
- Every displayed checklist point is explicitly labelled **MAPPED — LESSON / PRACTICE QA PENDING**. No point is falsely marked complete merely because it appears in this map.

The compulsory mapping pass and Group I optional mapping are present. The new three optional modules improve subject availability, but Groups II–VII still need a point-by-point audit against every official FPSC subheading. The content, practice, current-affairs, mock-exam and human-QA gates below also remain open.

## Required completion gates

A paper must not be labelled **100% syllabus covered** until all of these gates pass:

1. **Point-by-point mapping:** transcribe and map every applicable official syllabus heading/subheading to a lesson identifier. Preserve the official wording in the internal audit map and link each item to its source page/section.
2. **Content depth:** every point has accurate explanations, key terms, relevant theories/concepts, examples and critical analysis appropriate to the paper.
3. **Current affairs integrity:** time-sensitive facts carry dates and reliable primary/authoritative sources; old examples are not presented as current.
4. **Practice:** each topic is linked to an adequate bank of original MCQs and written questions; answers/explanations are checked. The current 90 optional starter MCQs are only a baseline (two per subject), not a complete practice bank. Do not label generated questions as official past-paper questions.
5. **Past papers:** import only lawfully reusable material or link to the original source. Record year, paper, question, source URL and syllabus mapping.
6. **Exam simulation:** provide timed full-paper practice, word/time guidance, answer review rubrics and progress analytics.
7. **Revision:** provide topic summaries, spaced revision prompts and a visible learner completion record.
8. **Quality assurance:** run TypeScript checks, content validators, screen-flow checks and a human subject-expert review before marking a paper complete.

## Subject inventory

The live app's `cssOptionalGroups` array is the canonical optional-paper inventory for the UI. The six compulsory slots and optional-group selection rules are defined in `src/data/cssSyllabusReference.ts`. Keep this inventory aligned with the official FPSC PDF whenever FPSC issues a revised scheme.

## Status policy

Use these labels consistently:

- **Not audited:** no point-by-point comparison has been completed.
- **Mapped:** every official point has a lesson mapping, but lesson quality may still be under review.
- **Content complete:** mapped points have complete notes and required examples.
- **Practice complete:** topic practice, verified explanations and past-paper mapping are present.
- **QA passed:** automated checks and a documented human review are complete.

Do not infer any of these statuses from chapter counts. Do not promise exam success; the product can promise transparent syllabus coverage and preparation tools, not a result.
