import type { Subject } from '../types';

export const binggrisLanjutSubject: Subject = {
  id: 'binggris-lanjut-11',
  code: 'ENL-11',
  name: 'Bahasa Inggris Tingkat Lanjut',
  shortName: 'B. Ing Lanjut',
  category: 'Pilihan / Vokasi',
  audioLang: 'en-US',
  texture: 'mc-tex-slate',
  accentHex: '#2f436e',
  bookRef:
    'Rida Afrilyasanti & Anik Muslikah Indriastuti — Bahasa Inggris Tingkat Lanjut SMA/MA Kelas XI (Edisi Revisi Kemendikdasmen · TA 2026–2027)',
  description:
    'Mata pelajaran pilihan peminatan IPS/Humaniora berdasarkan buku resmi Bahasa Inggris Tingkat Lanjut Kelas XI: menganalisis Legend & Folklore Nusantara, Fantasy Stories, serta Analytical Exposition, Hortatory Exposition & Discussion Text (Pros/Cons) dengan audio standar en-US.',
  chapters: [
    {
      id: 'binglanjut-bab-1',
      number: 1,
      title: 'Unit 1: Legend — Exploring Cultural Heritage & Narrative Structure',
      illustrationId: 'binglanjut-legend',
      summary:
        'Unit 1 explores Nusantara legends through Orientation–Complication–Resolution–Coda, Simple Past, action/saying/thinking verbs, adverbial time clauses, and moral inference.',
      readingPassage: {
        title: 'Excerpt: "The Legend of the Holy Stone" (Textbook Unit 1)',
        source: 'Bahasa Inggris Tingkat Lanjut Kelas XI (Rida Afrilyasanti & Anik M. Indriastuti)',
        excerpt:
          'Long ago in Papua, Irimiami and Isoray lived peacefully near a forest. After hunting, they found a warm glowing stone that cooked meat quickly. Realizing its miraculous heat, they kept it safely—until greed among villagers tested their wisdom.',
      },
      visualTables: [
        {
          title: 'Master Table Unit 1: Legend Structure, Purpose & Comprehension',
          headers: ['Concept', 'Meaning, Structure & Features', 'Sample / Exam Tip'],
          rows: [
            [
              'Social Function &\nGeneric Structure of Legend',
              'Social Function:\nEntertains readers while explaining cultural origins and moral lessons.\nStructure:\n1. Orientation (who, when, where)\n2. Complication (rising crisis & conflict)\n3. Resolution (problem solved, happy or tragic)\n4. Coda (explicit moral message)',
              'Sample:\nThe Legend of the Holy Stone (Papua) & Sura-Baya (Jatim).',
            ],
            [
              'Explicit vs Implicit Info &\nAdverbial Time Clauses',
              'Difference:\n1. Explicit: facts stated directly in text\n2. Implicit: inferred character motives or moral values\nTime Connectors:\nwhen, while, before, after, as soon as, until',
              'Sample:\n"As soon as they touched the stone, it glowed warmly."',
            ],
          ],
        },
        {
          title: 'Grammar Matrix Unit 1: Past Tenses, Action/Saying Verbs & Irregular V2',
          headers: ['Language Feature', 'Usage & High-Frequency Forms', 'Sample Sentence'],
          rows: [
            [
              'Simple Past &\nIrregular Verbs (V2)',
              'Function:\nCompleted actions in past narratives.\nIrregular Traps:\n1. teach -> taught | seek -> sought\n2. forbid -> forbade | sink -> sank\n3. choose -> chose | keep -> kept',
              'Sample:\n"The elders forbade villagers from fighting greedily."',
            ],
            [
              'Action, Saying &\nThinking Verbs',
              'Difference:\n1. Action Verbs: physical movements (hunted, climbed, escaped)\n2. Saying Verbs: dialogue tags (warned, whispered, replied)\n3. Thinking Verbs: internal realization (realized, believed, regretted)',
              'Sample:\n"He realized that greed destroys harmony."',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Four Stages of Legend Text',
          detail:
            'Structure:\n1. Orientation: introduces characters, time, and setting\n2. Complication: triggers conflict or greed\n3. Resolution: resolves the crisis\n4. Coda: optional moral takeaway',
        },
        {
          heading: 'Simple Past & Irregular V2 Verbs',
          detail:
            'High-Frequency V2:\n1. teach -> taught | seek -> sought\n2. forbid -> forbade | sink -> sank\n3. choose -> chose | hide -> hid',
        },
        {
          heading: 'Action, Saying & Thinking Verbs',
          detail:
            'Differences:\n1. Action: physical events ("climbed, gathered")\n2. Saying: direct/indirect speech ("warned")\n3. Thinking: mental state ("realized")',
        },
        {
          heading: 'Adverbial Time Clauses',
          detail:
            'Time Connectors:\nLink chronological events cleanly with "when, while, before, after, as soon as, until".',
        },
        {
          heading: 'Moral & Implicit Inference',
          detail:
            'Strategy:\nCompare character motives during Complication against final Resolution to infer implicit moral lessons.',
        },
      ],
      companionNotes: [
        'Konteks Jatim/Sidoarjo: Selain "The Legend of the Holy Stone", bandingkan dengan legenda lokal "Sura and Baya" serta asal-usul Delta Brantas.',
        'Cek apakah pertanyaan menanyakan informasi tersurat (explicit) atau simpulan tersirat (implicit moral).',
      ],
      examples: [
        {
          title: 'Spotting Orientation',
          caseText: '"Long ago, a humble couple lived peacefully near a quiet forest in Papua."',
          sasKey: 'Introduces time, characters, and setting before conflict -> Orientation.',
        },
        {
          title: 'Inferring Moral Value',
          caseText: 'Villagers who fought selfishly lost peace, while wise keepers shared benefits.',
          sasKey: 'Implied moral: wisdom and sharing preserve harmony, whereas greed destroys it.',
        },
      ],
      goldenRuleTitle: 'Unit 1 Golden Rule',
      goldenRuleText: 'Legend = Orientation -> Complication -> Resolution -> Coda | Core Grammar = Simple Past V2 + Adverbial Time Clauses.',
    },
    {
      id: 'binglanjut-bab-2',
      number: 2,
      title: 'Unit 2: Fairy Tale & Fantasy — Imaginative Worlds, Clauses & Reported Speech',
      illustrationId: 'binglanjut-fantasy',
      summary:
        'Unit 2 examines fairy tales and fantasy stories using Past Continuous vs Simple Past, expanded noun phrases, adverbs of time/place/manner, adjective clause reductions, and reported speech.',
      readingPassage: {
        title: 'Excerpt: "The Whispering Clock of Delta Mist"',
        source: 'Companion Module — Bahasa Inggris Tingkat Lanjut Kelas XI Unit 2',
        excerpt:
          'While Elena was crossing the old wooden bridge, a silver watch chimed softly inside her satchel. "Do not open the gate before midnight," warned the guardian standing beside the tower. Suddenly, the mist parted, revealing a floating library.',
      },
      visualTables: [
        {
          title: 'Master Table Unit 2: Fairy Tale, Fantasy & Descriptive Modifiers',
          headers: ['Concept', 'Meaning, Features & Patterns', 'Sample Phrase / Clause'],
          rows: [
            [
              'Fairy Tale vs\nFantasy Story',
              'Features:\n1. Enchanted worlds, magical objects, and supernatural helpers\n2. Heroic quest showing character growth\n3. Sensory imagery (visual, auditory, tactile)',
              'Sample:\n"A floating library guarded by wise stone owls."',
            ],
            [
              'Expanded Noun Phrase &\nAdverbs (Manner/Place/Time)',
              'Noun Phrase Order:\nDeterminer + Opinion + Size + Age + Material + Noun\nAdverb Order:\nManner (-ly) -> Place -> Time',
              'NP: "an ancient silver pocket watch"\nAdverbs: "chimed softly beside the tower before midnight"',
            ],
            [
              'Adjective Clauses &\nClause Reduction',
              'Pronouns:\nwho (subject person), whom (object person), whose (possession), which/that (things)\nReduction Rule:\nDrop "who/which + be" or turn active verb into V-ing participle.',
              'Full: "the guard who stood beside the gate"\nReduced: "the guard standing beside the gate"',
            ],
          ],
        },
        {
          title: 'Grammar Matrix Unit 2: Past Continuous vs Simple Past & Reported Speech',
          headers: ['Sentence Type', 'Exact Transformation Rule', 'Correct Target Form'],
          rows: [
            [
              'Past Continuous vs\nSimple Past',
              'Formula:\nWhile + S + was/were + V-ing (ongoing background), S + V2 (sudden interruption)',
              'Correct:\n"While she was crossing, the watch chimed."',
            ],
            [
              'Reported Statement &\nModals Backshift',
              'Rules:\n1. Present (V1) -> Past (V2)\n2. can -> could | will -> would | may -> might\n3. Simple Past -> Past Perfect (had + V3)',
              'Direct: "I see a golden key."\nReported: She said that she saw a golden key.',
            ],
            [
              'Reported Command /\nNegative Warning',
              'Formula:\nS + told / warned + Object + (not) to + V1\nTrap:\nPlace "not" BEFORE "to + V1".',
              'Direct: "Do not open the gate," he warned her.\nReported: He warned her not to open the gate.',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Fairy Tale & Fantasy Characteristics',
          detail:
            'Characteristics:\n1. Enchanted settings and magical helpers/artifacts\n2. Clear moral contrast and hero’s inner growth\n3. Rich visual, auditory, and tactile imagery',
        },
        {
          heading: 'Past Continuous vs Simple Past',
          detail:
            'Difference:\n1. "While + was/were + V-ing": ongoing background action\n2. Simple Past (V2): sudden event interrupting the background',
        },
        {
          heading: 'Direct to Indirect Speech',
          detail:
            'Rules:\n1. Backshift tenses one step (V1->V2, will->would, can->could)\n2. Convert negative orders into "warned/told + Object + not to + V1"',
        },
        {
          heading: 'Adjective Clauses & Reduction',
          detail:
            'Rules:\n1. Use who/whom/whose/which/where properly\n2. Reduce active clauses by dropping relative pronoun + be into V-ing ("standing beside...")',
        },
        {
          heading: 'Adverbs of Manner, Place & Time',
          detail:
            'Standard Sequence:\nPlace Manner first ("softly"), then Place ("beside the tower"), then Time ("before midnight").',
        },
      ],
      companionNotes: [
        'Langganan Soal SAS: Mengubah peringatan negatif ("Do not touch..." -> "warned her not to touch...") — perhatikan posisi "not to" sebelum V1.',
        'Ingat perbedaan "who" (subjek orang), "whom" (objek orang), "whose" (kepemilikan), dan "which/that" (benda).',
      ],
      examples: [
        {
          title: 'Ongoing vs Interrupting Action',
          caseText: '"While the apprentice was studying the map, a lantern fell beside the door."',
          sasKey: 'Background duration uses Past Continuous ("was studying"); sudden event uses V2 ("fell").',
        },
        {
          title: 'Converting Negative Warning',
          caseText: 'Direct: "Do not cross the bridge alone," the owl warned Maya.',
          sasKey: 'Indirect: "The owl warned Maya not to cross the bridge alone."',
        },
      ],
      goldenRuleTitle: 'Unit 2 Golden Rule',
      goldenRuleText: 'While + was/were V-ing, S + V2 | Reported Warning = told/warned + Obj + not to + V1 | Reduced Clause = drop who/which + be.',
    },
    {
      id: 'binglanjut-bab-3',
      number: 3,
      title: 'Unit 3: Analytical, Hortatory Exposition & Discussion Text',
      illustrationId: 'binglanjut-exposition',
      summary:
        'Unit 3 contrasts Analytical Exposition, Hortatory Exposition, and Discussion Text (Pros vs Cons) using PEEL paragraphs, concession markers, passive modals, and nominalization.',
      readingPassage: {
        title: 'Excerpt: "Restoring Coastal Mangroves Around the Brantas Estuary"',
        source: 'Sidoarjo Environmental Literacy Module — English Grade XI Advanced',
        excerpt:
          'Coastal mangrove forests protect delta communities from tidal erosion. First, dense roots trap sediment and shelter shrimp sustaining local pond farmers. Second, mangroves absorb carbon rapidly. Therefore, protecting coastal mangrove belts is crucial for ecological resilience.',
      },
      visualTables: [
        {
          title: 'Master Table Unit 3: Analytical vs Hortatory vs Discussion Text & PEEL',
          headers: ['Text Type / Method', 'Meaning, Structure & Differences', 'Exam Clue / Sample'],
          rows: [
            [
              'Analytical vs Hortatory\nvs Discussion Text',
              'Differences:\n1. Analytical Exposition: Thesis -> Arguments -> Reiteration (persuades importance)\n2. Hortatory Exposition: Thesis -> Arguments -> Recommendation (urges action via should/must)\n3. Discussion Text: Issue -> Arguments For (Pros) -> Arguments Against (Cons) -> Conclusion/Recommendation (balances two sides)',
              'Clue:\nDiscussion always weighs BOTH pros and cons objectively.',
            ],
            [
              'PEEL Argument &\nNominalization',
              'PEEL Steps:\n1. Point (topic claim)\n2. Evidence (facts/statistics)\n3. Explanation (how evidence proves claim)\n4. Link (connects back to thesis)\nNominalization:\nTurns verbs/adjectives into nouns (erode -> erosion; conserve -> conservation).',
              'Effect:\nNominalization builds formal academic tone.',
            ],
          ],
        },
        {
          title: 'Grammar Matrix Unit 3: Concession, Cause-Effect & Passive Modality',
          headers: ['Grammar Item', 'Exact Rule & Difference', 'Academic Sample'],
          rows: [
            [
              'Although / Even though vs\nDespite / In spite of',
              'Difference:\n1. Although / Even though + Full Clause (S + V)\n2. Despite / In spite of + Noun Phrase or V-ing (no finite verb)',
              'Although waves are strong, mangroves absorb them.\nDespite strong waves, mangroves thrive.',
            ],
            [
              'Passive Modal &\nModality Strength',
              'Formula:\nModal (must/should/can/may) + be + V3\nStrength Scale:\n1. Strong urgency: must, ought to, have to\n2. Tentative: may, might, could',
              'Sample:\n"Wetland habitats must be preserved strictly."',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Analytical vs Hortatory vs Discussion',
          detail:
            'Differences:\n1. Analytical: closes with Reiteration (restatement)\n2. Hortatory: closes with Recommendation (should/ought to)\n3. Discussion: presents Issue + Arguments For (Pros) + Arguments Against (Cons) + Balanced Conclusion',
        },
        {
          heading: 'PEEL Paragraph Design',
          detail:
            'Four Steps:\n1. Point (main claim)\n2. Evidence (fact/data)\n3. Explanation (reasoning)\n4. Link (connect back to thesis)',
        },
        {
          heading: 'Although vs Despite',
          detail:
            'Rule:\n1. "Although / Even though" + Subject + Verb\n2. "Despite / In spite of" + Noun Phrase or Gerund (V-ing)',
        },
        {
          heading: 'Passive Modals & Modality',
          detail:
            'Usage:\n1. Passive policy form: modal + be + V3\n2. Calibrate tone: "must/ought to" (urgent) vs "may/could" (tentative)',
        },
        {
          heading: 'Nominalization & Evidence Check',
          detail:
            'Skill:\nConvert actions into abstract nouns ("conserve" -> "conservation") and verify that conclusions strictly match empirical evidence.',
        },
      ],
      companionNotes: [
        'Konteks Pesisir Sidoarjo: Ekosistem mangrove Wonorejo–Kalanganyar–Jabone sering diangkat dalam bacaan HOTS SAS Bahasa Inggris Lanjut.',
        'Jebakan klasik: jangan gunakan koma atau kata kerja setelah "despite"; pastikan hanya Noun Phrase atau V-ing.',
      ],
      examples: [
        {
          title: 'Spotting Reiteration vs Recommendation',
          caseText: 'A: "Thus, green parks are vital." | B: "Thus, planners ought to build green parks."',
          sasKey: 'A = Reiteration (Analytical); B = Recommendation with "ought to" (Hortatory).',
        },
        {
          title: 'Choosing "Although" vs "Despite"',
          caseText: '"___ heavy rainfall in January, farmers kept irrigation canals clear."',
          sasKey: '"Heavy rainfall in January" is a Noun Phrase -> choose "Despite" or "In spite of".',
        },
      ],
      goldenRuleTitle: 'Unit 3 Golden Rule',
      goldenRuleText: 'Analytical = Reiteration | Hortatory = Recommendation | Discussion = Issue + Pros + Cons + Conclusion | Despite + NP.',
    },
  ],
  quickReviewPoints: [
    'Legend = Orientation -> Complication -> Resolution -> Coda; uses Simple Past (V2) and Adverbial Time Clauses.',
    'Irregular Past V2 traps: teach->taught, seek->sought, forbid->forbade, sink->sank.',
    'Past Continuous (was/were + V-ing) = ongoing background action; Simple Past (V2) = interrupting event.',
    'Adjective Clauses (who/whom/whose/which) can be reduced cleanly; Reported Warnings use "verb + Obj + (not) to + V1".',
    'Analytical ends with Reiteration; Hortatory ends with Recommendation; Discussion weighs Issue + Arguments For (Pros) & Against (Cons).',
    'Although / Even though + Clause (S+V) | Despite / In spite of + Noun Phrase / Gerund (V-ing).',
  ],
  coreRules: [
    { title: 'Past Interruption', formula: 'While + S + was/were + V-ing, S + V2 (Simple Past)' },
    { title: 'Reported Imperative', formula: '"Don\'t + V1" -> S + warned/told + Obj + not to + V1' },
    { title: 'Exposition & Discussion', formula: 'Analytical: Reiteration | Hortatory: Should | Discussion: Pros vs Cons' },
    { title: 'Concession Connectors', formula: 'Although + Clause (S+V) | Despite / In spite of + NP / V-ing' },
  ],
  sasTips: [
    'Read the closing paragraph first: "is essential/crucial" = Analytical; "should/ought to" = Hortatory; balanced Pros/Cons = Discussion.',
    'Check what follows the blank: Subject+Verb -> "although/because"; Noun Phrase -> "despite/because of".',
    'For legend moral inference, focus on how character choices in Complication lead to the Resolution.',
    'In Reported Speech, verify tense backshift AND correct placement of "not to" before V1.',
  ],
  officialSources: [
    {
      title: 'Bahasa Inggris Tingkat Lanjut untuk SMA/MA Kelas XI (Edisi Revisi)',
      publisher: 'Pusat Perbukuan Kemendikdasmen RI (SIBI)',
      description: 'Buku siswa resmi Edisi Revisi (TA 2026–2027) karya Rida Afrilyasanti & Anik Muslikah Indriastuti mencakup Unit Legend, Fantasy, Exposition, dan Discussion.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Pusat Perbukuan (Pusbuk) — Katalog Kurikulum Merdeka',
      publisher: 'Kemendikdasmen RI',
      description: 'Portal resmi bahan ajar dan standar literasi teks naratif serta eksposisi HOTS yang digunakan guru SMA Sidoarjo.',
      url: 'https://pusbuk.kemendikdasmen.go.id',
    },
    {
      title: 'BBC Learning English — Grammar & Vocabulary Reference',
      publisher: 'BBC World Service',
      description: 'Referensi terpercaya latihan reading comprehension, narrative tenses, relative clauses, dan academic connectors.',
      url: 'https://www.bbc.co.uk/learningenglish',
    },
    {
      title: 'Zenius & Ruangguru — English Advanced Fase F Reference',
      publisher: 'Zenius Education & Ruangguru Indonesia',
      description: 'Materi pendamping discussion text, analytical/hortatory exposition, serta reported speech untuk SAS.',
      url: 'https://www.zenius.net',
    },
  ],
  questions: [
    {
      id: 'enl-q1',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'What is the primary social function of a legend such as "The Legend of the Holy Stone"?',
      options: [
        'To provide strict scientific measurements of volcanic rock formation',
        'To persuade citizens to sign a legal petition for forest preservation',
        'To entertain readers while preserving cultural origins and moral values',
        'To describe step-by-step recipes for cooking traditional village meals',
      ],
      correctIndex: 2,
      explanation: 'Fungsi sosial teks legenda (narrative text) adalah menghibur pembaca sekaligus mewariskan asal-usul budaya dan pesan moral antargenerasi.',
    },
    {
      id: 'enl-q2',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'Read the opening sentence: "Long ago in Papua, a shepherd named Irimiami and his wife Isoray lived peacefully near a forest." Which generic structure stage does this belong to?',
      options: [
        'Orientation because it introduces characters, time, and setting',
        'Complication because it reveals the villagers fighting over food',
        'Resolution because the conflict between neighbors ends peacefully',
        'Reiteration because the writer restates an academic opinion clearly',
      ],
      correctIndex: 0,
      explanation: 'Kalimat pembuka yang memperkenalkan tokoh (Irimiami & Isoray), waktu (Long ago), dan tempat (Papua/near a forest) adalah bagian Orientation.',
    },
    {
      id: 'enl-q3',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'In "The Legend of the Holy Stone", why did the couple initially keep the glowing stone a secret from greedy villagers?',
      options: [
        'They wanted to sell the magical stone to overseas merchants',
        'They feared selfish disputes might ruin village peace and safety',
        'They lost the stone deep inside a river before sunset arrived',
        'They believed the stone was completely useless for daily cooking',
      ],
      correctIndex: 1,
      explanation: 'Dalam cerita, keserakahan warga berpotensi memicu konflik; menjaga kerahasiaan batu suci dilakukan untuk menghindari pertikaian dan penyalahgunaan.',
    },
    {
      id: 'enl-q4',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'Examine the verb table below. Which row correctly matches the base form with its irregular Simple Past (V2) form used in legends?',
      questionTable: {
        title: 'Narrative Irregular Verbs Check',
        headers: ['Row', 'Base Form (V1)', 'Written V2 Form', 'Meaning'],
        rows: [
          ['R1', 'forbid', 'forbidded', 'melarang'],
          ['R2', 'seek', 'sought', 'mencari'],
          ['R3', 'sink', 'sinked', 'tenggelam'],
          ['R4', 'teach', 'teached', 'mengajari'],
        ],
      },
      options: [
        'Row R1 because regular -ed applies to forbid in narratives',
        'Row R2 because sought is the standard irregular past of seek',
        'Row R3 because sinked follows standard narrative verb inflection',
        'Row R4 because teached describes ancient wisdom accurately',
      ],
      correctIndex: 1,
      explanation: 'Bentuk lampau (V2) tak beraturan yang tepat adalah seek -> sought (sedangkan forbid -> forbade, sink -> sank, teach -> taught).',
    },
    {
      id: 'enl-q5',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'Which set of verbs consists entirely of "saying and thinking verbs" commonly found in legendary stories?',
      options: [
        'whispered, warned, realized, believed',
        'climbed, swam, jumped, carried',
        'stone, forest, valley, mountain',
        'suddenly, however, moreover, finally',
      ],
      correctIndex: 0,
      explanation: 'Whispered dan warned adalah saying verbs (ujaran), sedangkan realized dan believed adalah thinking/mental verbs (pikiran).',
    },
    {
      id: 'enl-q6',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'Look at the sentence: "When they accidentally dropped a slice of meat onto the glowing stone, it cooked quickly." What role does "the glowing stone" serve?',
      options: [
        'A time connective signaling the climax of the village conflict',
        'A descriptive noun phrase specifying an unusual narrative object',
        'A passive auxiliary verb expressing obligation toward the villagers',
        'A prepositional clause replacing the main subject of the paragraph',
      ],
      correctIndex: 1,
      explanation: '"The glowing stone" adalah frasa nomina deskriptif (determiner + adjective participle + head noun) yang memberi gambaran konkret objek ajaib.',
    },
    {
      id: 'enl-q7',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'When comparing "The Legend of the Holy Stone" with East Java\'s "Legend of Surabaya", what shared feature defines both texts as legends?',
      options: [
        'Both explain real cultural names or local heritage through past plots',
        'Both present laboratory statistics and modern economic indicators',
        'Both are written entirely in Present Continuous Tense throughout',
        'Both include a strict bibliography of modern government policies',
      ],
      correctIndex: 0,
      explanation: 'Legenda selalu menggunakan alur masa lampau untuk menjelaskan asal-usul nama tempat, benda keramat, atau warisan budaya setempat.',
    },
    {
      id: 'enl-q8',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'In the Coda of a legend, what element does a writer typically present to readers?',
      options: [
        'A new dramatic conflict that starts another adventure series',
        'A list of geographical coordinates of modern provincial borders',
        'A reflection or moral lesson drawn from the characters\' actions',
        'A detailed budget showing how the characters paid for supplies',
      ],
      correctIndex: 2,
      explanation: 'Coda berisi penutup reflektif atau nilai moral (amanat) yang dipetik dari kisah legenda tersebut.',
    },
    {
      id: 'enl-q9',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'Which connector best links the Resolution after a long struggle in a traditional story?',
      options: [
        'In the beginning, before anyone met',
        'At last, harmony returned to the valley',
        'On the other hand, modern factories grew',
        'Whereas, the villagers ignored the prophecy',
      ],
      correctIndex: 1,
      explanation: 'Ungkapan "At last" (akhirnya) merupakan penanda waktu penyelesaian (Resolution) yang tepat untuk menutup konflik cerita.',
    },
    {
      id: 'enl-q10',
      chapterId: 'binglanjut-bab-1',
      chapterTitle: 'Unit 1: Legend & Narrative Structure',
      prompt: 'Why does Kurikulum Merdeka emphasize implicit inference questions on legend passages?',
      options: [
        'To test whether students can memorize every punctuation mark verbatim',
        'To check students\' ability to read motives and themes beyond literal lines',
        'To replace grammar comprehension completely with silent drawing tasks',
        'To prove that traditional stories never contain any historical culture',
      ],
      correctIndex: 1,
      explanation: 'Soal literasi HOTS Kurikulum Merdeka menilai kemampuan siswa menyimpulkan motif tokoh, tema, dan amanat tersirat (implicit meaning).',
    },
    {
      id: 'enl-q11',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'Complete the fantasy excerpt grammatically: "While Elena ____ the old wooden bridge, a silver watch ____ chiming inside her satchel."',
      options: [
        'crossed / was beginning',
        'is crossing / begins',
        'had crossed / was begin',
        'was crossing / began',
      ],
      correctIndex: 3,
      explanation: 'Aktivitas latar yang sedang berlangsung memakai Past Continuous ("was crossing"), sedangkan kejadian mendadak yang menyela memakai Simple Past ("began").',
    },
    {
      id: 'enl-q12',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'Convert the direct warning into correct Indirect Speech: The engraving warned Elena, "Do not open the gate before midnight."',
      options: [
        'The engraving warned Elena not to open the gate before midnight.',
        'The engraving warned Elena to not opened the gate before midnight.',
        'The engraving warned Elena did not open the gate before midnight.',
        'The engraving warned Elena that do not open the gate before midnight.',
      ],
      correctIndex: 0,
      explanation: 'Kalimat larangan pada kalimat tak langsung menggunakan pola: warned + objek + not to + kata kerja dasar (V1).',
    },
    {
      id: 'enl-q13',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'Study the Direct-to-Indirect conversion table below. Which row contains an accurate tense backshift?',
      questionTable: {
        title: 'Reported Speech Transformation Check',
        headers: ['Row', 'Direct Statement', 'Reported Version'],
        rows: [
          ['A', '"The portal closes soon," he said.', 'He said that the portal closes soon.'],
          ['B', '"I will guard this forest," she vowed.', 'She vowed that she would guard that forest.'],
          ['C', '"Follow the silver path," the owl told us.', 'The owl told us following the silver path.'],
          ['D', '"We saw the comet," they claimed.', 'They claimed that they see the comet.'],
        ],
      },
      options: [
        'Row A because simple present never shifts after past reporting verbs',
        'Row B because will correctly shifts to would and this to that',
        'Row C because imperatives always convert directly into gerund phrases',
        'Row D because past events reverse back into simple present tense',
      ],
      correctIndex: 1,
      explanation: 'Pada Baris B, modal "will" bergeser mundur menjadi "would" dan kata tunjuk "this" menjadi "that" dengan tepat.',
    },
    {
      id: 'enl-q14',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'Read the line: "Suddenly, the river fog parted, revealing a floating library guarded by stone owls." Which two sensory images dominate this sentence?',
      options: [
        'Gustatory and olfactory imagery focusing on sweet spices',
        'Statistical comparison contrasting ancient and digital books',
        'Auditory and thermal imagery describing loud thunderclaps',
        'Visual imagery and personified magic inside a misty realm',
      ],
      correctIndex: 3,
      explanation: 'Kabut terbelah dan perpustakaan melayang yang dijaga burung hantu batu menampilkan citraan visual (visual imagery) dan unsur magis fantasi.',
    },
    {
      id: 'enl-q15',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'What chiefly distinguishes a Fantasy Narrative from a realistic Historical Recount?',
      options: [
        'Fantasy relies on imaginative worlds, magic rules, and mythical creatures',
        'Fantasy excludes any plot structure such as Complication and Resolution',
        'Fantasy strictly forbids dialogue or direct speech between protagonists',
        'Fantasy only documents verified dates from twentieth-century archives',
      ],
      correctIndex: 0,
      explanation: 'Teks fantasi dibangun atas dunia imajinatif, unsur magis/supernatural, serta makhluk atau hukum alam khayali yang tidak ada di dunia nyata.',
    },
    {
      id: 'enl-q16',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'Which sentence employs a simile to strengthen descriptive imagery in a fantasy quest?',
      options: [
        'The crystal lantern weighed three hundred grams on the scale.',
        'The guardian walked slowly toward the southern corridor gate.',
        'The enchanted river sparkled like scattered silver coins in darkness.',
        'Students summarized chapter two inside their notebook yesterday.',
      ],
      correctIndex: 2,
      explanation: 'Majas simile membandingkan dua hal secara eksplisit memakai kata "like" atau "as" ("sparkled like scattered silver coins").',
    },
    {
      id: 'enl-q17',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'If a fantasy protagonist initially refuses a perilous quest out of fear, yet steps forward to rescue her village at the climax, this shift represents...',
      options: [
        'an editorial footnote inserted by a modern translator',
        'an expository recommendation closing a scientific essay',
        'a grammatical error switching from past to future tense',
        'character development demonstrating growth toward courage',
      ],
      correctIndex: 3,
      explanation: 'Perubahan sikap tokoh dari takut menjadi berani membela desanya merupakan perkembangan karakter (character arc/development).',
    },
    {
      id: 'enl-q18',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'Choose the best Indirect Speech form for: Nadia asked the wizard, "Can this compass lead us home?"',
      options: [
        'Nadia asked the wizard if that compass could lead them home.',
        'Nadia asked the wizard that can that compass lead us home.',
        'Nadia asked the wizard whether could this compass lead them home.',
        'Nadia asked the wizard if this compass can lead us home.',
      ],
      correctIndex: 0,
      explanation: 'Pertanyaan Yes/No dalam Indirect Speech memakai "if/whether" diikuti urutan subjek + kata kerja, serta modal "can" bergeser ke "could".',
    },
    {
      id: 'enl-q19',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'Choose the relative pronoun that correctly completes the adjective clause: "The ancient owl ____ golden feathers glowed in the dark guarded the hidden gate."',
      options: [
        'whose, because it indicates possession over the golden feathers',
        'whom, because it replaces the inanimate gate object at the end',
        'where, because it functions as the direct plural action verb',
        'which, because it always links two separate independent clauses',
      ],
      correctIndex: 0,
      explanation: 'Relative pronoun "whose" menunjukkan kepemilikan ("golden feathers" milik "the ancient owl"), membentuk Adjective Clause yang utuh.',
    },
    {
      id: 'enl-q20',
      chapterId: 'binglanjut-bab-2',
      chapterTitle: 'Unit 2: Fantasy Stories & Reported Speech',
      prompt: 'Which reporting verb conveys urgency and danger far more effectively than neutral "said" during a fantasy climax?',
      options: [
        'counted',
        'listed',
        'warned',
        'measured',
      ],
      correctIndex: 2,
      explanation: 'Kata kerja "warned" (memperingatkan) langsung menyiratkan nada bahaya dan urgensi dalam dialog klimaks.',
    },
    {
      id: 'enl-q21',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'Read the Brantas Estuary passage again. What is the main structural role of its final sentence: "Therefore, protecting coastal mangrove belts is crucial for long-term ecological resilience"?',
      options: [
        'It functions as Orientation setting the characters and time',
        'It functions as Reiteration restating the Analytical thesis',
        'It functions as a direct quote inside a fantasy story',
        'It functions as an imperative recipe for planting rice',
      ],
      correctIndex: 1,
      explanation: 'Kalimat penutup yang menegaskan kembali pentingnya isu ("is crucial") tanpa perintah aksi ("should/must") merupakan Reiteration pada Analytical Exposition.',
    },
    {
      id: 'enl-q22',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'How could the writer turn that same mangrove passage into a Hortatory Exposition conclusion?',
      options: [
        'By adding "Long ago, fishermen discovered tall trees near the river."',
        'By switching every verb in the body paragraphs into Past Continuous tense.',
        'By deleting all supporting evidence about carbon storage and fish shelters.',
        'By replacing the ending with "Thus, local communities should actively restore mangrove zones."',
      ],
      correctIndex: 3,
      explanation: 'Hortatory Exposition diakhiri dengan Recommendation (saran tindakan nyata) menggunakan modal "should", "ought to", atau "must".',
    },
    {
      id: 'enl-q23',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'Compare the two exposition types in the table below. Which statement accurately completes cell [X]?',
      questionTable: {
        title: 'Analytical vs Hortatory Exposition Matrix',
        headers: ['Feature', 'Analytical Exposition', 'Hortatory Exposition'],
        rows: [
          ['Primary Goal', 'Persuade that an issue matters', 'Persuade readers to take action'],
          ['Closing Section', 'Reiteration', '[X]'],
          ['Dominant Tense', 'Simple Present Tense', 'Simple Present Tense'],
        ],
      },
      options: [
        'Coda summarizing a legendary dragon quest',
        'Complication introducing a villain into town',
        'Recommendation urging specific public action',
        'Orientation describing childhood travel memories',
      ],
      correctIndex: 2,
      explanation: 'Bagian penutup (closing section) pada Hortatory Exposition adalah Recommendation yang menganjurkan tindakan kepada pembaca.',
    },
    {
      id: 'enl-q24',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'Select the grammatically correct connector: "____ high seasonal tides along the Sidoarjo coast, well-maintained mangroves reduce shoreline erosion."',
      options: [
        'Although',
        'Even though',
        'Because',
        'Despite',
      ],
      correctIndex: 3,
      explanation: '"High seasonal tides along the Sidoarjo coast" adalah Noun Phrase (tanpa kata kerja finit), sehingga wajib memakai "Despite" (atau In spite of).',
    },
    {
      id: 'enl-q25',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'Which passive modal sentence is grammatically accurate for an academic exposition on estuarine waste management?',
      options: [
        'Industrial plastic waste must be filtered before entering the delta.',
        'Industrial plastic waste must filtering before entering the delta.',
        'Industrial plastic waste must to be filter before entering the delta.',
        'Industrial plastic waste must been filtered before entering the delta.',
      ],
      correctIndex: 0,
      explanation: 'Pola kalimat pasif dengan modal adalah: Modal (must/should) + be + Past Participle (V3: filtered).',
    },
    {
      id: 'enl-q26',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'Examine the environmental survey table below. Which conclusion is strongly supported by the empirical data?',
      questionTable: {
        title: 'Sidoarjo Coastal Pond Observation Summary (Hypothetical Class Dataset)',
        headers: ['Village Zone', 'Mangrove Cover (%)', 'Recorded Shoreline Loss (m/yr)'],
        rows: [
          ['Zone East-A', '78%', '0.4 m'],
          ['Zone East-B', '42%', '1.9 m'],
          ['Zone East-C', '15%', '4.6 m'],
        ],
      },
      options: [
        'Zones with higher mangrove cover suffer drastically greater erosion annually',
        'Zone East-C demonstrates that zero vegetation prevents tidal waves completely',
        'Mangrove cover percentages show zero relation to annual coastline stability',
        'Denser mangrove coverage correlates strongly with lower shoreline erosion loss',
      ],
      correctIndex: 3,
      explanation: 'Data tabel membuktikan semakin tinggi tutupan mangrove (78% vs 15%), semakin kecil abrasi garis pantai (0,4 m/tahun vs 4,6 m/tahun).',
    },
    {
      id: 'enl-q27',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'In the PEEL paragraph method for writing exposition arguments, what does the letter "E" for Evidence require?',
      options: [
        'Fictional dialogue invented between talking forest creatures',
        'Irrelevant personal anecdotes disconnected from the thesis statement',
        'Exaggerated slogans written purely in capital letters without proof',
        'Verified data, scientific observations, or credible case examples',
      ],
      correctIndex: 3,
      explanation: 'Unsur Evidence pada paragraf argumentasi PEEL menuntut data terukur, hasil observasi ilmiah, atau contoh kasus nyata.',
    },
    {
      id: 'enl-q28',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'Which sentence below relies on emotional bias rather than objective academic exposition?',
      options: [
        'Mangrove wetlands sequester significant carbon in coastal soils.',
        'Coastal erosion poses measurable risks to traditional pond yields.',
        'Everybody knows people who ignore trees have zero brains at all.',
        'Community planting programs can gradually stabilize estuarine banks.',
      ],
      correctIndex: 2,
      explanation: 'Kalimat "have zero brains at all" bersifat serangan emosional/bias subjektif, bukan argumen eksposisi akademik yang objektif.',
    },
    {
      id: 'enl-q29',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'Choose the sentence that correctly pairs "Although" with a complete clause:',
      options: [
        'Although the heavy rain, students joined the coastal survey.',
        'Although of heavy rain, students joined the coastal survey.',
        'Although it rained heavily, students joined the coastal survey.',
        'Although raining hard yesterday, students joined the coastal survey.',
      ],
      correctIndex: 2,
      explanation: '"Although" wajib diikuti klausa lengkap berpola Subject + Verb ("it rained heavily").',
    },
    {
      id: 'enl-q30',
      chapterId: 'binglanjut-bab-3',
      chapterTitle: 'Unit 3: Analytical & Hortatory Exposition',
      prompt: 'Which revision demonstrates academic nominalization that strengthens an Analytical Exposition thesis about coastal soil?',
      options: [
        'Because people cut down trees fast, the river mud washes away quickly.',
        'Rapid deforestation accelerates coastal sediment erosion along estuaries.',
        'People should stop cutting trees today because mud washes out fast.',
        'Yesterday, the villagers cut lots of green mangrove stems near ponds.',
      ],
      correctIndex: 1,
      explanation: 'Nominalisasi mengubah frasa kerja informal menjadi nomina abstrak padat ("Rapid deforestation", "coastal sediment erosion") sehingga nada eksposisi menjadi objektif dan akademik.',
    },
  ],
};
