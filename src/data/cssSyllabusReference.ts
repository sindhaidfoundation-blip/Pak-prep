/**
 * FPSC CSS scheme reference.
 * The official PDF is authoritative; this file records scheme metadata only.
 * It does not claim that study notes have been audited against every syllabus point.
 */
export const CSS_OFFICIAL_SYLLABUS_URL =
  'https://www.fpsc.gov.pk/assets/media/2024-10-22-01-45-26-Syllabus_for_CE-2016_and_onwards.pdf';

export const CSS_COMPULSORY_PAPERS = [
  { name: 'English Essay', marks: 100 },
  { name: 'English (Precis and Composition)', marks: 100 },
  { name: 'General Science & Ability', marks: 100 },
  { name: 'Current Affairs', marks: 100 },
  { name: 'Pakistan Affairs', marks: 100 },
  { name: 'Islamic Studies OR Comparative Study of Major Religions (for non-Muslims)', marks: 100 },
] as const;

export const CSS_SELECTION_RULES = [
  'Main examination: 1,200 marks in total.',
  'Compulsory papers: 600 marks (six papers of 100 marks each).',
  'Optional papers: select subjects totalling 600 marks, following every group restriction.',
  'Group I: select exactly one 200-mark subject (codes 11–15).',
  'Group II: select one 200-mark subject (Physics or Chemistry), OR two 100-mark subjects (codes 18–21), totalling 200 marks.',
  'Groups III, IV, V, VI and VII: select exactly one 100-mark subject from each group.',
  'The Islamic Studies / Comparative Study alternative depends on candidate eligibility; confirm the applicable FPSC instructions.',
] as const;

export const CSS_CONTENT_COMPLETION_STANDARD = [
  'Every official FPSC syllabus heading and subheading is mapped to at least one lesson.',
  'Each mapped point has accurate, sufficiently detailed notes and definitions.',
  'Each topic has Pakistan/global examples, evidence and current updates where relevant.',
  'Each topic has critical analysis, counterarguments and an exam-oriented conclusion where appropriate.',
  'Each subject has original MCQs and written questions with verified answer explanations or marking guidance.',
  'Past-paper questions are mapped to syllabus points; provenance and year are recorded.',
  'Timed practice, answer review, revision summaries and progress tracking are available.',
  'A subject is marked complete only after a human syllabus audit and content-quality review.',
] as const;
