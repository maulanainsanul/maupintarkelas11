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
    'Rida Afrilyasanti & Anik Muslikah Indriastuti — Bahasa Inggris Tingkat Lanjut SMA Kelas XI (Kemendikbudristek)',
  description:
    'Mata pelajaran pilihan peminatan IPS/Humaniora berdasarkan buku resmi Bahasa Inggris Tingkat Lanjut Kelas XI: menganalisis Legend & Folklore Nusantara, Fantasy Stories (Narrative Complex Past & Reporting Verbs), serta Analytical & Hortatory Exposition dengan soal dan audio standar en-US.',
  chapters: [
    {
      id: 'binglanjut-bab-1',
      number: 1,
      title: 'Unit 1: Legend — Exploring Cultural Heritage & Narrative Structure',
      illustrationId: 'binglanjut-legend',
      summary:
        'Unit 1 explores Nusantara and world legends to understand how past narratives preserve moral values, cultural origins, and local wisdom through Orientation, Complication, Resolution, and Coda.',
      readingPassage: {
        title: 'Excerpt: "The Legend of the Holy Stone" (Kemendikbudristek Textbook Unit 1)',
        source: 'Bahasa Inggris Tingkat Lanjut Kelas XI — Rida Afrilyasanti & Anik M. Indriastuti',
        excerpt:
          'Long ago in Papua, a shepherd named Irimiami and his wife Isoray lived peacefully near a forest. One day, after hunting, they rested near a warm glowing stone. When they accidentally dropped a grasshopper and a slice of meat onto it, the food cooked quickly. Realizing its miraculous heat, they kept the sacred stone carefully—until greed among villagers tested their wisdom.',
      },
      numberedPoints: [
        {
          heading: 'Social Function of a Legend',
          detail:
            'A legend is a traditional narrative handed down through generations that tells about the origin of a place, natural object, or cultural hero, designed to entertain readers and transmit moral lessons.',
        },
        {
          heading: 'Generic Structure of Legend Text',
          detail:
            '1) Orientation: introduces characters, time, and setting ("Long ago in Papua..."). 2) Complication: presents the rising conflict or crisis. 3) Resolution: shows how the crisis is solved (happy or tragic ending). 4) Coda (optional): states the moral value.',
        },
        {
          heading: 'Simple Past Tense & Action Verbs',
          detail:
            'Legends rely heavily on Simple Past Tense (lived, found, dropped, realized) to recount completed events and action verbs (hunted, climbed, escaped) to drive the storyline forward.',
        },
        {
          heading: 'Saying Verbs, Thinking Verbs & Time Connectives',
          detail:
            'Authors use saying verbs (whispered, warned, declared), thinking verbs (believed, realized, regretted), and sequence markers (once upon a time, one day, suddenly, finally) to keep coherence.',
        },
        {
          heading: 'Explicit vs Implicit Information & Moral Inference',
          detail:
            'Reading comprehension in Kurikulum Merdeka Fase F tests not only stated facts (explicit details) but also unstated motives, character traits, and universal lessons (implicit meaning).',
        },
        {
          heading: 'Adverbial Time Clauses & Subordinating Conjunctions',
          detail:
            'Complex narrative sentences join events smoothly with subordinating time conjunctions such as "when", "while", "before", "after", "as soon as", and "until" to clarify cause and sequence.',
        },
      ],
      companionNotes: [
        'Bekal Siswa Sidoarjo & Jawa Timur: Selain "The Legend of the Holy Stone" di buku paket, guru SMA Sidoarjo kerap membandingkannya dengan legenda Jawa Timur seperti "The Legend of Surabaya (Sura and Baya)" dan asal-usul Delta Brantas.',
        'Perhatikan perubahan kata kerja tak beraturan (irregular verbs V2) yang sering diujikan: teach -> taught, seek -> sought, forbid -> forbade, sink -> sank.',
      ],
      visualTables: [
        {
          title: 'Linguistic Features of Legend Narratives (Unit 1)',
          headers: ['Feature', 'Grammar Function', 'Examples from Legends'],
          rows: [
            ['Simple Past (V2)', 'Completed historical/legendary actions', 'lived, discovered, realized, protected'],
            ['Time Connectives', 'Sequence of narrative stages', 'Long ago, One day, Suddenly, In the end'],
            ['Saying / Mental Verbs', 'Dialogue and inner thoughts', 'warned, promised, realized, feared'],
            ['Expanded Noun Phrase', 'Vivid description of people/objects', 'a warm glowing sacred stone'],
          ],
        },
      ],
      examples: [
        {
          title: 'Identifying Orientation vs Complication',
          caseText:
            '"Long ago, a kind shepherd and his wife lived peacefully near a quiet forest."',
          sasKey:
            'Because it introduces characters, time ("Long ago"), and setting before any problem occurs, it belongs to Orientation.',
        },
        {
          title: 'Inferring Moral Value from a Legend',
          caseText:
            'Villagers who argued selfishly over the sacred stone lost peace, whereas humble keepers shared its benefits.',
          sasKey:
            'Implicit moral inference: greed destroys community harmony, while wisdom and sharing bring lasting peace.',
        },
      ],
      goldenRuleTitle: 'Golden Rule Unit 1',
      goldenRuleText:
        'Legend Structure = Orientation -> Complication -> Resolution -> Coda. Core Grammar = Simple Past Tense (V2), Action/Saying Verbs, and Time Connectives.',
    },
    {
      id: 'binglanjut-bab-2',
      number: 2,
      title: 'Unit 2: Fantasy Stories — Imaginative Worlds, Imagery & Direct/Indirect Speech',
      illustrationId: 'binglanjut-fantasy',
      summary:
        'Unit 2 develops creative reading of fantasy narratives featuring magical realms, Past Continuous vs Simple Past contrast, sensory imagery, and Direct–Indirect (Reported) Speech transformations.',
      readingPassage: {
        title: 'Excerpt: "The Whispering Clock of Delta Mist"',
        source: 'Adapted Companion Reading Module — Bahasa Inggris Tingkat Lanjut Kelas XI',
        excerpt:
          'While Elena was crossing the old wooden bridge over the misty river, a silver pocket watch began chiming inside her satchel. "Do not open the gate before midnight," warned the tiny engraving on its lid. Suddenly, the river fog parted, revealing a floating library guarded by stone owls.',
      },
      numberedPoints: [
        {
          heading: 'Characteristics of Fantasy Fiction',
          detail:
            'Fantasy narratives construct non-realistic settings (enchanted forests, hidden portals, floating libraries), supernatural objects, heroic quests, and clear contrasts between courage and selfishness.',
        },
        {
          heading: 'Past Continuous vs Simple Past ("While" & "When")',
          detail:
            'Use Past Continuous (was/were + V-ing) for an ongoing background action and Simple Past (V2) for a shorter interrupting event: "While Elena was crossing the bridge, the watch began chiming."',
        },
        {
          heading: 'Direct vs Indirect (Reported) Speech',
          detail:
            'Direct speech quotes exact words inside quotation marks. Indirect speech shifts tense one step back (present -> past, will -> would) and changes imperatives into "told/warned + object + (not) to + V1".',
        },
        {
          heading: 'Sensory Imagery & Figurative Language',
          detail:
            'Fantasy relies on visual, auditory, and tactile imagery plus similes ("sparkled like stars") and metaphors to help readers visualize magical scenes.',
        },
        {
          heading: 'Analyzing Character Arc & Internal Conflict',
          detail:
            'Unlike simple fables, Grade XI Advanced English asks students to trace how a protagonist grows from fear or doubt toward bravery and wisdom across the plot.',
        },
        {
          heading: 'Adjective (Relative) Clauses in Fantasy Descriptions',
          detail:
            'Textbook Unit 2 highlights Adjective Clauses using relative pronouns "who" (people subject), "whom" (people object), "whose" (possession), "which/that" (things), and "where" (place) to pack rich detail into noun phrases.',
        },
      ],
      companionNotes: [
        'Fokus Ujian SAS SMA Sidoarjo: Transformasi kalimat perintah negatif pada Direct Speech ("Do not open the gate," he warned -> He warned her not to open the gate) adalah tipe soal yang hampir selalu muncul!',
        'Pastikan pembedaan "While + Past Continuous" (kegiatan berlangsung berdurasi) vs "When + Simple Past" (kejadian sesaat memotong).',
      ],
      visualTables: [
        {
          title: 'Direct to Indirect Speech Rules in Narrative Texts',
          headers: ['Sentence Type', 'Direct Speech Example', 'Indirect (Reported) Speech'],
          rows: [
            ['Statement', 'She said, "I see a golden key."', 'She said that she saw a golden key.'],
            ['Modal Future', 'He whispered, "We will return safely."', 'He whispered that they would return safely.'],
            ['Positive Command', 'The owl said, "Follow the lantern."', 'The owl told her to follow the lantern.'],
            ['Negative Warning', '"Do not touch the mirror," he warned.', 'He warned her not to touch the mirror.'],
          ],
        },
      ],
      examples: [
        {
          title: 'Combining Ongoing and Interrupting Past Events',
          caseText:
            '"While the apprentice ____ (study) the ancient map, a lantern ____ (fall) beside the door."',
          sasKey:
            'Ongoing background uses Past Continuous ("was studying"); sudden interruption uses Simple Past ("fell").',
        },
        {
          title: 'Converting Negative Warning to Reported Speech',
          caseText:
            'Direct: "Do not cross the bridge alone," the guardian told Maya.',
          sasKey:
            'Indirect: "The guardian told Maya not to cross the bridge alone." Notice "not to" comes before V1.',
        },
      ],
      goldenRuleTitle: 'Golden Rule Unit 2',
      goldenRuleText:
        'Background action = was/were + V-ing; Interrupting action = V2. Reported Imperative = reporting verb + object + (not) to + V1.',
    },
    {
      id: 'binglanjut-bab-3',
      number: 3,
      title: 'Unit 3: Analytical & Hortatory Exposition — Critical Arguments & Civic Voice',
      illustrationId: 'binglanjut-exposition',
      summary:
        'Unit 3 deepens argumentative literacy in Advanced English, contrasting Analytical Exposition (Thesis–Arguments–Reiteration) with Hortatory Exposition (Thesis–Arguments–Recommendation) using authentic ecological and social data.',
      readingPassage: {
        title: 'Excerpt: "Restoring Coastal Mangroves Around the Brantas Estuary"',
        source: 'Sidoarjo Environmental Literacy Companion Text — English Grade XI Advanced',
        excerpt:
          'Coastal mangrove forests play a vital role in protecting delta communities from tidal erosion and extreme waves. First, dense mangrove roots trap sediment and shelter young fish and shrimp that sustain local pond farmers. Second, mangroves absorb carbon far more effectively than terrestrial forests. Therefore, protecting coastal mangrove belts is crucial for long-term ecological resilience.',
      },
      numberedPoints: [
        {
          heading: 'Analytical Exposition vs Hortatory Exposition',
          detail:
            'Analytical Exposition argues that an issue is true or important, ending with a Reiteration (restating the thesis). Hortatory Exposition persuades readers to take action, ending with a Recommendation using should, ought to, or must.',
        },
        {
          heading: 'Constructing Evidence-Based Arguments',
          detail:
            'Strong body paragraphs follow the PEEL method: Point (topic sentence), Evidence (data/research), Explanation (causal reasoning), and Link back to the thesis.',
        },
        {
          heading: 'Passive Voice in Formal Exposition',
          detail:
            'Academic exposition uses Passive Voice (be + V3) to emphasize processes and facts objectively, such as "Wetlands are protected by coastal regulations" or "Waste must be sorted properly."',
        },
        {
          heading: 'Cohesive Devices: Concession & Cause-Effect',
          detail:
            'Compare concession markers (although + clause; despite / in spite of + noun phrase) with cause-effect markers (consequently, therefore, due to + noun phrase).',
        },
        {
          heading: 'Evaluating Tone, Bias & Claim Validity',
          detail:
            'Critical readers distinguish empirical statistics from emotional exaggeration, checking whether the writer’s conclusion logically matches the evidence presented.',
        },
        {
          heading: 'Nominalization & Modality Degree in Civic Arguments',
          detail:
            'Academic exposition converts verbs/adjectives into abstract nouns ("erode" -> "erosion", "conserve" -> "conservation") and selects precise modal strength ("must/ought to" for urgency vs "may/could" for possibility).',
        },
      ],
      companionNotes: [
        'Teks konteks pesisir timur Sidoarjo (mangrove Wonorejo–Kalanganyar–Jabone) sering diangkat dalam soal HOTS Bahasa Inggris Lanjut kelas 11 di Jawa Timur.',
        'Hafalkan perbedaan pola kata sambung pertentangan: "Although / Even though + Subject + Verb", sedangkan "Despite / In spite of + Noun Phrase / V-ing".',
      ],
      visualTables: [
        {
          title: 'Advanced Grammar Markers in Exposition Essays',
          headers: ['Connector / Structure', 'Syntactic Pattern', 'Academic Example'],
          rows: [
            ['Although / Even though', 'Followed by complete clause (S + V)', 'Although coastal waves are strong, mangrove roots absorb the impact.'],
            ['Despite / In spite of', 'Followed by Noun Phrase / Gerund', 'Despite strong coastal waves, mangrove roots absorb the impact.'],
            ['Passive Modal', 'Modal + be + V3 (Past Participle)', 'Coastal ecosystems must be preserved for future generations.'],
            ['Hortatory Closing', 'We should / ought to + V1', 'Local schools should organize annual mangrove planting programs.'],
          ],
        },
      ],
      examples: [
        {
          title: 'Spotting Reiteration vs Recommendation',
          caseText:
            'Paragraph A: "Therefore, urban green spaces are essential for public health." Paragraph B: "Thus, city planners ought to expand public parks immediately."',
          sasKey:
            'Paragraph A is Reiteration (Analytical: states importance); Paragraph B is Recommendation (Hortatory: uses "ought to" for action).',
        },
        {
          title: 'Choosing "Although" vs "Despite"',
          caseText:
            '"____ heavy rainfall in January, farmers maintained the irrigation channels."',
          sasKey:
            '"Heavy rainfall in January" has no finite verb (it is a Noun Phrase), so the correct connector is "Despite" or "In spite of".',
        },
      ],
      goldenRuleTitle: 'Golden Rule Unit 3',
      goldenRuleText:
        'Analytical ends with Reiteration (is crucial/important). Hortatory ends with Recommendation (should/ought to/must do). "Although" + S+V; "Despite" + Noun Phrase.',
    },
  ],
  quickReviewPoints: [
    'Legend Generic Structure: Orientation (setting/characters) -> Complication (conflict) -> Resolution (outcome) -> Coda (moral value).',
    'Legends primarily use Simple Past Tense (V2), Action Verbs, Saying Verbs, and Time Connectives (long ago, suddenly, finally).',
    'Past Continuous (was/were + V-ing) describes ongoing background actions interrupted by Simple Past (V2).',
    'Reported Commands & Warnings follow: reporting verb + object + (not) to + V1.',
    'Analytical Exposition closes with Reiteration (importance); Hortatory Exposition closes with Recommendation (action with should/ought to).',
    'Use "Although/Even though" before a full clause (S+V), and "Despite/In spite of" before a Noun Phrase or V-ing.',
  ],
  coreRules: [
    {
      title: 'Past Interruption Contrast',
      formula: 'While + S + was/were + V-ing, S + V2 (Simple Past)',
    },
    {
      title: 'Reported Warning Transformation',
      formula: '"Don\'t + V1" -> Subject + warned/told + Object + not to + V1',
    },
    {
      title: 'Exposition Ending Rule',
      formula: 'Analytical -> Reiteration (Restates Thesis) | Hortatory -> Recommendation (Should / Ought to)',
    },
    {
      title: 'Concession Connector Rule',
      formula: 'Although + Clause (S + V) | Despite / In spite of + Noun Phrase / Gerund',
    },
  ],
  sasTips: [
    'Always read the final paragraph of an exposition passage first to distinguish Analytical (Reiteration) from Hortatory (Recommendation).',
    'Check whether a blank is followed by a Subject+Verb or a Noun Phrase before selecting "because/although" versus "because of/despite".',
    'For inference questions in legends and fantasy, eliminate choices that contradict character motives stated in the Complication.',
    'In Direct-to-Indirect speech items, verify backshifting of tenses (present -> past) and correct placement of "not to".',
  ],
  officialSources: [
    {
      title: 'Buku Paket Resmi: Bahasa Inggris Tingkat Lanjut SMA Kelas XI',
      publisher: 'Pusat Perbukuan Kemendikdasmen RI (SIBI)',
      description: 'Buku siswa resmi karya Rida Afrilyasanti & Anik Muslikah Indriastuti mencakup Unit Legend, Fantasy, dan Exposition.',
      url: 'https://buku.kemendikdasmen.go.id',
    },
    {
      title: 'Pusat Perbukuan (Pusbuk) — Katalog Kurikulum Merdeka',
      publisher: 'Kemendikdasmen RI',
      description: 'Portal resmi bahan ajar dan standar literasi teks naratif serta eksposisi HOTS yang digunakan guru SMA Sidoarjo.',
      url: 'https://pusbuk.kemendikdasmen.go.id',
    },
    {
      title: 'Rumah Pendidikan Kemendikdasmen — Ruang Murid Fase F',
      publisher: 'Kemendikdasmen RI',
      description: 'Media pembelajaran resmi dan latihan bacaan authentic texts untuk jenjang SMA Jurusan IPS.',
      url: 'https://rumah.pendidikan.go.id',
    },
    {
      title: 'BBC Learning English — Grammar & Vocabulary Reference',
      publisher: 'BBC World Service',
      description: 'Referensi terpercaya latihan reading comprehension, narrative tenses, relative clauses, dan academic connectors.',
      url: 'https://www.bbc.co.uk/learningenglish',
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
