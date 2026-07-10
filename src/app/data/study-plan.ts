import { PlanTask, PlanWeek } from './types';

/**
 * Six-week plan for a candidate moving from the 65-78 band to the
 * post-Aug-2025 Superior thresholds: L69 R70 W85 S88.
 * The asymmetry is deliberate: Speaking and Writing carry the plan.
 */
export const DAILY_CORE: PlanTask[] = [
  { id: 'dc-rs', label: '15 Repeat Sentences (Speaking tab), recorded and reviewed' },
  { id: 'dc-ra', label: '5 Read Alouds, recorded; listen back for restarts and flat delivery' },
  { id: 'dc-di', label: '2 Describe Images spoken to 35+ seconds' },
  { id: 'dc-wfd', label: '10 Write from Dictation sentences in the trainer, 90%+ words correct' },
  { id: 'dc-fib', label: '1 Reading & Writing Fill-in-the-Blanks set + 10 collocation flashcards' },
  { id: 'dc-shadow', label: '10 minutes shadowing native audio (podcast/news), copying rhythm and stress' },
  { id: 'dc-vocab', label: '10 academic vocabulary or spelling flashcards' }
];

export const WEEKS: PlanWeek[] = [
  {
    id: 'w1',
    title: 'Week 1: Baseline and frameworks',
    goal: 'Know the 2026 test cold, set your baseline, and install the response frameworks you will use for everything else.',
    tasks: [
      { id: 'w1-1', label: 'Read every card in the Question Guide, including the two new types (Respond to a Situation, Summarize Group Discussion)' },
      { id: 'w1-2', label: 'Record a baseline attempt at each speaking type in the Speaking tab; save your honest impressions' },
      { id: 'w1-3', label: 'Write one baseline essay (20 min, timed) and one Summarize Written Text (10 min)' },
      { id: 'w1-4', label: 'Memorise the Describe Image and Re-tell Lecture frameworks until you can say them half-asleep' },
      { id: 'w1-5', label: 'Learn the essay skeleton and the SWT one-sentence pattern' },
      { id: 'w1-6', label: 'Set your test date on the Dashboard and book the test if not booked' },
      { id: 'w1-7', label: 'Start the daily core routine (every day from today, no exceptions)' }
    ]
  },
  {
    id: 'w2',
    title: 'Week 2: Speaking offensive, part 1',
    goal: 'Fluency first. Kill restarts, fillers and self-corrections; make the frameworks automatic with real content inside them.',
    tasks: [
      { id: 'w2-1', label: 'Describe Image: 3 items daily across bar, line, pie and table; always speak past 35 seconds' },
      { id: 'w2-2', label: 'Re-tell Lecture: 1 daily with the two-column note grid' },
      { id: 'w2-3', label: 'Respond to a Situation: work through all scenarios once formal, once informal' },
      { id: 'w2-4', label: 'Listen to every recording you make; log each restart/filler in an error list' },
      { id: 'w2-5', label: 'Repeat Sentence: push daily volume to 20; note which sentence lengths break you' },
      { id: 'w2-6', label: 'Read Aloud: practise chunking; mark stress words before speaking' },
      { id: 'w2-7', label: 'End of week: re-record week-1 baseline items and compare' }
    ]
  },
  {
    id: 'w3',
    title: 'Week 3: Writing offensive',
    goal: 'Build the 85-grade essay: clean grammar range, consistent spelling, disciplined structure. SWT becomes routine.',
    tasks: [
      { id: 'w3-1', label: 'Write 4 timed essays this week (prompts in the Writing tab); proofread pass is mandatory' },
      { id: 'w3-2', label: 'After each essay, hunt errors by category: articles, agreement, tense, spelling; tally them' },
      { id: 'w3-3', label: 'Summarize Written Text: 1 daily; check the one-sentence form every time' },
      { id: 'w3-4', label: 'Drill the spelling deck daily; zero tolerance for the classic traps' },
      { id: 'w3-5', label: 'Summarize Spoken Text: 3 attempts this week; keep 55-65 words' },
      { id: 'w3-6', label: 'Reading & Writing FIB: 2 sets daily (it feeds Writing too)' },
      { id: 'w3-7', label: 'Learn 5 linking-phrase flashcards daily; use them in that day’s essay or SWT' }
    ]
  },
  {
    id: 'w4',
    title: 'Week 4: Reading and Listening precision',
    goal: 'Secure R70 and L69 with technique and time discipline, while the daily core keeps Speaking hot.',
    tasks: [
      { id: 'w4-1', label: 'Re-order Paragraphs: 2 daily using the topic-sentence and reference-chain method' },
      { id: 'w4-2', label: 'Drag-and-drop FIB: 2 daily; reread the completed text every time' },
      { id: 'w4-3', label: 'Highlight Incorrect Words: daily at 1.15x speed' },
      { id: 'w4-4', label: 'Write from Dictation: raise to 15 sentences daily; track your word accuracy' },
      { id: 'w4-5', label: 'Do one full timed Reading section block (30 min, all types, self-assembled)' },
      { id: 'w4-6', label: 'Summarize Group Discussion: 2 full attempts with the three-row note grid' },
      { id: 'w4-7', label: 'MCQ types: one pass over strategies only; do not over-invest' }
    ]
  },
  {
    id: 'w5',
    title: 'Week 5: Full mocks and surgery',
    goal: 'Simulate, measure, fix. Two full mocks under strict conditions and targeted repair of whatever they expose.',
    tasks: [
      { id: 'w5-1', label: 'Buy and sit an official Pearson Scored Practice Test (the only mock scored by the real engine)' },
      { id: 'w5-2', label: 'Sit a second full mock later in the week (timed, one sitting, headset on)' },
      { id: 'w5-3', label: 'Compare mock scores against L69 R70 W85 S88; identify the two weakest question types' },
      { id: 'w5-4', label: 'Drill those two types daily in this app' },
      { id: 'w5-5', label: 'Keep the daily core running (reduced: 10 RS, 5 WFD on mock days)' },
      { id: 'w5-6', label: 'Practise the 2-minute Summarize Group Discussion pacing until sustained speech feels normal' },
      { id: 'w5-7', label: 'Review your full error log; retire what is fixed, escalate what is not' }
    ]
  },
  {
    id: 'w6',
    title: 'Week 6: Peak and taper',
    goal: 'Consolidate, sleep, arrive sharp. No new material after midweek.',
    tasks: [
      { id: 'w6-1', label: 'One final mock early in the week; then only light drills' },
      { id: 'w6-2', label: 'Daily core continues but at 60 percent volume' },
      { id: 'w6-3', label: 'Re-read the Question Guide priority cards (critical items only)' },
      { id: 'w6-4', label: 'Run the Answer Short Question deck twice' },
      { id: 'w6-5', label: 'Rehearse exam-day logistics: route, ID, arrival time, mic check ritual (see Exam Tips)' },
      { id: 'w6-6', label: 'Prepare the personal introduction (unscored but sets your rhythm): 3-4 natural sentences' },
      { id: 'w6-7', label: 'Two nights of full sleep before test day. Non-negotiable.' }
    ]
  }
];
