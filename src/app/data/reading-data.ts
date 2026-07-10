import { DragFibExercise, McqExercise, ReorderExercise, RwFibExercise } from './types';

/* ---------------- Reading & Writing: Fill in the Blanks (dropdown) ---------------- */

export const RW_FIB_EXERCISES: RwFibExercise[] = [
  {
    id: 'rwfib1',
    title: 'Renewable energy',
    textParts: [
      'Governments around the world are under mounting pressure to ',
      ' their reliance on fossil fuels. Solar and wind farms can now generate electricity at prices that ',
      ' favourably with coal, yet battery storage remains a significant ',
      ' to full adoption. Even so, most analysts ',
      ' that renewables will supply half of global electricity within two decades.'
    ],
    blanks: [
      { options: ['reduce', 'refuse', 'remove', 'resign'], answer: 0 },
      { options: ['compete', 'compare', 'combine', 'comply'], answer: 1 },
      { options: ['barrier', 'border', 'margin', 'ceiling'], answer: 0 },
      { options: ['pretend', 'prevent', 'predict', 'persuade'], answer: 2 }
    ]
  },
  {
    id: 'rwfib2',
    title: 'University rankings',
    textParts: [
      'University rankings exert a powerful ',
      ' on student choices, which is why institutions ',
      ' substantial resources to improving their position. Critics argue that rankings largely ',
      ' teaching quality, since it is difficult to measure, yet a degree from a highly ranked university can still ',
      ' doors in competitive job markets.'
    ],
    blanks: [
      { options: ['influence', 'expression', 'impression', 'insistence'], answer: 0 },
      { options: ['donate', 'devote', 'deliver', 'dispose'], answer: 1 },
      { options: ['reject', 'deject', 'neglect', 'eject'], answer: 2 },
      { options: ['shut', 'break', 'push', 'open'], answer: 3 }
    ]
  },
  {
    id: 'rwfib3',
    title: 'Vaccination programs',
    textParts: [
      'Vaccination programs are widely ',
      ' as one of the greatest achievements of modern medicine, having ',
      ' diseases that once killed millions every year. Their continued success depends on maintaining high rates of ',
      ' across the population, which is why misinformation poses such a persistent ',
      ' to public health efforts.'
    ],
    blanks: [
      { options: ['looked', 'regarded', 'watched', 'noticed'], answer: 1 },
      { options: ['eradicated', 'evacuated', 'evaporated', 'exaggerated'], answer: 0 },
      { options: ['blanket', 'coverage', 'umbrella', 'shelter'], answer: 1 },
      { options: ['threat', 'thread', 'treat', 'trend'], answer: 0 }
    ]
  },
  {
    id: 'rwfib4',
    title: 'Employee engagement',
    textParts: [
      'Employee engagement has a measurable ',
      ' on productivity and staff retention. Companies that ',
      ' regular, honest feedback consistently report lower turnover, because staff who feel their contributions are ',
      ' tend to remain longer. Middle managers play a ',
      ' role in shaping this culture day to day.'
    ],
    blanks: [
      { options: ['impact', 'imprint', 'import', 'impulse'], answer: 0 },
      { options: ['produce', 'prolong', 'provide', 'pronounce'], answer: 2 },
      { options: ['priced', 'valued', 'costed', 'charged'], answer: 1 },
      { options: ['circular', 'revolving', 'rotating', 'pivotal'], answer: 3 }
    ]
  },
  {
    id: 'rwfib5',
    title: 'Climate agreements',
    textParts: [
      'Scientists have reached a broad ',
      ' that human activity is warming the planet, and extreme weather events are becoming noticeably more ',
      '. Most governments have ',
      ' to cut emissions under successive international agreements, although the transition to clean energy will ',
      ' trillions of dollars in sustained investment.'
    ],
    blanks: [
      { options: ['census', 'consensus', 'consequence', 'conscience'], answer: 1 },
      { options: ['frequent', 'often', 'repeatedly', 'usually'], answer: 0 },
      { options: ['pleaded', 'pleased', 'pledged', 'plotted'], answer: 2 },
      { options: ['inquire', 'acquire', 'enquire', 'require'], answer: 3 }
    ]
  },
  {
    id: 'rwfib6',
    title: 'Technology and regulation',
    textParts: [
      'Smartphones have fundamentally ',
      ' the way people communicate, and social media platforms now ',
      ' billions of users to share information instantly. At the same time, concerns about privacy have ',
      ' in recent years, and regulators are struggling to ',
      ' pace with the speed of technological change.'
    ],
    blanks: [
      { options: ['transferred', 'transformed', 'translated', 'transported'], answer: 1 },
      { options: ['enable', 'ensure', 'enforce', 'enclose'], answer: 0 },
      { options: ['intended', 'attended', 'intensified', 'extended'], answer: 2 },
      { options: ['hold', 'stay', 'remain', 'keep'], answer: 3 }
    ]
  }
];

