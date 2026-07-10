import { QuestionTypeInfo } from './types';

/**
 * All scored question types in PTE Academic as delivered from 7 August 2025
 * (the original 20 plus Respond to a Situation and Summarize Group Discussion).
 * Priorities are tuned for the Home Affairs Superior thresholds:
 * Listening 69, Reading 70, Writing 85, Speaking 88.
 */
export const QUESTION_TYPES: QuestionTypeInfo[] = [
  {
    id: 'ra',
    name: 'Read Aloud',
    part: 'Speaking & Writing',
    skills: ['Speaking', 'Reading'],
    approxItems: '6-7 items',
    timing: '30-40 s preparation, then read a 60-word text',
    priority: 'high',
    why: 'Large speaking contributor and a meaningful reading contributor. With Speaking 88 as the target, every Read Aloud must be near flawless on fluency and pronunciation.',
    task: 'A short academic text appears on screen. After the preparation countdown the microphone opens and you read the text aloud.',
    strategies: [
      'Use the preparation time to chunk the text at punctuation and identify difficult words; whisper-practise the hardest phrase once.',
      'Speak at a natural 130-150 words per minute. Rushing causes slurring; crawling destroys the fluency score.',
      'Never stop, never restart, never self-correct. A misread word costs one content point; a restart damages fluency across the whole response.',
      'Stress content words (nouns, verbs, adjectives) and let function words reduce naturally. Flat robotic delivery caps the pronunciation score.',
      'Drop your pitch at full stops and rise slightly on commas; this signals phrasing to the scorer.',
      'Finish cleanly and stay silent; do not sigh or click the mouse near the mic while it is still open (3 seconds of silence closes it).'
    ],
    trap: 'Correcting a small stumble. One wrong word is a tiny content loss; going back to fix it is a large fluency loss.'
  },
  {
    id: 'rs',
    name: 'Repeat Sentence',
    part: 'Speaking & Writing',
    skills: ['Speaking', 'Listening'],
    approxItems: '10-12 items',
    timing: 'Hear a 3-9 second sentence, repeat immediately (15 s window)',
    priority: 'critical',
    why: 'The single biggest lever for Speaking and one of the top two for Listening. Consistency here moves both scores at once.',
    task: 'You hear one sentence once. Repeat it exactly, immediately after the beep-free prompt ends.',
    strategies: [
      'Listen for meaning, not for a string of words. Hold the idea, and the words largely rebuild themselves.',
      'Group the sentence into 2-3 chunks in your head (subject phrase, verb phrase, tail) rather than trying to store every word separately.',
      'If you only caught part of it, say that part fluently and confidently. Content scales (3, 2, 1 points for all, at least half, less than half) but fluency and pronunciation are scored on whatever you produce.',
      'Never leave a blank. Even 40 percent of the sentence delivered smoothly earns fluency and pronunciation credit.',
      'Do not whisper along while the audio plays; the mic may catch it and you also listen worse.',
      'Daily volume matters more than perfection: 15-20 sentences every day trains the phonological loop.'
    ],
    trap: 'Pausing 3-4 seconds to "remember" before speaking. Start within a second; hesitation is scored as disfluency.'
  },
  {
    id: 'di',
    name: 'Describe Image',
    part: 'Speaking & Writing',
    skills: ['Speaking'],
    approxItems: '3-4 items',
    timing: '25 s preparation, 40 s to speak',
    priority: 'critical',
    why: 'Pure speaking marks. At a Speaking 88 target you need fluent, well-structured, insight-bearing descriptions, not just template noise.',
    task: 'A chart, graph, map, table or process diagram appears. Describe the key information in 40 seconds.',
    strategies: [
      'Structure every response: one sentence of introduction, two or three key features with real numbers, one comparison or trend, one concluding implication.',
      'Select, do not enumerate. The highest and lowest values plus one contrast beat a list of every data point.',
      'Speak to 35-38 seconds. Stopping at 20 seconds sacrifices content; being cut off mid-word at 40 is harmless if the response was developed.',
      'Since the August 2025 scoring update, robotic one-size-fits-all templates are risky: scorers check that the response genuinely engages with the image. Use a flexible framework and insert real data.',
      'Practise the four families separately: trends over time (line), comparisons (bar), proportions (pie), and flows or stages (process/map).',
      'Numbers slow people down. Rehearse saying large numbers and percentages out loud until they roll out naturally.'
    ],
    framework: [
      'Opening: "This bar chart compares ... across ..." / "This line graph shows how ... changed between ... and ..."',
      'Key feature: "The most striking feature is that ... peaked at ..."',
      'Contrast: "In contrast, ... recorded the lowest figure, at just ..."',
      'Trend: "Overall, there was a steady upward trend in ..."',
      'Close: "Overall, it is clear that ..."'
    ],
    trap: 'Reciting a memorised script that ignores the image. Post-2025 scoring specifically discounts formulaic responses with no real content.'
  },
  {
    id: 'rl',
    name: 'Re-tell Lecture',
    part: 'Speaking & Writing',
    skills: ['Speaking', 'Listening'],
    approxItems: '1-2 items',
    timing: 'Lecture up to 90 s, 10 s preparation, 40 s to speak',
    priority: 'critical',
    why: 'Counts toward both Speaking and Listening. One strong retell protects two scores.',
    task: 'Listen to an academic lecture (audio or video), take notes, then re-tell the key points in your own words.',
    strategies: [
      'Draw a two-column note grid before the audio starts: keywords left, numbers/examples right.',
      'Capture 5-6 content anchors: topic, main claim, two supporting points, one example, conclusion.',
      'Speak in connected sentences using discourse markers: "The speaker begins by ...", "She then argues ...", "A key example is ...", "In conclusion ...".',
      'Do not try to quote sentences verbatim from memory; paraphrase around your keywords. Fluency beats accuracy of quotation.',
      'Keep talking for the full 40 seconds; if you run out of points, restate the main idea with "Overall, the lecture emphasises that ...".',
      'Practise with the same note grid every time so it becomes automatic under pressure.'
    ],
    framework: [
      '"The lecture mainly discusses ..."',
      '"The speaker first points out that ..."',
      '"He/She goes on to explain ..."',
      '"For example, ..."',
      '"In conclusion, the speaker suggests that ..."'
    ],
    trap: 'Writing full sentences in notes. You will read haltingly instead of speaking naturally, and halting delivery is exactly what the fluency model punishes.'
  },
  {
    id: 'asq',
    name: 'Answer Short Question',
    part: 'Speaking & Writing',
    skills: ['Speaking', 'Listening'],
    approxItems: '3-4 items',
    timing: 'Hear a question, answer in one or a few words (10 s)',
    priority: 'low',
    why: 'Tiny score weight. Do not over-invest; the flashcard deck in this app covers the common bank.',
    task: 'A short general-knowledge question is asked. Answer with a word or short phrase.',
    strategies: [
      'Answer with the single word or phrase; no full sentences needed.',
      'If unsure, say your best guess immediately; silence earns nothing.',
      'Run through the Answer Short Question flashcard deck a few times in weeks 5 and 6; the same concepts recur.'
    ],
    trap: 'Spending study hours here. The weight does not justify it.'
  },
  {
    id: 'rts',
    name: 'Respond to a Situation (new, Aug 2025)',
    part: 'Speaking & Writing',
    skills: ['Speaking'],
    approxItems: '2-3 items',
    timing: 'Situation shown and read aloud (up to 60 words), about 20 s to prepare, 40 s to answer',
    priority: 'critical',
    why: 'New task assessing appropriacy as well as fluency. At Speaking 88 you must nail register (formal vs informal) and produce a complete, natural response.',
    task: 'You read and hear a description of an everyday or professional situation, then give an extended spoken response appropriate to that situation (apologise, request, persuade, explain, decline).',
    strategies: [
      'Identify three things in the prompt: who you are speaking to, what the goal is, and the expected register.',
      'Structure the 40 seconds: greet or acknowledge, state the purpose, give one or two reasons or details, propose an action, close politely.',
      'Match tone to listener: a professor or manager gets "Would it be possible to ...", a friend gets "Hey, any chance you could ...".',
      'Include a concrete detail or reason; generic answers score lower on the appropriacy rubric.',
      'Keep speaking the full window; a two-sentence answer is underdeveloped.',
      'Rehearse the eight scenarios in this app out loud, once formal, once informal, to build register flexibility.'
    ],
    framework: [
      'Acknowledge: "Thanks so much for letting me know ..." / "I completely understand that ..."',
      'Purpose: "I am calling to ask whether ..." / "The reason I wanted to speak with you is ..."',
      'Reason: "Unfortunately, ... which means ..."',
      'Action: "Would it be possible to ...?" / "How about we ...?"',
      'Close: "I would really appreciate it." / "Thanks, that would be a huge help."'
    ],
    trap: 'Using essay-style academic language in a casual scenario. Appropriacy is explicitly scored; register mismatch is a real deduction.'
  },
  {
    id: 'sgd',
    name: 'Summarize Group Discussion (new, Aug 2025)',
    part: 'Speaking & Writing',
    skills: ['Speaking', 'Listening'],
    approxItems: '2-3 items',
    timing: 'Discussion up to 3 minutes between three speakers, brief prep, 2 minutes to speak',
    priority: 'critical',
    why: 'Long speaking sample feeding both Speaking and Listening. Two minutes of sustained fluent speech is exactly what an 88 requires; unprepared candidates dry up at 40 seconds.',
    task: 'Listen to three people discussing an issue (they may agree, disagree or build on each other), then summarise the discussion in your own words in up to 2 minutes.',
    strategies: [
      'Make a three-row note grid, one row per speaker; log each speaker’s stance and one supporting reason.',
      'Listen for the relationship between speakers: who agrees with whom, where the disagreement sits, and whether they reach a conclusion.',
      'Structure the summary: topic, speaker A’s view and reason, speaker B’s view, speaker C’s contribution, points of agreement or tension, overall outcome.',
      'Use reported speech naturally: "One speaker argues that ...", "Another participant counters that ...", "The third speaker suggests a middle ground ...".',
      'Pace yourself: roughly 20 seconds for the topic, 30 seconds per speaker, 20 for the wrap-up fills the window without rushing.',
      'Do not editorialise heavily; your job is an accurate, organised summary, not your own opinion.'
    ],
    framework: [
      '"The discussion focuses on whether ..."',
      '"The first speaker believes ... primarily because ..."',
      '"The second speaker disagrees, pointing out that ..."',
      '"The third speaker adds/suggests ..."',
      '"In the end, they agree that ... / the main disagreement remains ..."'
    ],
    trap: 'Summarising only the last speaker because that is all you remember. The rubric rewards coverage of all three voices; the note grid is non-negotiable.'
  },
  {
    id: 'swt',
    name: 'Summarize Written Text',
    part: 'Speaking & Writing',
    skills: ['Writing', 'Reading'],
    approxItems: '1-2 items',
    timing: '10 minutes per item',
    priority: 'high',
    why: 'Direct writing marks with a hard grammar constraint. At Writing 85 a comma splice or fragment here is expensive.',
    task: 'Read a passage of up to 300 words and summarise it in ONE single sentence of 5-75 words.',
    strategies: [
      'Find the central claim, usually in the first and last sentences of the passage, and make it your main clause.',
      'Attach one or two supporting points with connectors: "which", "while", "because", "although", "leading to".',
      'Target 25-40 words. Short enough to control grammar, long enough to cover key points.',
      'It must be one sentence: one capital letter, one full stop. Semicolons are legal but risky; a relative-clause structure is safer.',
      'Reserve the last 2 minutes to verify: single sentence, within word limit, no comma splice, spelling clean.',
      'Copy key terminology from the passage (technical terms are fine to reuse) but do not lift whole clauses.'
    ],
    framework: [
      'Skeleton: "[Main claim], which [support 1], while [support 2/contrast], suggesting that [implication]."'
    ],
    trap: 'Two sentences joined by a comma. That is a comma splice and the form score for the item can go to zero.'
  },
  {
    id: 'we',
    name: 'Write Essay',
    part: 'Speaking & Writing',
    skills: ['Writing'],
    approxItems: '1-2 items',
    timing: '20 minutes, 200-300 words',
    priority: 'critical',
    why: 'The anchor of the Writing score. Writing 85 demands a clean, well-argued, error-free essay with academic range.',
    task: 'Write an argumentative essay of 200-300 words on the given prompt.',
    strategies: [
      'Budget: 3 minutes planning, 14 writing, 3 proofreading. Never skip the proofread at an 85 target.',
      'Four paragraphs: introduction with a clear thesis, two body paragraphs each with one idea plus example, conclusion restating the position.',
      'Aim for 240-280 words; it gives development room without ballooning error risk.',
      'Show grammar range deliberately: one conditional, one relative clause, one concession ("While critics argue ..., the evidence suggests ...").',
      'Vary vocabulary: "significant, considerable, substantial" instead of repeating "big"; but never use a word you cannot spell confidently.',
      'Either Australian or American spelling is accepted; pick one system and stay consistent within the essay.',
      'Since Aug 2025 some written responses are also human-reviewed; formulaic filler ("In this contemporary epoch ...") reads poorly. Write plainly and precisely.'
    ],
    framework: [
      'Intro: paraphrase the topic + "This essay argues that ..."',
      'Body 1: "The primary reason is ... For instance, ..."',
      'Body 2: "Admittedly, ... However, ..." (concession + rebuttal)',
      'Conclusion: "In conclusion, ... Therefore, ..."'
    ],
    trap: 'Writing 300+ words. Over the limit is penalised, and more words means more error surface. Discipline beats volume.'
  },
  {
    id: 'rwfib',
    name: 'Reading & Writing: Fill in the Blanks',
    part: 'Reading',
    skills: ['Reading', 'Writing'],
    approxItems: '5-6 items',
    timing: 'About 2 minutes each (self-managed within the Reading section)',
    priority: 'critical',
    why: 'The biggest single contributor to Reading AND a heavyweight contributor to Writing. For the W85/R70 combination this is the most valuable reading task by far.',
    task: 'A text with up to 5 blanks; each blank has a dropdown of 4-5 options.',
    strategies: [
      'Read the whole sentence before touching the dropdown; the governing clue is often after the blank.',
      'Decide the needed word class first (noun, verb, adjective, adverb), which usually eliminates half the options.',
      'Then apply collocation: which option naturally partners the surrounding words ("conduct research", "pose a threat", "meet criteria").',
      'Watch grammar agreements: singular/plural, verb tense, preposition patterns ("depend on", "result in", "contribute to").',
      'The collocation flashcard deck in this app is built for this task; 10 cards a day compounds fast.',
      'Budget about 2 minutes per item; bank time on easy blanks for the hard ones.'
    ],
    trap: 'Choosing a word that "sounds academic" over the one that collocates. The test is of partnerships between words, not of fancy vocabulary.'
  },
  {
    id: 'mcqmar',
    name: 'Multiple Choice, Multiple Answers (Reading)',
    part: 'Reading',
    skills: ['Reading'],
    approxItems: '1-2 items',
    timing: '1.5-2 minutes each',
    priority: 'low',
    why: 'Low weight and negatively marked within the item. Do not burn Reading-section time here.',
    task: 'Read a text and select all correct options; wrong selections subtract within the item (minimum zero).',
    strategies: [
      'Select only options you can point to in the text. Two certain picks beat three guesses because of negative marking.',
      'Eliminate options containing absolutes ("always", "never") unless the text states them.',
      'Timebox to 90 seconds; this item cannot be allowed to starve the fill-in-the-blanks items.'
    ],
    trap: 'Selecting three or four options on instinct. Each wrong pick cancels a right one.'
  },
  {
    id: 'ro',
    name: 'Re-order Paragraphs',
    part: 'Reading',
    skills: ['Reading'],
    approxItems: '2-3 items',
    timing: 'About 2.5 minutes each',
    priority: 'high',
    why: 'Meaningful reading weight; adjacent-pair scoring rewards partial correctness, so technique converts directly to points toward R70.',
    task: 'Drag 4-5 jumbled sentences into their original order. Points come from each correctly adjacent pair.',
    strategies: [
      'Find the topic sentence first: it stands alone, introduces the subject with a full noun phrase, and has no referring words (no "this", "however", "they").',
      'Chain the rest by references: pronouns (it, they, this approach), definite articles (a study ... the study), and time or logic markers (initially ... subsequently ... as a result).',
      'Test each junction by reading the two sentences aloud in your head; a natural flow is the confirmation.',
      'If two orderings feel possible, lock the pairs you are sure of; adjacent-pair scoring pays for partial chains.',
      'Practise until the reference-chain habit is automatic; this is the most learnable reading task.'
    ],
    trap: 'Starting with a sentence that begins with "However" or "This". A sentence that leans on prior context is never the opener.'
  },
  {
    id: 'rfib',
    name: 'Reading: Fill in the Blanks (drag and drop)',
    part: 'Reading',
    skills: ['Reading'],
    approxItems: '4-5 items',
    timing: 'About 2 minutes each',
    priority: 'high',
    why: 'Second-largest pure reading contributor toward R70.',
    task: 'Drag words from a bank into blanks in a text; the bank contains extra distractor words.',
    strategies: [
      'Read the full text first for the general topic; context kills distractors.',
      'Fill the blanks you are certain of first; every placed word shrinks the puzzle.',
      'Use word class plus collocation exactly as in the dropdown version.',
      'Distractors are usually the right word class but the wrong meaning or partnership; test the sentence with the word in place.',
      'Reread the completed text once; a wrong-sounding sentence flags a swap.'
    ],
    trap: 'Filling left to right regardless of confidence, which propagates one early mistake through several blanks.'
  },
  {
    id: 'mcqsar',
    name: 'Multiple Choice, Single Answer (Reading)',
    part: 'Reading',
    skills: ['Reading'],
    approxItems: '1-2 items',
    timing: '1-1.5 minutes each',
    priority: 'low',
    why: 'Small weight; solve efficiently and move on.',
    task: 'Read a text and choose the single correct option.',
    strategies: [
      'Read the question stem before the passage so you read with purpose.',
      'Distinguish main-idea questions (answer spans the whole text) from detail questions (answer is one line).',
      'Eliminate two obviously wrong options, then decide between the final two by matching exact text evidence.'
    ],
    trap: 'Option wording that copies the passage but distorts one qualifier. Same words is not same meaning.'
  },
  {
    id: 'sst',
    name: 'Summarize Spoken Text',
    part: 'Listening',
    skills: ['Listening', 'Writing'],
    approxItems: '1-2 items',
    timing: '60-90 s audio, then 10 minutes to write 50-70 words',
    priority: 'high',
    why: 'Feeds Writing as well as Listening; at W85 the grammar and spelling of this little paragraph matter.',
    task: 'Listen to a short lecture, then write a 50-70 word summary.',
    strategies: [
      'Note the topic, 3-4 key points and any stand-out example or number while listening.',
      'Write 55-65 words: a topic sentence plus the key points connected with "furthermore", "however", "finally".',
      'Use full, correct sentences; this is scored for grammar, vocabulary and spelling, not just content.',
      'Leave 2 minutes to proofread spelling and agreement; easy marks are lost here.',
      'Stay inside 50-70 words; outside the range costs the form score.'
    ],
    trap: 'Spending 8 minutes polishing sentence one and running out of time. Draft fast, then refine.'
  },
  {
    id: 'mcqmal',
    name: 'Multiple Choice, Multiple Answers (Listening)',
    part: 'Listening',
    skills: ['Listening'],
    approxItems: '1-2 items',
    timing: '40-90 s audio each',
    priority: 'low',
    why: 'Low weight, negative marking. Protect time for Write from Dictation at the section end.',
    task: 'Listen and select all correct options; wrong picks subtract within the item.',
    strategies: [
      'Skim the options before the audio starts and listen for their keywords or paraphrases.',
      'Select only what you clearly heard; certainty over coverage.',
      'Move on immediately after answering; the Listening section clock is shared and Write from Dictation lives at the end of it.'
    ],
    trap: 'Losing 90 seconds re-debating an option. The task is not worth the time it invites.'
  },
  {
    id: 'lfib',
    name: 'Listening: Fill in the Blanks',
    part: 'Listening',
    skills: ['Listening', 'Writing'],
    approxItems: '2-3 items',
    timing: '30-60 s audio each',
    priority: 'high',
    why: 'Every correctly spelled word scores toward Listening AND Writing. Cheap, reliable points for both targets.',
    task: 'A transcript with 5-7 gaps; type each missing word as you hear it.',
    strategies: [
      'Put the cursor in the first blank before the audio starts.',
      'Type or jot every gap word immediately; do not trust memory for later.',
      'Use the seconds after the audio to fix spelling and check grammatical fit (plural? tense?).',
      'If you missed one, infer it from grammar and context; an educated guess beats a blank.',
      'Spelling counts. The spelling flashcard deck exists for exactly this and Write from Dictation.'
    ],
    trap: 'Watching the transcript instead of typing during the audio, then trying to recall five words afterwards.'
  },
  {
    id: 'hcs',
    name: 'Highlight Correct Summary',
    part: 'Listening',
    skills: ['Listening', 'Reading'],
    approxItems: '1-2 items',
    timing: '30-90 s audio each',
    priority: 'medium',
    why: 'Moderate weight across Listening and Reading; technique is quick to learn.',
    task: 'Listen to a recording, then choose which of several paragraphs best summarises it.',
    strategies: [
      'Take skeleton notes (topic, stance, key detail) while listening; do not read the options during audio.',
      'Eliminate summaries that are too narrow (one detail only) or contain anything contradicting the audio.',
      'The correct option covers the main idea plus key points without adding new claims.'
    ],
    trap: 'Reading options while the audio plays; you lose both threads.'
  },
  {
    id: 'mcqsal',
    name: 'Multiple Choice, Single Answer (Listening)',
    part: 'Listening',
    skills: ['Listening'],
    approxItems: '1-2 items',
    timing: '30-60 s audio each',
    priority: 'low',
    why: 'Small weight; answer and move.',
    task: 'Listen and choose one correct option.',
    strategies: [
      'Preview the stem and options before audio; listen for paraphrases, not exact words.',
      'Answer immediately when confident and bank the time.'
    ],
    trap: 'Options that repeat words from the audio verbatim but twist the meaning.'
  },
  {
    id: 'smw',
    name: 'Select Missing Word',
    part: 'Listening',
    skills: ['Listening'],
    approxItems: '1-2 items',
    timing: '20-70 s audio each',
    priority: 'low',
    why: 'Tiny weight; treat as a rhythm exercise.',
    task: 'The last word or phrase of a recording is replaced by a beep; choose what should come next.',
    strategies: [
      'Track the argument direction (positive or negative conclusion?) rather than individual words.',
      'Predict the ending just before the beep, then match your prediction to the options.'
    ],
    trap: 'Zoning out because the task seems easy; the beep arrives fast.'
  },
  {
    id: 'hiw',
    name: 'Highlight Incorrect Words',
    part: 'Listening',
    skills: ['Listening', 'Reading'],
    approxItems: '2-3 items',
    timing: '15-50 s audio each',
    priority: 'high',
    why: 'Near-free marks with the right technique, contributing to both Listening and Reading. Negative marking punishes guessers only.',
    task: 'A transcript is shown while audio plays; click every word where the transcript differs from what is said.',
    strategies: [
      'Follow the transcript with the cursor as the audio plays; your hand tracks, your ears verify.',
      'Click the moment you hear a mismatch; do not wait or you lose your place.',
      'The differences are usually similar-sounding or same-class words (economic/economical, rising/raising).',
      'Never click on suspicion after the audio ends; wrong clicks subtract inside the item.',
      'Practise at 1.15x speed in this app; test-day audio then feels slow.'
    ],
    trap: 'Falling one line behind after a missed word. Skip forward and re-anchor immediately; do not chase the lost word.'
  },
  {
    id: 'wfd',
    name: 'Write from Dictation',
    part: 'Listening',
    skills: ['Listening', 'Writing'],
    approxItems: '3-4 items',
    timing: 'One sentence each, 3-5 seconds of audio',
    priority: 'critical',
    why: 'The most efficient scoring task in the entire test: every correct word scores toward Listening AND Writing. For L69 plus W85 this must be near perfect.',
    task: 'Hear a sentence once; type it exactly, with correct spelling.',
    strategies: [
      'Hold the sentence as meaning plus rhythm, not as a letter string; then type it back out.',
      'Type fast in the response box; the app trainer here scores you word by word exactly as the test does.',
      'Never leave a gap: if a word escaped you, insert the most grammatical candidate ("the", "of", plural fixes).',
      'Check the small words: articles, plural endings, third-person s. These are the classic dropped marks.',
      'Both Australian and American spellings are accepted, but a misspelling in either system scores zero for that word.',
      'Drill 10 sentences daily in the trainer; the real test draws from a finite style of academic sentence.'
    ],
    trap: 'Submitting without a 5-second reread. One missing "the" or a plural slip costs marks in two skills at once.'
  }
];
