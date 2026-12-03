import type { Subject } from '../types';

export const binggrisSubject: Subject = {
  id: 'binggris-11',
  code: 'ENG-11',
  name: 'Bahasa Inggris (English for Change)',
  shortName: 'B. Inggris',
  category: 'Wajib',
  audioLang: 'en-US',
  texture: 'mc-tex-lapis',
  accentHex: '#1f4896',
  bookRef: 'Puji Astuti, dkk. — Bahasa Inggris: English for Change SMA/MA Kelas XI (Kemendikdasmen · TA 2026–2027)',
  description:
    'Mempelajari Digital Literacies and My Identities (Analytical Exposition, Social Media Captions & Opinion/Agreeing-Disagreeing), Love Your Environment (Descriptive/Procedural, Passive Voice & Comparison), serta Healthy Life for a Healthy Future (Hortatory Exposition, Conditionals & Invitation).',
  chapters: [
    {
      id: 'binggris-bab-1',
      number: 1,
      title: 'Digital Literacies and My Identities (Analytical Exposition & Captions)',
      illustrationId: 'binggris-digital-literacy',
      summary:
        'Unit 1 integrates Analytical Exposition essays, digital footprint etiquette, social media captions, Subject Questions, Transitional Words, and polite opinion expressions.',
      readingPassage: {
        title: 'Unit 1 Excerpt: "Why Digital Etiquette Matters for High School Students"',
        source: 'Adapted from English for Change Grade XI (Puji Astuti, dkk.)',
        excerpt:
          'Students construct digital identities daily on social media. Firstly, polite interaction prevents cyberbullying and preserves mutual respect. Secondly, verifying sources builds trustworthiness. In conclusion, practicing responsible digital etiquette is essential for young citizens.',
      },
      visualTables: [
        {
          title: 'Master Table Unit 1: Analytical Exposition, Captions & Digital Literacy',
          headers: ['Concept', 'Meaning, Structure & Differences', 'Exam Clue / Sample'],
          rows: [
            [
              'Analytical Exposition vs\nHortatory Exposition',
              'Difference:\n1. Analytical Exposition: persuades readers an issue is important\n   Structure:\n   - Thesis (writer stance)\n   - Arguments (reasons + facts)\n   - Reiteration (restatement without command)\n2. Hortatory Exposition: persuades readers to take action\n   Structure:\n   - Thesis -> Arguments -> Recommendation (uses should/must)',
              'Clue:\nAnalytical ends with "In conclusion / Therefore" without "should".',
            ],
            [
              'Digital Footprint, Netiquette &\nSocial Media Captions',
              'Meaning:\nPermanent trace of online actions and polite digital conduct.\nCaption Types (Functional Text):\n1. Identification (who/what)\n2. Cutline (who + action + context)\n3. Quote / Group Identification / Expanded caption',
              'Sample:\nVerify news before reposting; activate 2FA; credit image owners.',
            ],
            [
              'Expressing Opinions,\nAgreeing & Disagreeing',
              'Patterns:\n1. Giving Opinion: "In my view..." / "I strongly believe..."\n2. Agreeing: "I couldn’t agree more" / "That’s a valid point"\n3. Polite Disagreeing: "I see your point, however..." / "I respectfully disagree"',
              'Clue:\nAlways keep disagreements polite and evidence-based.',
            ],
          ],
        },
        {
          title: 'Grammar Matrix Unit 1: Subject Questions, Connectors, Suggestions & Offers',
          headers: ['Grammar Item', 'Formula / Pattern', 'Sample Sentence'],
          rows: [
            [
              'Subject Questions',
              'Pattern:\nWho / What + Main Verb (+ Object)?\nRule:\nDo NOT insert auxiliary "do / does / did" when Who/What is the subject.',
              'Correct:\n"Who manages the school privacy campaign?"',
            ],
            [
              'Transitional Sequence &\nCausal Words',
              'Types:\n1. Sequence: Firstly, Secondly, Moreover, Furthermore, In addition\n2. Conclusion: Therefore, Consequently, In conclusion',
              'Correct:\n"Firstly, check the URL; moreover, verify the author."',
            ],
            [
              'Suggestions &\nOffers',
              'Patterns:\n1. Suggestions: Why don’t you + V1? / How about + V-ing? / S + had better + V1\n2. Offers: Would you like me to + V1? / Shall I + V1?',
              'Suggestion: "How about enabling 2FA?"\nOffer: "Shall I check that link?"',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Analytical Exposition Structure',
          detail:
            'Structure:\n1. Thesis: introduces topic and writer’s position\n2. Arguments: logical reasons backed by data\n3. Reiteration: restates thesis without giving direct commands',
        },
        {
          heading: 'Subject Questions Rule',
          detail:
            'Rule:\n1. Ask who/what performs the action using "Who / What + conjugated Verb"\n2. Never add "do/does/did" in affirmative subject questions',
        },
        {
          heading: 'Transitional & Causal Markers',
          detail:
            'Usage:\n1. Ordering points: firstly, moreover, furthermore\n2. Stating result: therefore, because, consequently, in conclusion',
        },
        {
          heading: 'Digital Safety & Captions',
          detail:
            'Key Practices:\n1. Protect personal IDs, enable 2FA, and avoid cyberbullying\n2. Write clear captions explaining photo context, credit, and purpose',
        },
        {
          heading: 'Opinions, Offers & Polite Disagreement',
          detail:
            'Expressions:\n1. Opinion: "From my perspective..."\n2. Agreement: "I completely agree"\n3. Soft Disagreement: "I understand your view, yet..."',
        },
      ],
      companionNotes: [
        'Konteks Sidoarjo: Siswa membahas literasi digital saat mempromosikan UMKM Batik Tulis Jetis maupun memeriksa validitas berita lokal.',
        'Pembeda cepat SAS: Analytical berakhir di Reiteration (penegasan); Hortatory berakhir di Recommendation (saran pakai should/ought to).',
      ],
      examples: [
        {
          title: 'Spotting Reiteration',
          caseText: '"In conclusion, checking facts protects students from digital misinformation."',
          sasKey: 'Restates thesis without modal "should/must" -> Reiteration in Analytical Exposition.',
        },
        {
          title: 'Forming Subject Questions',
          caseText: 'Question asking for the subject of "Nia reports the fake account."',
          sasKey: 'Correct form: "Who reports the fake account?" (No "does").',
        },
      ],
      goldenRuleTitle: 'Unit 1 Golden Rule',
      goldenRuleText: 'Analytical = Thesis + Arguments + Reiteration | Subject Question = Who/What + Verb (no do/does) | Suggestion: How about + V-ing.',
    },
    {
      id: 'binggris-bab-2',
      number: 2,
      title: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      illustrationId: 'binggris-love-environment',
      summary:
        'Unit 2 covers environmental Descriptive and Procedure texts using Noun Phrases, Imperatives, Passive Voice, Degrees of Comparison, and Cause-Effect.',
      readingPassage: {
        title: 'Unit 2 Excerpt: "How to Make Eco-Bricks from Plastic Waste"',
        source: 'Adapted from English for Change Grade XI Unit 2',
        excerpt:
          'Plastic waste clogs drainage channels because of careless disposal. First, collect clean, dry plastic bottles and wrappers. Next, cut wrappers into small pieces and press them tightly using a wooden stick. Finally, seal the cap securely once the bottle feels rock-solid.',
      },
      visualTables: [
        {
          title: 'Master Table Unit 2: Descriptive, Procedure & 3R Eco-Actions',
          headers: ['Text / Concept', 'Meaning, Structure & Features', 'Exam Clue / Sample'],
          rows: [
            [
              'Descriptive Text vs\nProcedure Text',
              'Difference:\n1. Descriptive Text: describes a specific place or issue\n   Structure: Identification -> Description (Simple Present + adjectives)\n2. Procedure Text: explains step-by-step instructions\n   Structure: Goal -> Materials/Tools -> Steps (Imperative V1 + sequence)',
              'Sample:\nDescriptive: Adiwiyata green schoolyard.\nProcedure: "First, wash; next, press wrappers tightly."',
            ],
            [
              '3R Principle &\nExpanded Noun Phrase',
              '3R Waste Hierarchy:\n1. Reduce: cut down single-use plastic\n2. Reuse: use items again\n3. Recycle: reprocess waste into new items\nNoun Phrase Order:\nOpinion / Size / Condition / Material + Head Noun',
              'Sample NP:\n"clean dry plastic bottles"\n"biodegradable kitchen waste"',
            ],
          ],
        },
        {
          title: 'Grammar Matrix Unit 2: Cause-Effect, Passive Voice & Comparison',
          headers: ['Grammar Feature', 'Exact Formula & Usage Rule', 'Correct Example'],
          rows: [
            [
              'Because vs\nBecause of / Due to',
              'Difference:\n1. because + Complete Clause (S + V)\n2. because of / due to + Noun Phrase (no finite verb)',
              'Correct:\n"Floods happen because people litter."\n"Floods happen due to plastic litter."',
            ],
            [
              'Passive Voice\n(Present, Past & Modal)',
              'Formulas:\n1. Present Passive: S + am/is/are + V3\n2. Past Passive: S + was/were + V3\n3. Modal Passive: S + should/must + be + V3',
              'Correct:\n"Organic waste is sorted by students."\n"Bottles must be rinsed before pressing."',
            ],
            [
              'Degrees of Comparison',
              'Formulas:\n1. Positive: as + Adj + as\n2. Comparative: Adj-er / more + Adj + than\n3. Superlative: the + Adj-est / the most + Adj',
              'Correct:\n"Glass jars are cleaner and more durable than thin bags."',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Descriptive vs Procedure Text',
          detail:
            'Difference:\n1. Descriptive: Identification -> Description (portraits & sensory adjectives)\n2. Procedure: Goal -> Materials -> Steps (imperative verbs V1)',
        },
        {
          heading: 'Imperatives & Sequence Words',
          detail:
            'Pattern:\n1. Begin procedural steps with base verb V1 ("Separate, press, seal")\n2. Link order with "first, next, then, after that, finally"',
        },
        {
          heading: 'Because vs Because of / Due to',
          detail:
            'Rule:\n1. Use "because" before a full clause (Subject + Verb)\n2. Use "because of" or "due to" before a Noun Phrase',
        },
        {
          heading: 'Passive Voice Patterns',
          detail:
            'Formulas:\n1. Simple Present: am/is/are + V3\n2. Simple Past: was/were + V3\n3. Modal: modal (must/should/can) + be + V3',
        },
        {
          heading: 'Degrees of Comparison',
          detail:
            'Rules:\n1. Short adjectives (1 syllable): "-er / -est" (cleaner, cleanest)\n2. Long adjectives (2+ syllables): "more / most" (more durable)',
        },
      ],
      companionNotes: [
        'Program Adiwiyata Sidoarjo: Sekolah menerapkan pemilahan sampah kantin, biopori, dan kompos organik selaras dengan teks Unit 2.',
        'Periksa selalu kata setelah rumpang pada soal "because vs because of": ada kata kerja -> "because"; hanya benda -> "because of/due to".',
      ],
      examples: [
        {
          title: 'Choosing "Because of" Correctly',
          caseText: '"Coastal habitats suffer ___ microplastic pollution."',
          sasKey: '"Microplastic pollution" is a Noun Phrase (no verb) -> use "because of" or "due to".',
        },
        {
          title: 'Active to Passive Transformation',
          caseText: 'Active: "Students recycle old paper."',
          sasKey: 'Present Passive: "Old paper is recycled by students."',
        },
      ],
      goldenRuleTitle: 'Unit 2 Golden Rule',
      goldenRuleText: 'Procedure = Goal + Materials + Steps (V1) | Because + S+V; Due to + NP | Passive = to be / modal be + V3.',
    },
    {
      id: 'binggris-bab-3',
      number: 3,
      title: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      illustrationId: 'binggris-healthy-life',
      summary:
        'Unit 3 examines teen physical-mental health through Hortatory Exposition (ending in Recommendation), Conditional Type 1 & 2, and Formal Invitations.',
      readingPassage: {
        title: 'Unit 3 Excerpt: "Why Teens Should Maintain Balanced Nutrition and Sleep"',
        source: 'Adapted from English for Change Grade XI Unit 3',
        excerpt:
          'Many teenagers skip breakfast and scroll phones past midnight. If students continue this sedentary habit, their concentration will drop sharply. Therefore, adolescents should choose nutrient-rich meals, stay hydrated, and switch off screens before bed.',
      },
      visualTables: [
        {
          title: 'Master Table Unit 3: Hortatory Exposition & Healthy Life Terms',
          headers: ['Concept / Term', 'Meaning, Structure & Features', 'Exam Clue / Sample'],
          rows: [
            [
              'Hortatory Exposition',
              'Meaning:\nText persuading readers to do or avoid something.\nStructure:\n1. Thesis (issue & stance)\n2. Arguments (reasons + facts)\n3. Recommendation (call to action)',
              'Clue:\nFinal paragraph uses "should / ought to / had better / must".',
            ],
            [
              'Health Literacy Vocabulary',
              'Key Terms:\n1. Balanced Diet: right carbs, protein, fiber, vitamins\n2. Sedentary Lifestyle: prolonged sitting with little exercise\n3. Sleep Hygiene: screen-free rest (7–9 hours)\n4. Hydration & Mental Well-being: adequate water + stress management',
              'Sample:\nSwitching off phones before sleep improves classroom focus.',
            ],
          ],
        },
        {
          title: 'Grammar Matrix Unit 3: Conditionals (Type 1 & 2) & Formal Invitation',
          headers: ['Structure', 'Exact Formula & Parts', 'Sample Sentence / Layout'],
          rows: [
            [
              'Conditional Type 1\n(Real Future)',
              'Formula:\nIf + S + V1(s/es), S + will / can / should + V1\nRule:\nNever put "will" inside the "if" clause.',
              'Sample:\n"If teens sleep well, they will focus better."',
            ],
            [
              'Conditional Type 2\n(Unreal Present)',
              'Formula:\nIf + S + V2 / were, S + would / could + V1\nNote:\nUse "were" for all subjects in formal standard English.',
              'Sample:\n"If students slept earlier, they would feel fresher."',
            ],
            [
              'Modals of Advice &\nFormal Invitation',
              'Advice Pattern:\nS + should / ought to / had better + V1\nFormal Invitation Parts:\n1. Invitee -> 2. Body (Occasion, Day/Date, Time, Venue) -> 3. RSVP -> 4. Inviter',
              'Invitation Clue:\nRSVP = Répondez s’il vous plaît (confirmation of attendance).',
            ],
          ],
        },
      ],
      numberedPoints: [
        {
          heading: 'Hortatory Exposition Purpose',
          detail:
            'Structure:\n1. Thesis -> 2. Arguments -> 3. Recommendation\nLanguage Clue:\nUses advice modals ("should", "ought to", "had better", "must") in the closing paragraph.',
        },
        {
          heading: 'Conditional Type 1 (Real Future)',
          detail:
            'Formula:\nIf + Present Simple (V1/s/es), Subject + will/can + V1.\nUsage:\nExpresses realistic cause and future result.',
        },
        {
          heading: 'Conditional Type 2 (Unreal Present)',
          detail:
            'Formula:\nIf + Past Simple (V2 / were), Subject + would/could + V1.\nUsage:\nExpresses imaginary present situations or polite advice.',
        },
        {
          heading: 'Health Literacy Terms',
          detail:
            'Key Vocabulary:\n1. Sedentary lifestyle (too much sitting)\n2. Balanced diet (nutritious proportions)\n3. Adequate sleep & hydration\n4. Mental well-being',
        },
        {
          heading: 'Formal Invitation Components',
          detail:
            'Required Elements:\n1. Invitee (receiver)\n2. Occasion, Day/Date, Time, Venue\n3. RSVP contact\n4. Inviter (host)',
        },
      ],
      companionNotes: [
        'Trik SAS Kelas XI: Pada soal menentukan Recommendation, cari paragraf penutup bermodal "should / ought to / must / recommended".',
        'Jangan lupa RSVP = "Répondez s’il vous plaît" (permohonan konfirmasi kehadiran pada Formal Invitation).',
      ],
      examples: [
        {
          title: 'Spotting Recommendation Paragraph',
          caseText: '"Therefore, teenagers ought to switch off screens 45 minutes before sleeping."',
          sasKey: 'Modals "ought to" di paragraf akhir menandai Recommendation pada Hortatory Exposition.',
        },
        {
          title: 'Applying Conditional Type 1 vs 2',
          caseText: 'Type 1: "If Nia drinks water, she will stay fresh." | Type 2: "If Nia were taller, she would join."',
          sasKey: 'Type 1 = V1 + will; Type 2 = V2/were + would.',
        },
      ],
      goldenRuleTitle: 'Unit 3 Golden Rule',
      goldenRuleText: 'Hortatory = Thesis + Arguments + Recommendation (should) | Type 1: If + V1, will + V1 | Type 2: If + V2/were, would + V1.',
    },
  ],
  quickReviewPoints: [
    'Analytical Exposition ends with Reiteration (restatement); Hortatory Exposition ends with Recommendation (should/ought to).',
    'Subject Questions use "Who/What + Verb" directly without auxiliary do/does/did.',
    'Because + Clause (S+V) | Because of / Due to + Noun Phrase.',
    'Passive Voice always requires to be / modal be + V3 (Past Participle).',
    'Conditional Type 1: If + Present, will + V1 | Type 2: If + V2/were, would + V1.',
    'Formal Invitation must state Invitee, Occasion, Date, Time, Venue, RSVP, and Inviter.',
  ],
  coreRules: [
    { title: 'Analytical vs Hortatory', formula: 'Analytical -> Reiteration | Hortatory -> Recommendation (should)' },
    { title: 'Cause & Passive', formula: 'due to + NP | Passive = am/is/are/was/were/modal be + V3' },
    { title: 'Conditionals 1 & 2', formula: 'Type 1: If + V1, will + V1 | Type 2: If + V2/were, would + V1' },
    { title: 'Subject Questions', formula: 'Who/What + Main Verb (NO do/does/did)' },
  ],
  sasTips: [
    'Cek paragraf terakhir untuk membedakan Analytical (menegaskan kembali) vs Hortatory (saran dengan should/ought to/must).',
    'Cek kata setelah rumpang pada soal because/because of: ada kata kerja -> because; frasa benda -> because of/due to.',
    'Pada soal Conditional, jangan pernah memilih "will" atau "would" di dalam klausa "If...".',
    'Main idea paragraf berbahasa Inggris umumnya berada pada kalimat pertama (deduktif) setiap paragraf.',
  ],
  officialSources: [
    {
      title: 'Bahasa Inggris: English for Change untuk SMA/MA Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen (Puji Astuti, dkk.)',
      description: 'Buku siswa resmi Kurikulum Merdeka TA 2026–2027 mencakup Unit 1 Digital Literacies, Unit 2 Environment, dan Unit 3 Healthy Life.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Ruang GTK — Modul Ajar Bahasa Inggris Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Referensi resmi capaian pembelajaran dan modul ajar guru SMA di Sidoarjo.',
      url: 'https://guru.kemendikdasmen.go.id',
    },
    {
      title: 'BBC Learning English — Grammar, Vocabulary & Reading',
      publisher: 'BBC World Service',
      description: 'Sumber latihan tata bahasa terpercaya (Passive Voice, Conditionals, Exposition Connectors) bagi pelajar SMA.',
      url: 'https://www.bbc.co.uk/learningenglish',
    },
    {
      title: 'Brain Academy & Zenius — Kisi-Kisi SAS Bahasa Inggris XI',
      publisher: 'Brain Academy (Ruangguru) & Zenius',
      description: 'Artikel pembahasan soal teks Analytical/Hortatory Exposition, Passive Voice, Captions, dan Suggestions.',
      url: 'https://www.brainacademy.id',
    },
  ],
  questions: [
    {
      id: 'eng-q1',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'What is the primary communicative purpose of an Analytical Exposition text about digital literacy?',
      options: [
        'To persuade readers that an issue is important to consider',
        'To entertain readers with an imaginary science fiction story',
        'To list chronological steps for assembling a school computer',
        'To describe the physical shape of a new smartphone model',
      ],
      correctIndex: 0,
      explanation: 'Tujuan komunikatif Analytical Exposition adalah meyakinkan pembaca bahwa suatu isu penting untuk diperhatikan melalui argumen logis.',
    },
    {
      id: 'eng-q2',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'Which generic structure correctly completes the sequence of an Analytical Exposition text: Thesis -> Arguments -> ....?',
      options: ['Orientation', 'Reiteration', 'Complication', 'Resolution'],
      correctIndex: 1,
      explanation: 'Struktur umum Analytical Exposition terdiri atas Thesis (pernyataan pendapat awal), Arguments (alasan pendukung), dan Reiteration (penegasan kembali tesis).',
    },
    {
      id: 'eng-q3',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'Read the sentence: "Posting harsh comments anonymously online leaves a permanent negative trace on your digital reputation." What does "digital footprint" mainly refer to?',
      options: [
        'The price paid for monthly internet data plans',
        'The brand logo printed on a school laptop',
        'The trail of data left behind during online activity',
        'The battery life remaining on a mobile phone',
      ],
      correctIndex: 2,
      explanation: '"Digital footprint" berarti rekam jejak data yang ditinggalkan seseorang setiap kali mengunggah, berkomentar, atau beraktivitas di internet.',
    },
    {
      id: 'eng-q4',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'Study the table below summarizing student digital habits and evaluate the safest practice.',
      questionTable: {
        title: 'Online Security & Etiquette Survey',
        headers: ['Student', 'Password Habit', 'Before Sharing News'],
        rows: [
          ['Rafi', 'Uses birthday on all accounts', 'Shares immediately if viral'],
          ['Salsa', 'Shares password with close friends', 'Reads only the headline'],
          ['Dimas', 'Writes password on desk sticker', 'Asks random group chat'],
          ['Nayla', 'Enables two-factor authentication', 'Verifies official source first'],
        ],
      },
      options: [
        'Rafi follows strong digital privacy rules',
        'Salsa practices proper fact-checking steps',
        'Dimas protects personal account data safely',
        'Nayla demonstrates responsible digital literacy',
      ],
      correctIndex: 3,
      explanation: 'Nayla mengaktifkan autentikasi dua faktor (2FA) dan memverifikasi sumber resmi sebelum membagikan berita, yang merupakan praktik literasi digital yang aman.',
    },
    {
      id: 'eng-q5',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'Which verb tense is predominantly used in an Analytical Exposition text to state general facts and opinions?',
      options: [
        'Simple Present Tense',
        'Past Continuous Tense',
        'Future Perfect Tense',
        'Past Perfect Continuous',
      ],
      correctIndex: 0,
      explanation: 'Teks eksposisi analitis dominan menggunakan Simple Present Tense karena memaparkan fakta umum dan pandangan penulis pada masa kini.',
    },
    {
      id: 'eng-q6',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'Complete the paragraph: "First, fact-checking prevents panic among students. ____, it encourages critical reading before commenting online."',
      options: ['Meanwhile', 'Furthermore', 'Although', 'Unless'],
      correctIndex: 1,
      explanation: 'Kata penghubung "Furthermore" (selain itu/lebih lanjut) merupakan internal conjunction yang tepat untuk menambah argumen kedua setelah "First".',
    },
    {
      id: 'eng-q7',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'Which expression is most appropriate to disagree politely during a classroom debate on social media rules?',
      options: [
        'Your idea makes zero sense to anyone here.',
        'Stop talking because nobody agrees with you.',
        'I see your point, however, privacy comes first.',
        'Only foolish people think that way today.',
      ],
      correctIndex: 2,
      explanation: 'Ungkapan "I see your point, however..." menunjukkan sikap saling menghargai sekaligus menyampaikan pandangan berbeda secara santun.',
    },
    {
      id: 'eng-q8',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'A student copies an entire article from an online blog for a school essay without citing the author. Which digital ethic principle is violated?',
      options: [
        'Hardware maintenance',
        'Screen brightness',
        'Network speed',
        'Copyright respect',
      ],
      correctIndex: 3,
      explanation: 'Mengambil karya tulis orang lain tanpa mencantumkan sumber merupakan plagiarisme yang melanggar etika hak cipta (copyright).',
    },
    {
      id: 'eng-q9',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'Read the closing line: "In conclusion, critical digital literacy clearly empowers teenagers to stay safe and ethical online." This paragraph functions as the ....',
      options: ['Reiteration', 'Thesis statement', 'First argument', 'Counterargument'],
      correctIndex: 0,
      explanation: 'Frasa "In conclusion" yang menegaskan kembali gagasan utama tanpa memberi perintah tindakan merupakan ciri bagian Reiteration pada Analytical Exposition.',
    },
    {
      id: 'eng-q10',
      chapterId: 'binggris-bab-1',
      chapterTitle: 'Digital Literacies and My Identities (Analytical Exposition)',
      prompt: 'Which word in the sentence "Many teenagers believe that authentic identity matters more than online followers" is a mental verb?',
      options: ['Teenagers', 'Believe', 'Authentic', 'Followers'],
      correctIndex: 1,
      explanation: 'Kata "believe" (percaya/meyakini) merupakan mental verb (kata kerja yang berkaitan dengan pikiran/persepsi) yang sering muncul di teks eksposisi.',
    },
    {
      id: 'eng-q11',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'Complete the sentence accurately: "Several coastal neighborhoods experienced severe flooding ____ blocked drainage canals."',
      options: ['because', 'although', 'due to', 'despite'],
      correctIndex: 2,
      explanation: 'Frasa "blocked drainage canals" adalah Noun Phrase (tanpa kata kerja), sehingga penghubung sebab-akibat yang tepat adalah "due to" atau "because of".',
    },
    {
      id: 'eng-q12',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'Look at the instruction: "____ the plastic bottle thoroughly before stuffing it with clean dry wrappers to make an ecobrick." Which imperative verb fits best?',
      options: ['Rinsing', 'Rinsed', 'To rinse', 'Rinse'],
      correctIndex: 3,
      explanation: 'Kalimat perintah dalam Procedure Text diawali dengan kata kerja dasar bentuk pertama (Base Verb / V1), yaitu "Rinse".',
    },
    {
      id: 'eng-q13',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'Bringing your own reusable stainless bottle to school instead of buying bottled water every day best illustrates which 3R principle?',
      options: ['Reduce', 'Destroy', 'Discard', 'Pollute'],
      correctIndex: 0,
      explanation: 'Membawa botol minum sendiri mengurangi timbulan sampah plastik sekali pakai sejak awal, sehingga merupakan penerapan prinsip Reduce.',
    },
    {
      id: 'eng-q14',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'Examine the waste management table below to identify the correct classification.',
      questionTable: {
        title: 'School Eco-Sorting Guide',
        headers: ['Bin Color', 'Waste Category', 'Examples'],
        rows: [
          ['Green', 'Organic / Biodegradable', 'Fruit peels, dry leaves, leftover vegetables'],
          ['Yellow', 'Recyclable Plastic & Metal', 'Clean mineral bottles, soda cans'],
          ['Blue', 'Clean Paper & Cardboard', 'Old notebooks, cardboard boxes'],
          ['Red', 'Hazardous (B3)', 'Used batteries, broken light bulbs'],
        ],
      },
      options: [
        'Broken light bulbs belong in the green bin',
        'Old notebooks belong in the blue paper bin',
        'Fruit peels should go into the red hazardous bin',
        'Used batteries should be mixed with kitchen scraps',
      ],
      correctIndex: 1,
      explanation: 'Berdasarkan tabel panduan pemilahan sampah sekolah, buku catatan bekas (old notebooks) masuk ke tempat sampah kertas berwarna biru (Blue).',
    },
    {
      id: 'eng-q15',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'In a Descriptive Text about a mangrove forest ecosystem, what are the two main generic structure sections?',
      options: [
        'Goal and Materials',
        'Thesis and Recommendation',
        'Identification and Description',
        'Orientation and Coda',
      ],
      correctIndex: 2,
      explanation: 'Struktur umum Descriptive Text terdiri atas Identification (pengenalan objek/tempat) dan Description (penjabaran ciri spesifik objek tersebut).',
    },
    {
      id: 'eng-q16',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'Which option presents a grammatically well-ordered expanded noun phrase for an environmental report?',
      options: [
        'Bottles plastic blue crushed two',
        'Plastic two blue crushed bottles',
        'Crushed two blue bottles plastic',
        'Two crushed blue plastic bottles',
      ],
      correctIndex: 3,
      explanation: 'Urutan kata sifat frasa nomina bahasa Inggris mengikuti pola: Determiner/Number (Two) + Past Participle/Shape (crushed) + Color (blue) + Material (plastic) + Noun (bottles).',
    },
    {
      id: 'eng-q17',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'Which connector correctly shows the cause with a complete clause: "Urban temperatures keep rising ____ green spaces are shrinking rapidly."',
      options: ['because', 'due to', 'because of', 'thanks to'],
      correctIndex: 0,
      explanation: 'Setelah rumpang terdapat klausa lengkap berpola Subject + Verb ("green spaces are shrinking"), sehingga kata penghubung yang tepat adalah "because".',
    },
    {
      id: 'eng-q18',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'In the sentence "Composting turns biodegradable kitchen scraps into fertile garden soil", what does "biodegradable" mean?',
      options: [
        'Impossible to break down naturally',
        'Capable of decaying naturally by bacteria',
        'Made from heavy industrial metals',
        'Extremely dangerous for human touch',
      ],
      correctIndex: 1,
      explanation: '"Biodegradable" berarti dapat terurai secara alami oleh mikroorganisme di alam, seperti sisa sayur dan daun kering.',
    },
    {
      id: 'eng-q19',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'Arrange these scrambled composting steps into the most logical sequence: (1) Cover the bin tightly. (2) Layer dry leaves and fruit peels. (3) Stir the mixture weekly. (4) Prepare a perforated container.',
      options: ['(2)-(4)-(1)-(3)', '(1)-(2)-(3)-(4)', '(4)-(2)-(1)-(3)', '(3)-(1)-(4)-(2)'],
      correctIndex: 2,
      explanation: 'Urutan prosedur yang logis dimulai dengan menyiapkan wadah berlubang (4), menyusun lapisan daun dan kulit buah (2), menutup wadah rapat (1), lalu mengaduk setiap pekan (3).',
    },
    {
      id: 'eng-q20',
      chapterId: 'binggris-bab-2',
      chapterTitle: 'Love Your Environment (Descriptive, Procedural & Eco-Awareness)',
      prompt: 'Why is the word "Finally" commonly placed before the last step of an eco-friendly Procedure Text?',
      options: [
        'To introduce a completely unrelated topic',
        'To express regret about past pollution',
        'To replace the list of required tools',
        'To signal the concluding action in order',
      ],
      correctIndex: 3,
      explanation: '"Finally" merupakan sequence connector yang menandai langkah penutup dalam urutan prosedur.',
    },
    {
      id: 'eng-q21',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'What distinguishes the ending of a Hortatory Exposition from an Analytical Exposition?',
      options: [
        'Hortatory ends with a recommendation for action',
        'Hortatory ends with a fictional plot twist',
        'Analytical ends with strict medical prescriptions',
        'Analytical ends without restating any opinion',
      ],
      correctIndex: 0,
      explanation: 'Hortatory Exposition diakhiri dengan Recommendation (saran agar pembaca bertindak), sedangkan Analytical ditutup dengan Reiteration (penegasan ulang opini).',
    },
    {
      id: 'eng-q22',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'Read the paragraph: "Therefore, high school students ought to limit caffeinated energy drinks and choose fresh water during exam week." Which modal verb signals a recommendation here?',
      options: ['Limit', 'Ought to', 'Choose', 'During'],
      correctIndex: 1,
      explanation: 'Modal "ought to" (sebaiknya/seyogianya) merupakan penanda khas kalimat rekomendasi dalam teks Hortatory Exposition.',
    },
    {
      id: 'eng-q23',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'Complete the Conditional Sentence Type 1: "If teenagers ____ briskly for thirty minutes every morning, their cardiovascular fitness will improve."',
      options: ['walked', 'walking', 'walk', 'had walked'],
      correctIndex: 2,
      explanation: 'Conditional Sentence Type 1 memakai Simple Present Tense pada klausa syarat (If + plural subject "teenagers" + V1 "walk") dan "will + V1" di klausa utama.',
    },
    {
      id: 'eng-q24',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'Review the nutrition and lifestyle table below to identify the healthiest daily routine.',
      questionTable: {
        title: 'Teenager Daily Wellness Comparison',
        headers: ['Student', 'Sleep Duration', 'Beverage Choice', 'Physical Activity'],
        rows: [
          ['Kevin', '5 hours', '3 cans of sweet soda', 'Gaming 6 hours'],
          ['Tari', '6 hours', '2 iced milk teas', 'No exercise'],
          ['Rangga', '4.5 hours', 'Strong coffee at midnight', '10 minutes walking'],
          ['Aulia', '8 hours', '2 liters plain water', '35 minutes jogging'],
        ],
      },
      options: [
        'Kevin shows the best sleep hygiene habits',
        'Tari maintains an active athletic lifestyle',
        'Rangga keeps sugar and caffeine well balanced',
        'Aulia fulfills balanced rest, hydration, and exercise',
      ],
      correctIndex: 3,
      explanation: 'Aulia tidur cukup 8 jam, minum air putih 2 liter, dan berolahraga lari ringan 35 menit, sesuai prinsip gaya hidup sehat remaja.',
    },
    {
      id: 'eng-q25',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'In the passage "A sedentary lifestyle increases the risk of obesity among urban teenagers", what does "sedentary lifestyle" mean?',
      options: [
        'A routine involving very little physical movement',
        'A strict diet consisting only of fresh fruit',
        'A morning program of intensive marathon training',
        'A habit of sleeping outdoors during weekends',
      ],
      correctIndex: 0,
      explanation: '"Sedentary lifestyle" berarti gaya hidup kurang gerak (banyak duduk atau berbaring menatap layar tanpa aktivitas fisik memadai).',
    },
    {
      id: 'eng-q26',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'Which thesis statement clearly suits a Hortatory Exposition encouraging healthy school lunches?',
      options: [
        'Yesterday our school canteen sold fifty bowls of noodles.',
        'Providing nutritious school lunches is vital for student focus.',
        'First, wash the fresh spinach under running tap water.',
        'The school canteen sits beside the basketball court.',
      ],
      correctIndex: 1,
      explanation: 'Kalimat tesis menyatakan posisi atau pendapat utama penulis mengenai pentingnya isu kesehatan (nutritious school lunches for student focus).',
    },
    {
      id: 'eng-q27',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'Read the recommendation: "We had better turn off bright phone screens before sleeping." What is the closest meaning of "had better"?',
      options: [
        'Did in the past',
        'Refuse to accept',
        'Should strongly',
        'Never intend to',
      ],
      correctIndex: 2,
      explanation: 'Ekspresi "had better + V1" bermakna saran kuat ("sebaiknya sekali") untuk menghindari dampak buruk jika tidak dilakukan.',
    },
    {
      id: 'eng-q28',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'Look at the table of common teen health complaints and select the most accurate recommendation.',
      questionTable: {
        title: 'Teen Health Symptoms & Causes',
        headers: ['Symptom', 'Likely Daily Habit'],
        rows: [
          ['Morning fatigue', 'Scrolling social media until 01:30 AM'],
          ['Afternoon headache', 'Skipping breakfast and drinking minimal water'],
          ['Neck stiffness', 'Hunching over a laptop for four hours nonstop'],
        ],
      },
      options: [
        'Drinking soda at midnight cures morning fatigue',
        'Skipping lunch solves afternoon dehydration headaches',
        'Using laptops without breaks reduces neck stiffness',
        'Stretching hourly and hydrating prevents neck pain and headaches',
      ],
      correctIndex: 3,
      explanation: 'Peregangan berkala mengatasi kaku leher akibat duduk lama, sedangkan sarapan dan hidrasi cukup mencegah sakit kepala di siang hari.',
    },
    {
      id: 'eng-q29',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'Which sentence is written in passive voice commonly used in health articles to emphasize the action rather than the doer?',
      options: [
        'Fresh vegetables should be washed cleanly before cooking.',
        'Students wash fresh vegetables cleanly before cooking.',
        'We must wash fresh vegetables cleanly before cooking.',
        'Chefs always wash fresh vegetables cleanly before cooking.',
      ],
      correctIndex: 0,
      explanation: 'Pola kalimat pasif dengan modal adalah "Subject + modal (should) + be + Past Participle (washed)", sehingga fokus terletak pada objek sayuran.',
    },
    {
      id: 'eng-q30',
      chapterId: 'binggris-bab-3',
      chapterTitle: 'Healthy Life for a Healthy Future (Hortatory Exposition)',
      prompt: 'Why does good mental well-being matter just as much as physical fitness for Grade 11 students?',
      options: [
        'Because physical exercise automatically stops all exams',
        'Because emotional balance supports focus, resilience, and health',
        'Because mental health removes the need for nutritious meals',
        'Because teenagers never experience academic pressure',
      ],
      correctIndex: 1,
      explanation: 'Kesehatan mental yang terjaga membantu siswa menjaga konsentrasi belajar, mengelola stres akademik, dan mendukung kebugaran tubuh secara utuh.',
    },
  ],
};