/* ---------------- Reading: Fill in the Blanks (word bank) ---------------- */

export const DRAG_FIB_EXERCISES: DragFibExercise[] = [
  {
    id: 'dfib1',
    title: 'Ocean plastics',
    textParts: [
      'Researchers have ',
      ' that roughly eight million tonnes of plastic enter the oceans every year. Over time, sunlight and waves break this waste into tiny ',
      ' known as microplastics, which are ',
      ' by fish and so enter the human food ',
      '.'
    ],
    answers: ['estimated', 'particles', 'consumed', 'chain'],
    distractors: ['dissolved', 'expanded']
  },
  {
    id: 'dfib2',
    title: 'School start times',
    textParts: [
      'Adolescents require more sleep than adults, yet school schedules often ',
      ' with their natural body clocks. Studies show that later start times can ',
      ' both attendance and academic performance, leading some districts to ',
      ' their timetables despite the practical ',
      ' of coordinating transport and after-school activities.'
    ],
    answers: ['conflict', 'improve', 'adjust', 'challenges'],
    distractors: ['prevent', 'decisions']
  },
  {
    id: 'dfib3',
    title: 'Coffee economics',
    textParts: [
      'Coffee is among the most widely ',
      ' commodities in the world, with production ',
      ' in a narrow band around the equator. Sudden price falls can ',
      ' the incomes of millions of small farmers, prompting certification schemes that ',
      ' growers a minimum price.'
    ],
    answers: ['traded', 'concentrated', 'devastate', 'guarantee'],
    distractors: ['planted', 'refuse']
  },
  {
    id: 'dfib4',
    title: 'Machine learning in medicine',
    textParts: [
      'Machine learning systems can now ',
      ' certain cancers from medical images with accuracy ',
      ' that of experienced specialists. However, such tools are only as reliable as the data on which they are ',
      ', and their errors can be difficult to ',
      ' when the underlying reasoning is opaque.'
    ],
    answers: ['detect', 'matching', 'trained', 'trace'],
    distractors: ['invent', 'delayed']
  },
  {
    id: 'dfib5',
    title: 'Labour migration',
    textParts: [
      'Throughout history, humans have migrated in search of better ',
      '. Economic modelling suggests that the mobility of labour ',
      ' significantly to global productivity. Nevertheless, rapid inflows can place short-term ',
      ' on housing and public services, which is why migration policy remains politically ',
      ' in many countries.'
    ],
    answers: ['opportunities', 'contributes', 'pressure', 'sensitive'],
    distractors: ['arrival', 'expensive']
  }
];

/* ---------------- Re-order Paragraphs ---------------- */

export const REORDER_EXERCISES: ReorderExercise[] = [
  {
    id: 'ro1',
    title: 'The printing revolution',
    sentences: [
      'In 1440, a German goldsmith named Johannes Gutenberg began experimenting with movable metal type.',
      'His experiments culminated in a printing system that could produce pages faster than any team of scribes.',
      'The new technology spread rapidly along European trade routes within a single generation.',
      'As printed books multiplied, literacy expanded beyond the clergy and the nobility.',
      'This democratisation of knowledge ultimately weakened the institutions that had monopolised learning.'
    ]
  },
  {
    id: 'ro2',
    title: 'A bee study',
    sentences: [
      'Concerned by reports of declining bee populations, a research team designed a continent-wide monitoring study.',
      'The team placed standardised hives at two hundred sites ranging from intensive farmland to urban gardens.',
      'After three years, the data revealed that hives near corridors of flowering habitat were markedly healthier.',
      'These findings prompted several regional governments to subsidise wildflower planting along field margins.'
    ]
  },
  {
    id: 'ro3',
    title: 'How rate rises work',
    sentences: [
      'Central banks respond to rising inflation primarily by lifting interest rates.',
      'Higher rates make borrowing more expensive for both households and businesses.',
      'As credit tightens, spending and investment across the economy gradually cool.',
      'Reduced demand then eases the upward pressure on prices.',
      'The full effect of this chain typically takes more than a year to materialise.'
    ]
  },
  {
    id: 'ro4',
    title: 'Adjusting to university',
    sentences: [
      'New students often underestimate how different university study is from school.',
      'Lecturers rarely chase missing work, and attendance at many classes is never checked.',
      'This freedom places responsibility for progress squarely on the student.',
      'Those who build steady weekly routines in their first semester therefore tend to thrive.'
    ]
  },
  {
    id: 'ro5',
    title: 'The journey of coffee',
    sentences: [
      'Wild coffee plants first grew in the highlands of Ethiopia.',
      'From there, traders carried the beans across the Red Sea to Yemen, where systematic cultivation began.',
      'Dutch merchants later smuggled seedlings to their colonies in Asia.',
      'By the eighteenth century, plantations had spread across the Americas as well.',
      'Today, the descendants of those plants supply a global industry worth many billions of dollars.'
    ]
  }
];

