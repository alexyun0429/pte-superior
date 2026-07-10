import { HiwItem, SstItem } from './types';

/* ---------------- Write from Dictation ----------------
 * High-frequency style: academic campus sentences of 8-13 words.
 * The trainer speaks each sentence via TTS and scores word by word. */

export const WFD_SENTENCES: string[] = [
  'The lecture theatre is located on the ground floor of the library.',
  'Students must return all borrowed books before the end of semester.',
  'The results of the experiment will be discussed in the tutorial.',
  'Assignments submitted after the deadline will incur a late penalty.',
  'The university provides free academic support to all enrolled students.',
  'Our professor has published several articles on economic development.',
  'The seminar on research methods has been rescheduled for next week.',
  'A copy of the reading list is available on the course website.',
  'Scientific progress depends on the careful analysis of evidence.',
  'The examination timetable will be released at the end of the month.',
  'Participation in weekly discussions contributes to your final grade.',
  'The new laboratory is equipped with the latest scientific instruments.',
  'Applications for student housing should be submitted as early as possible.',
  'Climate change remains one of the greatest challenges of our time.',
  'The library extends its opening hours during the examination period.',
  'All students are encouraged to attend the careers fair on Thursday.',
  'The relationship between diet and health has been studied extensively.',
  'Lecture notes will be uploaded to the portal every Friday afternoon.',
  'International students make a significant contribution to campus life.',
  'The committee has approved additional funding for undergraduate research.',
  'You will need your student card to access the computer laboratories.',
  'Technological innovation has transformed the way businesses operate.',
  'The introductory chapter provides an overview of the main theories.',
  'Attendance at the orientation session is strongly recommended for new students.',
  'The survey results revealed a significant shift in consumer behaviour.',
  'Tutors are available for consultation during scheduled office hours.',
  'Economic policy affects nearly every aspect of daily life.',
  'The deadline for scholarship applications has been extended by two weeks.',
  'Effective communication is an essential skill in every profession.',
  'The museum houses an impressive collection of ancient artefacts.',
  'Researchers must obtain ethical approval before collecting any data.',
  'The final grade is based on coursework and a written examination.',
  'Urban planning requires careful consideration of environmental factors.',
  'Please ensure your mobile phone is switched off during the lecture.',
  'The theory has been widely accepted by the scientific community.',
  'Group projects develop both leadership and collaboration skills.',
  'The bookstore offers a generous discount to first-year students.',
  'Renewable energy sources are becoming increasingly cost effective.',
  'Feedback from students helps improve the quality of teaching.',
  'The conference will be held in the main auditorium next month.',
  'Access to clean water is fundamental to public health.',
  'Students should familiarise themselves with the academic integrity policy.',
  'The experiment must be repeated several times to confirm the results.',
  'Higher education institutions face growing competition for funding.',
  'The professor emphasised the importance of citing sources correctly.',
  'Historical documents provide valuable insights into past societies.',
  'Enrolment in this course requires the completion of a prerequisite.',
  'The government has announced a major investment in public transport.',
  'Critical thinking is essential for success in academic writing.',
  'The workshop will focus on strategies for effective time management.'
];

/* ---------------- Summarize Spoken Text ---------------- */

