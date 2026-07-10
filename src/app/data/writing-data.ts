import { EssayPrompt, SwtItem } from './types';

export const SWT_ITEMS: SwtItem[] = [
  {
    id: 'swt1',
    title: 'Urban green space',
    passage:
      'City planners have long treated parks as decorative luxuries, yet a growing body of research suggests they function more like essential infrastructure. Studies across European and Australian cities have linked access to green space with measurable reductions in stress-related illness, lower summer temperatures in surrounding streets, and higher levels of physical activity among nearby residents. Economists have also documented that properties within walking distance of well-maintained parks command higher prices, broadening the municipal tax base. Critics argue that land in dense cities is too valuable to reserve for lawns and trees. However, when the health, climate and economic effects are combined, the case for treating parks as core urban infrastructure rather than optional amenities becomes difficult to dismiss.',
    model:
      'Although critics consider urban land too valuable for parks, research linking green space to better public health, cooler streets, higher activity levels and stronger property values suggests parks should be treated as essential city infrastructure rather than decorative luxuries.'
  },
  {
    id: 'swt2',
    title: 'Remote work and productivity',
    passage:
      'When companies shifted abruptly to remote work, many executives feared productivity would collapse. The evidence that accumulated over subsequent years tells a more nuanced story. Routine, well-defined tasks are often completed faster at home, where interruptions are fewer, while work requiring creative collaboration tends to suffer without spontaneous conversation. Employee surveys consistently show that workers value the time recovered from commuting, much of which is reinvested in work itself. At the same time, managers report that mentoring junior staff and building team culture remain stubbornly difficult through screens. Most large organisations have therefore settled on hybrid arrangements, attempting to capture the focus of home work and the cohesion of the office simultaneously.',
    model:
      'Because remote work speeds up focused individual tasks while weakening collaboration, mentoring and team culture, most large organisations have adopted hybrid models that seek to combine the concentration of home working with the cohesion of the office.'
  },
  {
    id: 'swt3',
    title: 'Decline of pollinators',
    passage:
      'Roughly one third of the food crops humans rely on depend to some degree on animal pollination, with bees carrying most of that load. Yet monitoring programs on several continents report sustained declines in both managed hives and wild bee populations. Scientists attribute the trend to a combination of pesticide exposure, parasitic mites, disease, and the steady conversion of flowering habitat into monoculture farmland. The consequences extend beyond agriculture: many wild plants also depend on pollinators, so their decline threatens broader ecosystems. Responses now being trialled include restricting certain insecticides, paying farmers to plant wildflower margins, and breeding mite-resistant bees, though researchers caution that no single measure will reverse the decline on its own.',
    model:
      'Because bees, which pollinate a third of human food crops and many wild plants, are declining due to pesticides, parasites, disease and habitat loss, scientists are trialling combined responses such as insecticide restrictions, wildflower planting and resistant breeding, warning that no single fix will suffice.'
  },
  {
    id: 'swt4',
    title: 'Language extinction',
    passage:
      'Linguists estimate that of the roughly seven thousand languages spoken today, nearly half may fall silent by the end of the century. Languages disappear when children cease to learn them, usually because parents judge that schooling, employment and social mobility belong to a dominant national or global tongue. What is lost is more than vocabulary: each language encodes distinctive knowledge of local ecosystems, oral histories and ways of categorising the world. Documentation projects can preserve recordings and grammars, but archives do not keep a language alive. Revitalisation succeeds only where communities themselves choose to use the language daily, as demonstrated by Welsh in Wales and Maori in New Zealand, both of which rebounded through immersion schooling and media presence.',
    model:
      'Nearly half of the world’s seven thousand languages may disappear this century as children adopt dominant tongues, and since archives alone cannot keep languages alive, revitalisation depends on daily community use supported by immersion schooling and media, as Welsh and Maori demonstrate.'
  },
  {
    id: 'swt5',
    title: 'Attention and digital design',
    passage:
      'The average smartphone user checks their device dozens of times a day, a habit that designers have deliberately engineered through variable rewards, infinite scrolling and persistent notifications. Cognitive scientists warn that this constant switching carries a real cost: each interruption forces the brain to reload context, and studies suggest that fragmented attention degrades both the quality of work and the depth of memory formation. Some technology firms, responding to criticism, now ship features that report screen time and silence notifications during focus periods. Sceptics note, however, that the underlying business model still rewards engagement above wellbeing, and that voluntary tools ask users to resist systems expressly built to defeat that resistance.',
    model:
      'Although technology firms now offer screen-time and focus tools, critics argue these voluntary features cannot offset business models engineered for engagement, since deliberately addictive design fragments attention in ways that cognitive science links to poorer work quality and weaker memory.'
  }
];

