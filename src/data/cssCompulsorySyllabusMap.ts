/**
 * Compulsory-paper syllabus map, prepared against the official FPSC
 * CE-2016-and-onwards syllabus PDF. Topic labels are concise paraphrases.
 * This is a coverage checklist, not proof that lesson content is complete.
 */
export type CSSCompulsorySyllabusPaper = {
  name: string;
  aliases: string[];
  marks: 100;
  sourcePages: string;
  topics: string[];
};

export const CSS_COMPULSORY_SYLLABUS_MAP: CSSCompulsorySyllabusPaper[] = [
  {
    name: 'English Essay',
    aliases: ['English Essay'],
    marks: 100,
    sourcePages: 'PDF p. 4',
    topics: [
      'Research-based understanding of the chosen topic',
      'Interpretation of the prompt and a clear, defensible thesis',
      'Focused outline with a logical progression of arguments',
      'Relevant evidence, examples and balanced reasoning',
      'Coherent paragraphs, transitions and overall organisation',
      'Accurate expression, grammar, vocabulary and sentence control',
      'Appropriate essay style, tone and technical presentation',
      'A conclusion that follows from the argument and answers the prompt',
      'Timed writing, proofreading and revision under examination conditions'
    ]
  },
  {
    name: 'English (Precis and Composition)',
    aliases: ['English (Precis and Composition)'],
    marks: 100,
    sourcePages: 'PDF pp. 5–6',
    topics: [
      'Precis writing: compress a passage while preserving its central meaning',
      'Precis title: identify and express the controlling idea',
      'Reading comprehension: answer evidence-based questions from a passage',
      'Grammar and vocabulary: tense, articles, prepositions and conjunctions',
      'Grammar and vocabulary: punctuation, phrasal verbs, synonyms and antonyms',
      'Sentence correction: identify and minimally repair structural and punctuation errors',
      'Grouping words by similar or opposite meaning as instructed',
      'Pairs of words: explain distinctions between commonly confused words and use them correctly',
      'Translation: render Urdu sentences into accurate English, including idiom and structure'
    ]
  },
  {
    name: 'General Science & Ability',
    aliases: ['General Science & Ability'],
    marks: 100,
    sourcePages: 'PDF pp. 7–9',
    topics: [
      'Universe, galaxies, light years, solar system, Sun, Earth and astronomical units',
      'Eclipses, rotation, revolution and weather variables and variation',
      'Natural hazards: earthquakes, volcanoes, tsunamis, floods, avalanches, cyclones, tornadoes, drought and wildfires',
      'Disaster risk management',
      'Renewable and non-renewable energy, conservation and sustainable use',
      'Atomic structure, chemical bonding and electromagnetic radiation',
      'Modern materials and chemicals: ceramics, plastics, semiconductors, antibiotics, vaccines, fertilisers and pesticides',
      'Cell structure and function, including nucleus, mitochondria and ribosomes',
      'Biomolecules: proteins, lipids, carbohydrates and enzymes',
      'Plant and animal kingdoms: similarities and diversity',
      'Basic human physiology',
      'Common diseases and epidemics: polio, diarrhoea, malaria, hepatitis and dengue; causes and prevention',
      'Biofuel production concepts and methods',
      'Atmosphere, hydrosphere, biosphere and lithosphere',
      'Minerals, rocks, rock types, biomes, water cycle and plate tectonics',
      'Air pollutants: sources, causes and effects, including particulate matter, nitrogen and sulphur oxides and ozone',
      'Acid rain, ozone depletion, greenhouse effect and global warming',
      'Montreal Protocol, Kyoto Protocol and international air-pollution controls',
      'Water pollution, pollutant types, drinking-water quality and standards',
      'Land pollution, solid-waste management and disposal',
      'Remote sensing and GIS applications in environmental science',
      'Population planning',
      'Balanced diet: vitamins, carbohydrates, proteins, fats, minerals and fibre',
      'Food quality, nutrient bioavailability, additives, preservatives and antioxidants',
      'Food deterioration, adulteration, preservation and control',
      'Computer hardware/software, input-output processing and data storage',
      'Networks, internet standards, business software, social media and information systems',
      'Fundamentals of artificial intelligence',
      'Wireless, mobile, satellite, GPS and fibre-optic telecommunications',
      'Quantitative skills: arithmetic, algebra, geometry, averages, ratios, rates, percentages, angles, triangles, sets, remainders, equations and rounding',
      'Random sampling and quantitative problem-solving',
      'Logical reasoning from statements and systematic procedures',
      'Analytical reasoning, problem visualisation and evidence-based decisions',
      'Verbal, mechanical, numerical and social mental abilities'
    ]
  },
  {
    name: 'Current Affairs',
    aliases: ['Current Affairs'],
    marks: 100,
    sourcePages: 'PDF pp. 10–11',
    topics: [
      'Interpret current events using relevant historical, political and international context',
      'Pakistan domestic affairs: political developments',
      'Pakistan domestic affairs: economic developments',
      'Pakistan domestic affairs: social developments',
      'Pakistan relations with India, China, Afghanistan and Russia',
      'Pakistan relations with Muslim-world countries, including Iran, Saudi Arabia, Indonesia and Türkiye',
      'Pakistan relations with the United States',
      'Pakistan and regional/international organisations: UN, SAARC, ECO, OIC, WTO and GCC',
      'International security',
      'International political economy',
      'Human rights',
      'Climate and environment: global warming and international climate agreements',
      'World population trends and population policies',
      'Terrorism and counter-terrorism',
      'Global energy politics',
      'Nuclear proliferation and nuclear security',
      'Nuclear politics in South Asia',
      'International trade and multilateral trade negotiations',
      'Cooperation and competition in the Arabian Sea, Indian Ocean and Pacific Ocean',
      'Millennium Development Goals and development progress',
      'Globalisation',
      'Middle East crisis',
      'Kashmir issue',
      'Palestine issue'
    ]
  },
  {
    name: 'Pakistan Affairs',
    aliases: ['Pakistan Affairs', 'Pakistan Studies'],
    marks: 100,
    sourcePages: 'PDF pp. 12–14',
    topics: [
      'Ideology of Pakistan: meaning, historical context and intellectual foundations',
      'Muslim rule in the Subcontinent, decline and revival efforts',
      'Reform movements and institutions: Sheikh Ahmad Sirhindi, Shah Waliullah, Sayyid Ahmad Shaheed, Aligarh, Deoband, Nadwah, Sindh Madressah and Islamia College Peshawar',
      'Ideology in the speeches and statements of Allama Iqbal and Quaid-e-Azam Muhammad Ali Jinnah',
      'Land and people of Pakistan: geography, society, natural resources, agriculture, industry and education',
      'Pakistan and the changing regional environment',
      'Pakistan nuclear programme, safety, security and international concerns',
      'SAARC, ECO and SCO and Pakistan’s role',
      'Civil-military relations in Pakistan',
      'Economic challenges of Pakistan',
      'Non-traditional security threats and non-state actors',
      'Pakistan’s regional role',
      'Palestine issue',
      'Changing security dynamics and national-security challenges',
      'Political evolution since 1971',
      'Pakistan and the US-led war on terror',
      'Pakistan foreign policy after 9/11',
      'Evolution of the democratic system in Pakistan',
      'Ethnic issues and national integration',
      'Hydro-politics and domestic/regional water issues',
      'Pakistan’s national interest',
      'Challenges to sovereignty',
      'Energy problems and their effects',
      'Relations with neighbouring states other than India',
      'Pakistan–India relations since 1947',
      'Kashmir issue',
      'Afghanistan war since 1979 and its impacts, including post-2014 challenges',
      'Proxy wars and external actors',
      'Current economic conditions, latest Economic Survey, budgets and sectoral performance',
      'Recent constitutional/legal debates, amendments, legislation, important cases and higher courts',
      'Current social problems and responses: poverty, education, health and sanitation'
    ]
  },
  {
    name: 'Islamic Studies',
    aliases: ['Islamic Studies / Comparative Study of Major Religions', 'Islamic Studies', 'Islamiat', 'Islamic Studies / Comparative Study of Major Religions'],
    marks: 100,
    sourcePages: 'PDF pp. 15–19',
    topics: [
      'Concept of Islam, importance of Din and distinction between Din and religion',
      'Distinctive aspects and fundamental beliefs of Islam and their individual/social impact',
      'Worship and its spiritual, moral and social effects',
      'Seerah as a model for individual conduct, diplomacy, education, military strategy and peacemaking',
      'Human rights, status and dignity of women and men in Islam',
      'Islamic civilisation: meaning, essential elements and effects on individuals and communities',
      'Tawhid, self-purification, human dignity, equality, social justice, moral values, tolerance and rule of law',
      'Mutual influence of Islamic civilisation and the West; Islam’s role in the modern world',
      'Contemporary challenges of the Muslim world and extremism',
      'Public administration and good governance in Quran, Sunnah and Fiqh',
      'Shura, legislation and sources of Islamic law',
      'Governance under the Rightly Guided Caliphs and selected letters of Hazrat Umar and Hazrat Ali',
      'Responsibilities of civil servants and accountability (hisbah)',
      'Islamic social, political, economic, judicial and administrative systems',
      'Ijma and Ijtihad'
    ]
  },
  {
    name: 'Comparative Study of Major Religions',
    aliases: ['Islamic Studies / Comparative Study of Major Religions', 'Comparative Study of Major Religions'],
    marks: 100,
    sourcePages: 'PDF pp. 20–22',
    topics: [
      'Definitions of religion, emergence of religious studies and theological versus academic approaches',
      'World religious landscape',
      'Hinduism: history, Indus Valley, Vedic traditions and reform movements',
      'Hindu scriptures: Vedas, Upanishads, Smriti, Sutras, Puranas, Ramayana and Mahabharata',
      'Hindu doctrines: Dharma, Vedanta, Karma, transmigration and Moksha',
      'Hindu paths to liberation, deities, major sects, caste system and stages of life',
      'Buddhism: life of Gautama Buddha, origins and spread',
      'Buddhist scriptures: Tripitaka and its divisions',
      'Buddhist doctrines: Three Jewels, Four Noble Truths and Eightfold Path',
      'Buddhist sects and contemporary Buddhism',
      'Judaism: history from Abraham and Moses, diaspora and historical development',
      'Jewish scriptures: Tanakh, Torah, Prophets, Writings, Mishnah and Talmud',
      'Jewish beliefs, Ten Commandments, festivals, worship and major movements',
      'Christianity: Jewish background, Jesus, Paul, church formation, spread and reform',
      'Christian scriptures: Old and New Testaments',
      'Christian doctrines: Original Sin, Incarnation, Crucifixion, Resurrection, Atonement and Trinity',
      'Christian denominations, festivals, worship, sacraments and modern trends',
      'Islam: historical background, Seerah and era of the Rightly Guided Caliphs',
      'Islamic scriptures: Quran and Hadith',
      'Islamic creed: Tawhid, Risalah, Akhirah, angels, earlier scriptures, predestination and human responsibility',
      'Five Pillars of Islam',
      'Islamic teachings: equality, simplicity, purity, patience, moderation, social justice, Jihad and tolerance',
      'Islamic sects and schools',
      'Contemporary Islamic movements and tendencies'
    ]
  }
];