/* ---------------- Multiple choice ---------------- */

export const MCQ_EXERCISES: McqExercise[] = [
  {
    id: 'mcq1',
    multi: false,
    passage:
      'When companies first allowed large-scale remote work, many predicted a productivity collapse that never arrived. Measured output on routine tasks generally held steady or improved, as workers converted commuting hours into working hours. Yet the picture was not uniformly positive: managers consistently reported that mentoring suffered, and junior employees in particular progressed more slowly without informal contact with experienced colleagues. The result has been a broad settlement on hybrid arrangements rather than a wholesale return to either extreme.',
    question: 'Which statement best captures the main idea of the passage?',
    options: [
      'Remote work failed because junior employees could not be mentored.',
      'Remote work improved routine productivity but weakened development of junior staff, pushing firms toward hybrid models.',
      'Managers opposed remote work because they could not monitor output.',
      'Commuting time is the main determinant of workplace productivity.'
    ],
    answers: [1],
    explanation:
      'The passage balances a productivity gain against a mentoring cost and ends with the hybrid settlement. Option 2 is the only one covering both sides and the conclusion; the others each exaggerate a single detail.'
  },
  {
    id: 'mcq2',
    multi: false,
    passage:
      'The placebo effect was once dismissed as a nuisance obscuring the true value of medicines. Modern neuroscience has rehabilitated it: imaging studies show that when patients expect relief, their brains release endogenous opioids that produce genuine physiological change. Intriguingly, several trials have found measurable benefits even when patients were told openly that they were receiving an inert tablet, provided the treatment was administered with attentiveness and ceremony.',
    question: 'According to the passage, what did imaging studies demonstrate?',
    options: [
      'That placebos work only when patients are deceived.',
      'That expectation of relief triggers the release of the body’s own opioids.',
      'That inert tablets contain trace amounts of active medication.',
      'That ceremony has replaced medication in modern treatment.'
    ],
    answers: [1],
    explanation:
      'The imaging finding is specifically about expectation triggering endogenous opioid release. The open-label finding contradicts option 1, and options 3 and 4 are not claimed anywhere.'
  },
  {
    id: 'mcq3',
    multi: true,
    passage:
      'The economics of renewable energy have shifted decisively over the past decade. In most major markets, building new solar generation is now cheaper than operating existing coal plants, a comparison that would have seemed fanciful in 2010. Two obstacles nevertheless remain. Storage capacity has not kept pace with generation, leaving grids exposed when the sun does not shine, and transmission networks designed around centralised power stations require costly reconfiguration to collect power from thousands of dispersed sites.',
    question: 'Which of the following are stated or implied by the passage? Select all that apply.',
    options: [
      'New solar can now undercut the running costs of existing coal plants in most major markets.',
      'Storage technology has advanced faster than generation capacity.',
      'Existing grids were built around centralised generation.',
      'The cost comparison between solar and coal changed dramatically after 2010.'
    ],
    answers: [0, 2, 3],
    explanation:
      'Options 1, 3 and 4 restate the passage. Option 2 inverts the storage claim: storage has NOT kept pace. In the real test, selecting it would cancel out one of your correct picks.'
  },
  {
    id: 'mcq4',
    multi: true,
    passage:
      'Urban heat islands arise because cities absorb and retain more solar energy than surrounding countryside. Dark roofing and asphalt store heat through the day and release it overnight, while dense building patterns block the winds that would otherwise disperse it. The loss of vegetation compounds the problem, removing the evaporative cooling that trees and parks provide. Mitigation is neither mysterious nor prohibitively expensive: reflective surfaces, expanded canopy cover and preserved ventilation corridors have each produced measurable cooling in cities that deployed them.',
    question: 'Which statements are consistent with the passage? Select all that apply.',
    options: [
      'Vegetation cools cities partly through evaporation.',
      'Urban heat mitigation requires technology that does not yet exist.',
      'Building density interferes with natural ventilation.',
      'Dark surfaces release stored heat at night.'
    ],
    answers: [0, 2, 3],
    explanation:
      'The passage explicitly calls mitigation neither mysterious nor prohibitively expensive, so option 2 contradicts it. The other three restate causes given in the text.'
  }
];
