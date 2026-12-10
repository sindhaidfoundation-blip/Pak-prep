import type { CSSBookChapter } from './cssSubjectBooks';

/**
 * Additional original textbook chapters for the CSS subject modules.
 * Designed for conceptual study and answer practice; not official FPSC model answers.
 */
export const cssSubjectBookExpansion: Record<string, CSSBookChapter[]> = {
  'English (Precis and Composition)': [
    {
      title: 'Précis examination strategy and timed practice',
      introduction: 'A strong précis is produced through a repeatable reading and editing process. Under examination conditions, candidates must allocate time to understanding the passage, planning its structure, drafting and checking the final word count.',
      sections: [
        { title: 'A step-by-step examination method', body: 'Read the passage once for its overall argument and again to identify the thesis, supporting reasons, qualifications and conclusion. Give each paragraph a short margin label. Group repeated ideas, distinguish essential reasoning from illustrations, and prepare a one-sentence central statement. Draft in a logical sequence using your own words. Check that the result can be understood without the original passage and that no important qualification has been lost.' },
        { title: 'Common weaknesses and how to correct them', body: 'A précis loses marks when it copies the source, adds personal opinion, changes the author’s position, uses vague generalisations or ignores the word limit. A paragraph-by-paragraph summary is not necessarily a précis: the final version must present the whole argument as one coherent piece. Remove examples only when their underlying point is retained. Count words according to the examination instructions and leave time to check grammar, title and fidelity.' }
      ],
      analysis: 'The best preparation is deliberate practice followed by diagnosis. Compare each draft with the original and record whether errors concern selection, compression, sequence, grammar or word count.',
      conclusion: 'A disciplined process makes précis writing accurate, concise and manageable even under time pressure.',
      answerFocus: 'Practise with unseen passages; write a thesis sentence first, preserve logical links and check the final draft against the source.'
    },
    {
      title: 'Precis composition: vocabulary, cohesion and sentence craft',
      introduction: 'Competitive examination writing requires more than grammatical correctness. Candidates must select exact words, connect ideas naturally and construct sentences that communicate complex relationships without unnecessary length.',
      sections: [
        { title: 'Vocabulary, register and collocation', body: 'Choose a word according to its meaning, tone and normal usage with neighbouring words. Formal writing generally avoids slang, inflated expressions and emotional exaggeration. Learn vocabulary in context: record the word, its part of speech, a common collocation, a near-synonym and an original sentence. A synonym is not always interchangeable because words differ in intensity and connotation. Prefer a familiar precise word over an impressive but inaccurate one.' },
        { title: 'Cohesion, transitions and sentence variety', body: 'Cohesion is created through clear pronoun reference, repeated key terms where needed, logical connectors and consistent paragraph focus. Use transitions to show relationships such as contrast, cause, consequence, concession and sequence; do not insert them mechanically. Vary sentence length while keeping the subject and main verb easy to identify. Break an overloaded sentence when several independent ideas compete for attention.' }
      ],
      analysis: 'Clarity depends on the relationship between ideas, not on the number of difficult words. Strong candidates use language economically and revise for meaning before polishing style.',
      conclusion: 'Precise vocabulary and coherent sentence design make answers easier to understand and more persuasive.',
      answerFocus: 'Edit a paragraph for vague words, unclear pronouns, weak transitions, repetition and unnecessarily long sentences.'
    }
  ],
  'General Science & Ability': [
    {
      title: 'Earth systems, natural hazards and disaster risk reduction',
      introduction: 'Earth science explains the physical systems that shape landscapes, weather, water and natural hazards. Disaster studies examine how exposure and vulnerability turn a hazard into a human crisis.',
      sections: [
        { title: 'Structure of the Earth and plate tectonics', body: 'The Earth consists of a crust, mantle and core, each with distinct physical properties. The lithosphere is divided into moving plates above the more deformable asthenosphere. Plate boundaries may be convergent, divergent or transform. Their movement explains many earthquakes, volcanic events, mountain belts and ocean-floor features. Pakistan lies in a tectonically active region influenced by the interaction of the Indian and Eurasian plates, making seismic awareness and resilient construction important public priorities.' },
        { title: 'Weather, climate, water and hazards', body: 'Weather describes short-term atmospheric conditions; climate describes long-term patterns and variability. The hydrological cycle moves water through evaporation, condensation, precipitation, infiltration and runoff. Floods, droughts, heatwaves, storms, landslides and earthquakes have different physical causes, but their impacts are shaped by settlement patterns, infrastructure, poverty, land use and preparedness. Risk reduction includes hazard mapping, early warning, safe building standards, public education, emergency coordination and recovery planning.' }
      ],
      analysis: 'A hazard cannot always be prevented, but deaths and economic losses can be reduced through science-based planning and accountable institutions. Risk is therefore both a physical and a governance issue.',
      conclusion: 'Understanding Earth systems helps explain natural processes and supports practical disaster resilience.',
      answerFocus: 'Distinguish hazard, exposure, vulnerability and risk; explain the relevant physical process and propose prevention and preparedness measures.'
    },
    {
      title: 'Research methods, statistics and scientific data interpretation',
      introduction: 'Scientific and quantitative reasoning require candidates to interpret evidence carefully, recognise uncertainty and communicate what data can and cannot establish.',
      sections: [
        { title: 'Data, variables and sampling', body: 'Data may be qualitative or quantitative, primary or secondary, discrete or continuous. A population is the complete group under study, while a sample is the subset observed. Random and well-designed sampling can reduce selection bias; a large sample alone does not guarantee representativeness. Identify independent, dependent and controlled variables before interpreting an experiment. Check how measurements were collected, what was excluded and whether the method can be repeated.' },
        { title: 'Averages, variation and misleading claims', body: 'The mean is sensitive to extreme values, the median is the middle observation after ordering, and the mode is the most frequent value. Range and standard deviation describe aspects of spread. Percentages require a clear denominator and time period. Graphs can mislead through truncated axes, unequal intervals, selective dates or confusing correlation with causation. Always inspect units, sample size, source, definitions and uncertainty before accepting a numerical claim.' }
      ],
      analysis: 'Numerical literacy is a defence against misinformation. A statistic becomes meaningful only when its method, context and limitations are understood.',
      conclusion: 'Good data interpretation combines basic statistical tools with scepticism about how evidence was produced and presented.',
      answerFocus: 'Define the measure, interpret the pattern, identify limitations and avoid claiming causation from correlation alone.'
    }
  ],
  'Current Affairs': [
    {
      title: 'Global political economy, trade and development',
      introduction: 'Current affairs increasingly connect diplomacy with trade, finance, technology and development. A CSS answer should explain the institutions and interests behind economic decisions rather than merely list events.',
      sections: [
        { title: 'Trade, investment and economic interdependence', body: 'International trade allows countries to specialise and access wider markets, but benefits depend on productivity, infrastructure, skills and the ability of firms to compete. Foreign investment may bring capital, technology and employment; its developmental value depends on local linkages, regulation, tax arrangements and environmental safeguards. Supply-chain disruptions, protectionism and strategic competition have encouraged states to reconsider excessive dependence on a narrow set of suppliers or markets.' },
        { title: 'Debt, development finance and inequality', body: 'Public borrowing can finance infrastructure and essential services, but debt becomes difficult to sustain when growth, revenue and foreign-exchange earnings cannot meet repayment obligations. Development finance includes grants, concessional loans, multilateral lending and private capital. Evaluate financing by its cost, maturity, currency exposure, transparency and productive return. Global inequality also reflects differences in technology, bargaining power, education, market access and the capacity to absorb economic shocks.' }
      ],
      analysis: 'Economic globalisation creates opportunities and vulnerabilities simultaneously. National policy must balance openness with resilience, competition, social protection and long-term productive capacity.',
      conclusion: 'A sound understanding of global political economy links international structures to domestic employment, public finances and development outcomes.',
      answerFocus: 'Explain the economic mechanism, identify winners and losers, assess Pakistan’s interests and propose feasible reforms.'
    },
    {
      title: 'Climate diplomacy, energy transition and environmental justice',
      introduction: 'Climate change is a scientific, economic, diplomatic and ethical challenge. Its consequences are unevenly distributed, while the capacity to finance adaptation and reduce emissions differs greatly among states.',
      sections: [
        { title: 'Mitigation, adaptation and climate finance', body: 'Mitigation reduces greenhouse-gas emissions or increases their removal; adaptation reduces vulnerability to actual or expected climate impacts. Energy transition involves changes in electricity generation, transport, industry and consumption. Climate finance is needed for resilient infrastructure, early warning, clean energy and recovery from climate-related losses. Effective plans require transparent accounting, accessible finance, technology transfer and measurable implementation rather than announcements alone.' },
        { title: 'Equity, negotiations and Pakistan’s priorities', body: 'Climate negotiations involve questions of historical emissions, present capacity, development needs and fair burden-sharing. Pakistan’s exposure to floods, heat, water stress and agricultural disruption makes adaptation and resilience central priorities. National responses include risk-informed planning, water management, climate-smart agriculture, urban drainage, ecosystem restoration and social protection. Claims about emissions, funding and temperature trends should be supported by dated scientific or official sources.' }
      ],
      analysis: 'Climate justice debates cannot be separated from development, poverty and the distribution of responsibility. Credible diplomacy combines principled positions with domestic reforms and evidence-based project proposals.',
      conclusion: 'Climate policy is most effective when international cooperation supports locally designed resilience and a fair transition.',
      answerFocus: 'Define mitigation and adaptation, discuss climate equity, assess Pakistan’s vulnerabilities and give implementable policy measures.'
    }
  ],
  'Pakistan Affairs': [
    {
      title: 'Political development, civil-military relations and democratic consolidation',
      introduction: 'Pakistan’s political development has been shaped by constitutional choices, party organisation, institutional competition, security pressures and changing social demands. Historical explanation should avoid reducing complex events to a single cause.',
      sections: [
        { title: 'Constitutional government and political institutions', body: 'Constitutional government requires that public authority be exercised under known legal limits, with accountability and protection of fundamental rights. Parliament legislates and oversees the executive; governments administer policy; courts interpret law and adjudicate disputes. Federal arrangements distribute authority between the federation and provinces. Institutional stability depends not only on formal constitutional text but also on political restraint, effective oversight, transparent appointments and respect for lawful procedures.' },
        { title: 'Party systems, representation and civil-military relations', body: 'Political parties aggregate interests, recruit leadership, formulate programmes and compete for public support. Weak internal democracy, patronage, fragmented coalitions and personalisation can reduce policy continuity. Civil-military relations concern the constitutional distribution of authority over defence and national policy. Democratic consolidation requires professional institutions, civilian capacity, parliamentary scrutiny, a non-partisan public service and a shared commitment to constitutional rules.' }
      ],
      analysis: 'Institutional conflict often reflects deeper weaknesses in political bargaining, accountability and state capacity. Reform must strengthen lawful procedures rather than simply transfer power from one institution to another.',
      conclusion: 'Durable democratic governance depends on constitutional continuity, representative politics and institutional accountability.',
      answerFocus: 'Use historical context, constitutional provisions, institutional roles, competing explanations and a balanced reform agenda.'
    },
    {
      title: 'Pakistan’s human development, education and social policy',
      introduction: 'Human development concerns people’s capabilities and opportunities, not only national income. Education, health, gender equality, nutrition and social protection influence productivity, citizenship and national cohesion.',
      sections: [
        { title: 'Education, skills and demographic opportunity', body: 'An education system contributes to literacy, critical thinking, technical skills and social mobility. Access alone is insufficient when learning outcomes, teacher preparation, school facilities and relevance to employment remain weak. A young population can become a demographic dividend if it receives quality education, healthcare, skills and decent work; otherwise unemployment and exclusion may deepen. Policy should address regional, gender, income and disability-related barriers.' },
        { title: 'Health, inequality and social protection', body: 'Public health depends on prevention, primary care, safe water, sanitation, maternal and child health, vaccination and financial access to treatment. Inequality can limit opportunity across generations and weaken trust in institutions. Social protection programmes help households manage poverty, disability, unemployment and shocks, but need transparent eligibility, reliable delivery and sustainable financing. Reliable assessment uses disaggregated indicators rather than national averages alone.' }
      ],
      analysis: 'Human development is both a social obligation and an economic investment. Public spending produces better outcomes when institutions monitor service quality and reach underserved communities.',
      conclusion: 'Pakistan’s long-term progress requires sustained investment in people, equitable services and accountable social policy.',
      answerFocus: 'Connect education and health indicators with productivity, inclusion, provincial disparities and practical governance reforms.'
    }
  ],
  'Islamic Studies / Comparative Study of Major Religions': [
    {
      title: 'Islamic civilisation, knowledge and intellectual traditions',
      introduction: 'Islamic civilisation developed through interaction among religious learning, philosophy, law, science, literature, trade and diverse societies. Its history should be studied critically, recognising both intellectual achievements and historical complexity.',
      sections: [
        { title: 'Knowledge, scholarship and institutions', body: 'The Qur’anic emphasis on reflection and learning informed diverse traditions of scholarship. Muslim scholars contributed to disciplines including jurisprudence, theology, mathematics, medicine, astronomy, geography and philosophy. Libraries, schools, hospitals, translation movements and scholarly networks supported the circulation of ideas. These developments occurred across different regions and periods, with intellectual exchange involving Greek, Persian, Indian and other traditions.' },
        { title: 'Renewal, interpretation and contemporary relevance', body: 'Islamic intellectual traditions include established methods of interpretation as well as debate about changing circumstances. Ijtihad refers to disciplined juristic reasoning within recognised principles and qualifications; it is not arbitrary personal opinion. Contemporary questions involving bioethics, finance, technology, citizenship and environmental responsibility require knowledge of relevant texts, legal methods, factual circumstances and public welfare. Responsible discussion distinguishes foundational principles from historically specific practices.' }
      ],
      analysis: 'A serious study of civilisation avoids both uncritical glorification and dismissive generalisation. It examines sources, institutions, context and the contribution of intellectual exchange.',
      conclusion: 'Islamic intellectual history demonstrates the importance of learning, ethical reasoning and engagement with changing human circumstances.',
      answerFocus: 'Explain the concept, give historically grounded examples, distinguish principle from context and discuss present-day relevance.'
    },
    {
      title: 'Islamic principles of governance, accountability and public welfare',
      introduction: 'Islamic political and ethical thought addresses justice, consultation, trust, public responsibility and protection from oppression. These principles can be examined as standards for evaluating governance and public institutions.',
      sections: [
        { title: 'Justice, consultation and public trust', body: 'Justice (adl) requires fair treatment and impartial application of rules. Consultation (shura) encourages deliberation and consideration of relevant interests. Public office is an amanah, or trust, and should be exercised responsibly rather than as private entitlement. Accountability requires that authority holders explain decisions and face appropriate legal and ethical scrutiny. These concepts provide a framework for discussing corruption, arbitrary power, access to justice and public service.' },
        { title: 'Welfare, rights and social responsibility', body: 'Islamic teachings emphasise care for vulnerable people, obligations towards family and neighbours, fair economic conduct and social solidarity. Zakat is an institution of obligatory giving with defined principles, while sadaqah includes voluntary charity. Economic ethics condemn exploitation and dishonesty and encourage lawful earning and fulfilment of contracts. In contemporary policy, these principles can inform poverty reduction, social protection and equitable access to essential services.' }
      ],
      analysis: 'Ethical principles become meaningful in public life when translated into transparent institutions, fair procedures and measurable protection of people’s rights.',
      conclusion: 'Justice, consultation and public trust form a coherent ethical basis for responsible governance and social welfare.',
      answerFocus: 'Define key concepts, support them with appropriate primary references and explain their institutional and social implications.'
    }
  ],
  'Everyday Science': [
    {
      title: 'Food, nutrition, human health and public hygiene',
      introduction: 'Everyday science connects biological principles with food choices, disease prevention and public health. A scientific approach distinguishes established evidence from popular myths and unverified health claims.',
      sections: [
        { title: 'Nutrients and balanced diets', body: 'Carbohydrates and fats provide energy; proteins support growth and tissue repair; vitamins and minerals regulate important body processes; and water is essential for transport and temperature regulation. A balanced diet varies with age, activity, health and local food availability. Deficiencies can cause specific disorders, while excessive intake of some nutrients can also be harmful. Food safety requires clean handling, adequate cooking, safe storage and prevention of cross-contamination.' },
        { title: 'Infection, sanitation and prevention', body: 'Communicable diseases spread through routes such as air, contaminated food or water, direct contact, blood and vectors. Prevention depends on route-specific measures including vaccination, hand hygiene, safe drinking water, sanitation, ventilation, vector control and appropriate clinical care. Antibiotics are used for susceptible bacterial infections and do not treat viral diseases. Public-health interventions are most effective when supported by surveillance, clear communication and equitable access.' }
      ],
      analysis: 'Individual behaviour matters, but health outcomes are also shaped by clean environments, safe food systems, education and accessible primary healthcare.',
      conclusion: 'Nutrition and hygiene are practical applications of biology that protect both individual and community health.',
      answerFocus: 'Explain the biological function, identify causes of the problem and outline prevention at individual and community levels.'
    },
    {
      title: 'Modern technology, communication and responsible digital citizenship',
      introduction: 'Modern technology changes how people communicate, work, learn and access public services. Scientific literacy includes understanding both technical capabilities and social risks.',
      sections: [
        { title: 'Digital systems, networks and artificial intelligence', body: 'Digital devices represent information in binary form and process it through hardware and software. Networks connect devices using communication protocols; the internet is a global network of interconnected networks. Artificial intelligence systems identify patterns or generate outputs from data and models, but their performance depends on training data, design, evaluation and context. AI outputs can be inaccurate or biased, so important decisions require human review and accountability.' },
        { title: 'Cybersecurity, privacy and digital inclusion', body: 'Cybersecurity protects systems and information through authentication, access control, software updates, backups, encryption and user awareness. Phishing manipulates people into revealing information or taking unsafe actions. Privacy requires responsible collection, storage and use of personal data. Digital inclusion depends on affordable connectivity, accessible devices, digital skills, local-language resources and protections for vulnerable users.' }
      ],
      analysis: 'Technology is not automatically beneficial or harmful. Outcomes depend on design, governance, access, literacy and the incentives of institutions that deploy it.',
      conclusion: 'Responsible digital citizenship combines technical understanding with privacy awareness, critical evaluation and ethical use.',
      answerFocus: 'Define the technology, explain how it works, discuss benefits and limitations, and recommend safeguards.'
    }
  ],
  'American Politics': [
    {
      title: 'The US Congress, presidency and judicial review',
      introduction: 'The US constitutional system divides federal authority among institutions and gives each branch tools to check the others. Its operation depends on constitutional text, political practice, party competition and judicial interpretation.',
      sections: [
        { title: 'Congress and the legislative process', body: 'Congress consists of the House of Representatives and the Senate. The House is based on population representation, while each state has equal representation in the Senate. Congress legislates, taxes, appropriates funds, oversees the executive and exercises specified constitutional powers. A bill must pass both chambers in identical form and be presented to the President, subject to the constitutional veto and override process. Committees, party leadership and procedural rules strongly shape legislative outcomes.' },
        { title: 'The presidency and the federal judiciary', body: 'The President serves as head of state and government, leads the executive branch and has constitutional responsibilities involving administration, diplomacy and command of the armed forces. Presidential power is constrained by Congress, courts, federalism, elections and law. The federal judiciary interprets federal law and the Constitution; judicial review enables courts to assess the constitutionality of government action. The Supreme Court’s role is influential but operates within a wider system of legal and political institutions.' }
      ],
      analysis: 'Checks and balances are designed to prevent concentration of power, but divided government can produce negotiation as well as gridlock. Formal powers must be understood alongside political practice.',
      conclusion: 'The US system distributes federal authority while making institutional cooperation and conflict central features of governance.',
      answerFocus: 'Compare constitutional powers, explain checks and balances and assess how party control affects institutional performance.'
    },
    {
      title: 'Federalism, political parties, elections and public opinion',
      introduction: 'American politics operates across national, state and local levels. Elections and political parties connect citizens to government, while federalism creates multiple centres of authority and policy variation.',
      sections: [
        { title: 'Federalism and intergovernmental relations', body: 'Federalism divides authority between the national government and states under the Constitution. Enumerated, reserved and shared powers shape policy responsibilities, while constitutional supremacy and judicial interpretation help resolve disputes. Federal grants and national standards influence state policy, but states retain important responsibilities in areas such as education, policing and election administration. Federalism allows policy experimentation but can also create uneven services and conflicts over rights and regulation.' },
        { title: 'Parties, campaigns, elections and public opinion', body: 'The Democratic and Republican parties organise political competition, select candidates and coordinate legislative activity, though each contains diverse factions. Presidential elections use the Electoral College, while congressional elections determine representation in the two chambers. Campaign finance, media, interest groups, turnout and electoral rules influence competition. Public opinion is measured through surveys whose reliability depends on sampling, question wording, timing and response rates.' }
      ],
      analysis: 'Political participation is shaped by institutions and resources as well as individual preferences. Electoral outcomes should be interpreted through rules, geography, turnout and coalition-building.',
      conclusion: 'Federalism and electoral competition make American politics a multi-level process with both opportunities for participation and sources of inequality.',
      answerFocus: 'Explain the constitutional structure, identify electoral mechanisms and critically assess representation and participation.'
    }
  ],
  'International Relations (IR)': [
    {
      title: 'Foreign policy analysis, diplomacy and strategic decision-making',
      introduction: 'Foreign policy is the set of decisions and actions through which a state pursues interests in its external environment. Analysis requires attention to leaders, institutions, domestic politics and the international system.',
      sections: [
        { title: 'National interest and foreign policy determinants', body: 'National interest may include security, sovereignty, economic prosperity, influence and the protection of citizens. Foreign policy is shaped by geography, military and economic capabilities, leadership perceptions, domestic institutions, public opinion, ideology and international constraints. These factors do not mechanically determine decisions: leaders interpret information and choose among alternatives under uncertainty. A useful analysis distinguishes declared objectives from actual policy instruments and outcomes.' },
        { title: 'Diplomacy, negotiation and foreign-policy tools', body: 'States use diplomacy, treaties, trade, aid, sanctions, public communication and military capabilities to pursue external goals. Diplomacy provides channels for representation, negotiation and crisis communication. Successful negotiations require clear priorities, credible commitments, understanding of counterpart interests and arrangements for implementation. Coercive tools may impose costs but can also trigger retaliation or strengthen opposition, so their effectiveness depends on context and realistic objectives.' }
      ],
      analysis: 'Foreign policy is rarely the product of a single factor. Strong answers compare competing explanations and assess whether instruments are consistent with objectives and available capabilities.',
      conclusion: 'Foreign-policy analysis connects national interests with decision-making processes, diplomatic instruments and measurable outcomes.',
      answerFocus: 'Identify the objective, analyse domestic and external determinants, assess the chosen instruments and evaluate results.'
    },
    {
      title: 'International law, human rights and conflict resolution',
      introduction: 'International law and institutions provide rules and procedures for managing relations among states and addressing shared concerns. Their influence depends on consent, legitimacy, implementation and political power.',
      sections: [
        { title: 'Sources and operation of international law', body: 'The principal sources identified in the Statute of the International Court of Justice include treaties, customary international law and general principles of law; judicial decisions and scholarly writings are subsidiary means for determining rules. Treaty obligations generally bind states that become parties, subject to the treaty’s terms and applicable rules. International law is decentralised: implementation often relies on national institutions, reciprocal practice, monitoring and political pressure rather than a single global enforcement authority.' },
        { title: 'Human rights, humanitarian law and peaceful settlement', body: 'International human-rights law sets standards for the treatment of individuals, while international humanitarian law regulates conduct during armed conflict and seeks to protect people who are not or are no longer participating in hostilities. These legal regimes have distinct scopes and should not be conflated. Peaceful settlement methods include negotiation, mediation, conciliation, arbitration and judicial settlement. Their success depends on consent, evidence, impartial procedures and willingness to implement outcomes.' }
      ],
      analysis: 'Legal rules can constrain conduct and provide standards for accountability, but enforcement is uneven and influenced by power. Credible analysis recognises both normative value and institutional limitations.',
      conclusion: 'International law contributes to order by clarifying obligations and offering procedures for dispute settlement and protection.',
      answerFocus: 'Define the legal regime, identify its sources and scope, explain enforcement limits and evaluate practical effectiveness.'
    }
  ]
};