export const ESSAY_PROMPTS: EssayPrompt[] = [
  {
    id: 'es1',
    theme: 'Technology',
    prompt:
      'Artificial intelligence is increasingly used to make decisions that were once made by humans, from hiring to medical diagnosis. Do the benefits of this development outweigh the drawbacks?',
    angles: [
      'Benefits: consistency, speed, pattern detection beyond human capacity',
      'Drawbacks: opaque reasoning, embedded bias, accountability gaps',
      'Strong middle position: AI as decision support with human oversight'
    ],
    model:
      'Artificial intelligence now influences decisions that once belonged exclusively to people, including who is shortlisted for a job and how an illness is diagnosed. This essay argues that the benefits of such systems outweigh the drawbacks, but only when meaningful human oversight is preserved.\n\nThe primary advantage of algorithmic decision-making is consistency at scale. Unlike human judges of any kind, an algorithm does not tire, hold grudges or change standards after a poor night’s sleep. In medical imaging, for instance, diagnostic models routinely detect early-stage tumours that experienced radiologists overlook, and they do so in seconds rather than days. Where the cost of human error is measured in lives, declining such assistance is difficult to justify.\n\nAdmittedly, these systems inherit the flaws of their training data. A hiring model trained on a biased history will reproduce that bias with mechanical efficiency, and its reasoning is often opaque even to its creators. However, this argues for regulation and auditing rather than rejection. Bias in software can be measured and corrected in ways that bias in human minds cannot, and a documented algorithm is ultimately more inspectable than an interviewer’s instinct.\n\nIn conclusion, artificial intelligence improves the speed, accuracy and consistency of consequential decisions, while its genuine risks are best managed through transparency and human review. Societies that combine algorithmic capability with human accountability will make better decisions than either could alone.'
  },
  {
    id: 'es2',
    theme: 'Education',
    prompt:
      'Some people believe university education should be free for all students, while others argue students should bear the cost. Discuss both views and give your own opinion.',
    angles: [
      'Free: access and equity, social returns on an educated population',
      'User pays: fiscal sustainability, value signalling, graduate premium',
      'Middle: income-contingent loans (the Australian HECS-HELP model is a ready example)'
    ],
    model:
      'Whether governments or students should pay for university remains one of the most contested questions in education policy. This essay examines both positions and argues that an income-contingent loan system offers the fairest balance.\n\nAdvocates of free tuition point out that talent is distributed across all income levels but opportunity is not. When fees are high, capable students from poorer families either avoid university or graduate carrying debts that shape their career choices for decades. Since society as a whole profits from educated doctors, engineers and teachers, it seems reasonable that society should share the cost of producing them.\n\nOn the other hand, completely free provision is expensive and partly regressive. Graduates earn substantially more over their lifetimes than non-graduates, so funding their degrees entirely from general taxation asks factory workers to subsidise future lawyers. Furthermore, systems with no price signal at all can push students toward courses with little labour-market value, leaving skill shortages unaddressed.\n\nIn my view, the strongest model sits between the extremes: tuition is charged, but paid through loans that are repaid only when income exceeds a threshold. Australia’s HECS-HELP scheme demonstrates that this preserves access for the disadvantaged while requiring those who benefit most to contribute once they can afford to.\n\nIn conclusion, neither fully free nor fully user-funded university education is equitable on its own; income-contingent repayment captures the advantages of both while avoiding their sharpest flaws.'
  },
  {
    id: 'es3',
    theme: 'Environment',
    prompt:
      'Climate change is a global problem, but some argue that individual actions are meaningless and only governments and corporations can make a difference. To what extent do you agree?',
    angles: [
      'Individual action: consumer pressure, voting behaviour, cultural norm shifts',
      'Structural action: emissions concentration among few corporations, policy leverage',
      'Synthesis: individuals matter mostly through collective and political channels'
    ]
  },
  {
    id: 'es4',
    theme: 'Work',
    prompt:
      'Several countries have trialled a four-day working week with no reduction in pay. Is this a positive development for employers and employees?',
    angles: [
      'For: productivity per hour, retention, wellbeing, reduced burnout',
      'Against: customer coverage, sectors where output scales with hours',
      'Evidence framing: trial results, not anecdotes'
    ]
  },
  {
    id: 'es5',
    theme: 'Media',
    prompt:
      'Social media platforms should be legally responsible for the content their users post. Do you agree or disagree?',
    angles: [
      'Agree: platforms amplify algorithmically, profit from engagement, scale of harm',
      'Disagree: chilling effect on speech, impossibility of perfect moderation',
      'Middle: liability tied to amplification and response time rather than mere hosting'
    ]
  },
  {
    id: 'es6',
    theme: 'Cities',
    prompt:
      'Many governments encourage people to move from large cities to smaller regional towns. What are the advantages and disadvantages of this trend?',
    angles: [
      'Advantages: housing affordability, congestion relief, regional revival',
      'Disadvantages: service gaps, employment depth, brain-drain reversal risk',
      'Australian context: regional visa incentives are a usable example'
    ]
  },
  {
    id: 'es7',
    theme: 'Technology',
    prompt:
      'Children are exposed to screens from a very early age. Should parents strictly limit screen time for children under twelve?',
    angles: [
      'For limits: attention development, sleep, displacement of physical play',
      'Against rigidity: content quality matters more than minutes, educational uses',
      'Practical position: co-viewing and content rules over blanket bans'
    ]
  },
  {
    id: 'es8',
    theme: 'Education',
    prompt:
      'Standardised testing is the fairest way to compare students from different backgrounds. To what extent do you agree?',
    angles: [
      'For: single yardstick, resistant to favouritism, scalable',
      'Against: coaching industries reintroduce inequality, narrow skill measurement',
      'Middle: standardised tests as one signal among several'
    ]
  },
  {
    id: 'es9',
    theme: 'Health',
    prompt:
      'Governments should tax unhealthy foods such as sugary drinks to improve public health. Do you agree or disagree?',
    angles: [
      'For: price elasticity evidence, healthcare cost recovery, industry reformulation',
      'Against: regressive burden, personal freedom, definitional problems',
      'Evidence: sugar-tax outcomes in several jurisdictions'
    ]
  },
  {
    id: 'es10',
    theme: 'Globalisation',
    prompt:
      'International tourism benefits host countries far more than it harms them. Discuss.',
    angles: [
      'Benefits: employment, infrastructure, cultural exchange, foreign income',
      'Harms: overtourism, seasonal economies, environmental strain, cultural commodification',
      'Nuance: management and distribution of tourist flows decide the balance'
    ]
  }
];

/** Sentence-variety toolkit shown in the Writing tab. */
export const GRAMMAR_RANGE_TOOLKIT: { label: string; example: string }[] = [
  {
    label: 'Concession + rebuttal',
    example: 'While critics argue that automation destroys jobs, historical evidence suggests it mainly redistributes them toward new industries.'
  },
  {
    label: 'Conditional (unreal)',
    example: 'If universities charged no fees at all, funding would have to be found through broader taxation.'
  },
  {
    label: 'Relative clause',
    example: 'Policies that reward early adoption tend to accelerate technological change.'
  },
  {
    label: 'Passive for emphasis',
    example: 'These effects have been documented across dozens of longitudinal studies.'
  },
  {
    label: 'Cleft sentence',
    example: 'It is the combination of policy and technology, rather than either alone, that drives emission reductions.'
  },
  {
    label: 'Nominalisation',
    example: 'The implementation of the reform faced considerable resistance.'
  }
];