export const SST_ITEMS: SstItem[] = [
  {
    id: 'sst1',
    topic: 'The gig economy',
    script:
      'Let us talk about the gig economy, because it has changed the shape of work faster than almost any regulation has been able to follow. Platforms now connect millions of workers directly with customers, offering flexibility that traditional employment never could. You choose your hours, you choose your jobs, at least in theory. But that flexibility comes at a price. Gig workers typically receive no sick leave, no holiday pay, and no employer contribution to their retirement savings. When demand drops, the risk lands entirely on the worker, not the platform. Governments are now experimenting with a third category of worker, somewhere between employee and contractor, that would extend basic protections without eliminating flexibility. Whether that compromise satisfies either side remains an open question, but the status quo is clearly unstable.',
    model:
      'The speaker explains that the gig economy has transformed work faster than regulation can follow, offering workers flexible hours through platforms. However, this flexibility costs workers sick leave, holiday pay and retirement contributions, and shifts demand risk entirely onto them. Governments are therefore trialling a third worker category between employee and contractor, though the speaker doubts whether this compromise will satisfy both sides. (62 words)'
  },
  {
    id: 'sst2',
    topic: 'Sleep and learning',
    script:
      'Students consistently underestimate the role of sleep in learning, so let me be direct about what the evidence shows. Memory consolidation, the process that converts fragile new information into stable long-term knowledge, happens primarily during deep sleep. In experiments, participants who slept after studying recalled significantly more than those who stayed awake, even when the awake group spent those hours reviewing. Worse, sleep deprivation before learning reduces the brain’s capacity to form new memories in the first place, by some measures by up to forty percent. The practical implication is uncomfortable for exam season: an extra hour of sleep is frequently worth more than an extra hour of revision, and the all-night study session may be the single most counterproductive habit in student life.',
    model:
      'The speaker argues that students underestimate sleep’s role in learning, since memory consolidation occurs mainly during deep sleep. Experiments show sleepers recall more than those who stay awake revising, while sleep deprivation before study can cut memory formation by up to forty percent. The speaker concludes that extra sleep often beats extra revision, making all-night study sessions deeply counterproductive. (59 words)'
  },
  {
    id: 'sst3',
    topic: 'Microplastics',
    script:
      'Microplastics have now been detected everywhere researchers have looked: in deep ocean sediment, in Arctic ice, in agricultural soil, in drinking water, and increasingly in human tissue. These particles, smaller than five millimetres, come from two sources. Primary microplastics are manufactured small, such as fibres shed by synthetic clothing during washing. Secondary microplastics form when larger items, bottles, bags, fishing gear, fragment under sunlight and wave action. What concerns toxicologists is not only the plastic itself, but its tendency to attract and concentrate other pollutants on its surface, effectively delivering them into the food chain. The honest scientific answer on human health effects is that we do not yet know, but the exposure is universal, involuntary and rising, which is precisely the kind of situation that justifies precaution.',
    model:
      'The speaker describes how microplastics now appear everywhere, from ocean sediment to human tissue. They originate either as manufactured particles, such as clothing fibres, or as fragments of larger plastic items broken down by sun and waves. Toxicologists worry because the particles concentrate other pollutants and carry them into the food chain, and although health effects remain unknown, universal rising exposure justifies precaution. (63 words)'
  }
];

/* ---------------- Highlight Incorrect Words ----------------
 * "spoken" is what the TTS reads; "displayed" contains several words
 * that differ. The learner clicks every difference. */

export const HIW_ITEMS: HiwItem[] = [
  {
    id: 'hiw1',
    spoken:
      'Climate scientists rely on satellite measurements to track changes in global temperature. These observations reveal that the last decade was the warmest ever recorded, with dramatic reductions in polar ice and rising sea levels around the world.',
    displayed:
      'Climate scientists rely on satellite instruments to track changes in global temperature. These observations reveal that the last decade was the hottest ever recorded, with dramatic reductions in polar ice and rising sea levels across the world.'
  },
  {
    id: 'hiw2',
    spoken:
      'The human brain contains roughly eighty-six billion neurons connected by trillions of synapses. During childhood, unused connections are gradually pruned away, a process that makes the remaining networks faster and more efficient at handling information.',
    displayed:
      'The human brain contains nearly eighty-six billion neurons connected by trillions of synapses. During adolescence, unused connections are gradually pruned away, a process that makes the remaining networks stronger and more efficient at handling information.'
  },
  {
    id: 'hiw3',
    spoken:
      'Economic historians argue that the industrial revolution began in Britain because of a unique combination of cheap coal, expensive labour, and stable financial institutions that encouraged long-term investment in machinery and infrastructure.',
    displayed:
      'Economic historians argue that the industrial revolution started in Britain because of a unique combination of cheap coal, expensive labour, and stable political institutions that encouraged long-term investment in machinery and transport.'
  },
  {
    id: 'hiw4',
    spoken:
      'Migration patterns among birds are shaped by seasonal changes in food availability. Many species travel thousands of kilometres each year, navigating by the sun, the stars, and the magnetic field of the earth with remarkable precision.',
    displayed:
      'Migration patterns among birds are influenced by seasonal changes in food availability. Many species travel hundreds of kilometres each year, navigating by the sun, the stars, and the magnetic field of the earth with impressive precision.'
  },
  {
    id: 'hiw5',
    spoken:
      'Public libraries have evolved far beyond their traditional role of lending books. Modern branches offer digital training, community meeting spaces, and access to online resources, making them essential infrastructure for social inclusion in many cities.',
    displayed:
      'Public libraries have evolved far beyond their original role of lending books. Modern branches offer digital training, community meeting rooms, and access to online resources, making them valuable infrastructure for social inclusion in many cities.'
  }
];
