import {
  DescribeImageItem, GroupDiscussionItem, ReadAloudItem,
  RespondSituationItem, RetellLectureItem, ShortQuestionItem
} from './types';

/* ---------------- Read Aloud (about 60 words each) ---------------- */

export const READ_ALOUD_ITEMS: ReadAloudItem[] = [
  {
    id: 'ra1',
    text: 'The shift toward renewable energy has accelerated dramatically over the past decade. Falling costs of solar panels and wind turbines, combined with government incentives, have made clean power competitive with fossil fuels in most markets. Nevertheless, storage capacity and grid stability remain significant engineering challenges that must be resolved before the transition can be considered complete.'
  },
  {
    id: 'ra2',
    text: 'Archaeologists working in northern Australia have uncovered evidence of continuous human occupation stretching back tens of thousands of years. Stone tools, ochre fragments and charcoal deposits reveal sophisticated adaptation to changing climates. These discoveries have profound implications, not only for our understanding of early migration routes but also for contemporary discussions about heritage and land.'
  },
  {
    id: 'ra3',
    text: 'Sleep researchers argue that modern society systematically undervalues rest. Laboratory studies demonstrate that even moderate sleep deprivation impairs memory consolidation, emotional regulation and immune function. Despite this evidence, working cultures in many industries continue to celebrate long hours, treating exhaustion as a badge of commitment rather than a measurable threat to performance and health.'
  },
  {
    id: 'ra4',
    text: 'The global supply of fresh water is under unprecedented pressure. Agriculture consumes roughly seventy percent of accessible reserves, while urban populations continue to expand in precisely those regions where scarcity is most acute. Engineers and policymakers increasingly agree that pricing reform, efficient irrigation and large-scale recycling must operate together rather than as isolated solutions.'
  },
  {
    id: 'ra5',
    text: 'Universities face growing scrutiny over the gap between the skills graduates possess and those employers demand. Critics contend that degree programs reward theoretical knowledge while neglecting communication, teamwork and adaptability. Defenders respond that higher education was never intended as vocational training, and that the capacity to learn independently remains its most durable contribution.'
  },
  {
    id: 'ra6',
    text: 'Coral reefs occupy less than one percent of the ocean floor, yet they support approximately a quarter of all marine species. Rising sea temperatures trigger bleaching events in which corals expel the algae they depend upon for nutrition. Marine biologists warn that without rapid emission reductions, most tropical reefs could collapse within decades.'
  },
  {
    id: 'ra7',
    text: 'The invention of the printing press transformed European society within a single generation. Books that once required months of copying by hand could suddenly be produced in thousands. Literacy spread beyond monasteries and courts, ideas circulated at unprecedented speed, and institutions that had monopolised knowledge found their authority permanently diminished.'
  },
  {
    id: 'ra8',
    text: 'Behavioural economists have shown that small changes in how choices are presented can produce large changes in what people decide. Automatically enrolling employees in retirement savings plans, for example, dramatically increases participation even though anyone remains free to withdraw. Such findings challenge the traditional assumption that human decisions follow purely rational calculation.'
  },
  {
    id: 'ra9',
    text: 'Antibiotic resistance now ranks among the most serious threats to global health. Decades of overprescription in medicine and routine use in livestock production have accelerated the evolution of bacteria that no existing drug can control. Health authorities emphasise that preserving the effectiveness of current antibiotics requires coordinated action across both sectors.'
  },
  {
    id: 'ra10',
    text: 'Public transport systems shape cities far beyond the journeys they carry. Reliable rail and bus networks raise property values along their corridors, reduce household spending on vehicles, and cut congestion for drivers who never board a train. Transport economists therefore argue that such projects should be evaluated as investments rather than expenses.'
  }
];

/* ---------------- Repeat Sentence ---------------- */

export const REPEAT_SENTENCES: string[] = [
  'The library will be closed for renovations next month.',
  'Students should submit their assignments before the deadline.',
  'The lecture on economic history has been postponed until Friday.',
  'Our research focuses on the effects of climate change.',
  'The results of the survey will be published next week.',
  'You can borrow up to ten books at a time.',
  'The seminar begins at nine and finishes at noon.',
  'All laboratory equipment must be returned after the experiment.',
  'The professor encouraged students to think critically about the evidence.',
  'Tutorial attendance is compulsory for all first-year students.',
  'The university offers a wide range of scholarships to international students.',
  'Applications for the exchange program close at the end of semester.',
  'The findings suggest a strong correlation between diet and concentration.',
  'Please collect your student identification cards from the main office.',
  'The new science building will open at the beginning of next year.',
  'Economic growth depends heavily on investment in public infrastructure.',
  'The assignment requires a detailed analysis of two case studies.',
  'Access to the online database is free for enrolled students.',
  'The committee will announce its final decision within two weeks.',
  'Climate models predict a significant rise in average temperatures.',
  'Group presentations account for thirty percent of the final grade.',
  'The cafeteria on the ground floor serves lunch until three.',
  'Researchers collected data from more than five hundred participants.',
  'The workshop on academic writing has been moved to room twelve.',
  'A valid permit is required to park on campus.',
  'The experiment demonstrates how temperature affects reaction speed.',
  'Feedback on your draft will be provided during consultation hours.',
  'The history department is located on the third floor.',
  'Global trade patterns have shifted considerably over recent decades.',
  'Remember to reference all sources in your bibliography.',
  'The orientation session for new students starts on Monday morning.',
  'Renewable sources now generate a growing share of electricity.',
  'The tutor asked everyone to prepare a short summary.',
  'Enrolment numbers have increased steadily over the past decade.',
  'The conference attracts leading researchers from around the world.',
  'Lecture recordings are available on the university website.',
  'The study examines the relationship between sleep and memory.',
  'Course materials can be downloaded from the student portal.',
  'The final examination will cover all topics discussed in lectures.',
  'Urban populations are expanding faster than rural ones worldwide.'
];

/* ---------------- Describe Image ---------------- */

export const DESCRIBE_IMAGES: DescribeImageItem[] = [
  {
    id: 'di1',
    kind: 'bar',
    title: 'International student enrolments by country, 2025',
    unit: 'thousands',
    labels: ['Australia', 'Canada', 'UK', 'USA', 'Germany'],
    values: [620, 540, 680, 950, 380],
    model:
      'This bar chart compares international student enrolments across five countries in 2025, measured in thousands. The most striking feature is that the USA recorded the highest figure, at approximately 950 thousand students, followed by the UK with 680 thousand. Australia attracted around 620 thousand, slightly ahead of Canada. In contrast, Germany enrolled the fewest, at roughly 380 thousand. Overall, it is clear that English-speaking destinations dominate international education.'
  },
  {
    id: 'di2',
    kind: 'line',
    title: 'Average house price in a capital city, 2019-2025',
    unit: '$ thousands',
    labels: ['2019', '2020', '2021', '2022', '2023', '2024', '2025'],
    values: [640, 660, 750, 820, 790, 830, 880],
    model:
      'This line graph shows how average house prices in a capital city changed between 2019 and 2025, in thousands of dollars. Prices rose strongly from 640 thousand in 2019 to a peak of 820 thousand in 2022, before dipping slightly to 790 thousand in 2023. The upward trend then resumed, reaching a high of 880 thousand in 2025. Overall, despite one brief correction, the period shows a clear and substantial upward trend of nearly 40 percent.'
  },
  {
    id: 'di3',
    kind: 'pie',
    title: 'Sources of electricity generation, 2025',
    unit: 'percent',
    labels: ['Coal', 'Gas', 'Solar', 'Wind', 'Hydro'],
    values: [38, 18, 19, 15, 10],
    model:
      'This pie chart illustrates the composition of electricity generation by source in 2025. Coal remains the largest single contributor, accounting for 38 percent of the total, while gas provides a further 18 percent. Notably, renewable sources together make up almost half of generation, with solar at 19 percent, wind at 15 and hydro at 10. Overall, although fossil fuels still dominate, the chart suggests the energy mix is transitioning toward renewables.'
  },
  {
    id: 'di4',
    kind: 'bar',
    title: 'Weekly hours spent online by age group',
    unit: 'hours',
    labels: ['18-24', '25-34', '35-44', '45-54', '55+'],
    values: [42, 38, 30, 24, 16],
    model:
      'This bar chart compares the average weekly hours spent online across five age groups. The youngest group, aged 18 to 24, spends the most time online at 42 hours per week, and usage declines steadily with age. Those aged 35 to 44 record 30 hours, while the oldest group, 55 and over, spends just 16 hours, less than half the youngest figure. Overall, there is a clear inverse relationship between age and time spent online.'
  },
  {
    id: 'di5',
    kind: 'line',
    title: 'Unemployment rate, 2015-2025',
    unit: 'percent',
    labels: ['2015', '2017', '2019', '2021', '2023', '2025'],
    values: [6.1, 5.6, 5.2, 6.8, 4.9, 4.2],
    model:
      'This line graph presents the unemployment rate between 2015 and 2025. The rate declined gradually from 6.1 percent in 2015 to 5.2 in 2019, before spiking sharply to a peak of 6.8 percent in 2021. It then fell steeply to 4.9 percent in 2023 and continued down to a low of 4.2 in 2025. Overall, apart from the temporary spike, the decade shows a consistent downward trend in unemployment.'
  },
  {
    id: 'di6',
    kind: 'pie',
    title: 'University budget allocation',
    unit: 'percent',
    labels: ['Teaching', 'Research', 'Facilities', 'Administration', 'Student services'],
    values: [34, 26, 17, 13, 10],
    model:
      'This pie chart shows how a university allocates its annual budget across five areas. Teaching receives the largest share at 34 percent, followed by research at 26 percent, so core academic activity absorbs three fifths of all funding. Facilities account for 17 percent, while administration and student services receive 13 and 10 percent respectively. Overall, the allocation clearly prioritises academic functions over support functions.'
  },
  {
    id: 'di7',
    kind: 'table',
    title: 'Quarterly sales by region ($ millions)',
    unit: '$ millions',
    labels: ['North Q1', 'North Q2', 'South Q1', 'South Q2'],
    values: [45, 52, 61, 58],
    model:
      'This table presents quarterly sales for two regions in millions of dollars. The South region outperformed the North in both quarters, opening with 61 million in the first quarter against the North’s 45. Interestingly, the two regions moved in opposite directions: northern sales grew from 45 to 52 million, while southern sales slipped from 61 to 58. Overall, the South leads in absolute terms, but the North shows the stronger growth trend.'
  }
];

/* ---------------- Re-tell Lecture ---------------- */

export const RETELL_LECTURES: RetellLectureItem[] = [
  {
    id: 'rl1',
    topic: 'The bystander effect',
    script:
      'Today I want to talk about a famous finding in social psychology called the bystander effect. Put simply, the more people who witness an emergency, the less likely any individual is to help. In one classic experiment, participants who believed they were the only witness to a seizure helped 85 percent of the time. When they believed four others were present, that figure dropped below a third. Psychologists explain this through diffusion of responsibility: everyone assumes someone else will act. The practical lesson is striking. If you ever need help in a crowd, do not appeal to everyone; single out one person, point at them, and ask them directly.',
    model:
      'The lecture discusses the bystander effect, the finding that people are less likely to help in an emergency when more witnesses are present. The speaker cites an experiment where 85 percent helped when alone, but under a third helped with four others present. This is explained by diffusion of responsibility, where everyone assumes someone else will act. The speaker concludes that victims should single out one specific person when asking for help.'
  },
  {
    id: 'rl2',
    topic: 'Urban heat islands',
    script:
      'Cities are consistently warmer than the countryside around them, a phenomenon we call the urban heat island effect. There are three main causes. First, dark surfaces like asphalt absorb solar radiation and release it slowly overnight. Second, buildings block wind that would otherwise carry heat away. Third, cities have replaced vegetation, which cools the air through evaporation, with concrete, which does not. The temperature difference can reach five degrees or more on summer nights, and it has real health consequences, particularly for the elderly. The encouraging news is that the solutions are well understood: lighter-coloured roofing, more street trees, and preserved corridors of moving air can measurably cool a city.',
    model:
      'The lecture explains the urban heat island effect, where cities stay warmer than surrounding rural areas. The speaker identifies three causes: dark surfaces such as asphalt storing heat, buildings blocking cooling winds, and concrete replacing vegetation that would cool air through evaporation. The difference can exceed five degrees at night and poses health risks for the elderly. The speaker concludes optimistically that light roofing, street trees and air corridors offer proven solutions.'
  },
  {
    id: 'rl3',
    topic: 'The placebo effect',
    script:
      'The placebo effect is one of the most reliable phenomena in medicine, and also one of the strangest. Give patients a sugar pill and tell them it is a painkiller, and a substantial proportion will report genuine relief. Brain imaging shows this is not imagination: expectation triggers the release of the body’s own opioids. What is more remarkable is that placebos can work even when patients know they are taking one, provided the treatment is delivered with care and ritual. This has led some researchers to argue that the doctor-patient relationship itself is an active ingredient in treatment, and that modern medicine, in its efficiency, may have underestimated the therapeutic power of attention and expectation.',
    model:
      'The lecture examines the placebo effect, where patients given inactive treatment report real relief. The speaker notes that brain imaging shows expectation triggers the body’s own opioid release, so the effect is physiological rather than imagined. Surprisingly, placebos can work even when patients know they are taking one, if delivered with care and ritual. The speaker concludes that the doctor-patient relationship is itself therapeutic, something efficient modern medicine may undervalue.'
  },
  {
    id: 'rl4',
    topic: 'Supply and demand shocks',
    script:
      'Economists distinguish between two kinds of disturbance to an economy, and the distinction matters because the remedies are opposite. A demand shock occurs when spending collapses, as in a financial crisis. Prices and output fall together, and the textbook response is stimulus: cut interest rates, increase government spending. A supply shock is different. When something restricts the economy’s capacity to produce, say an oil embargo or a pandemic closing factories, output falls but prices rise. Stimulus here is dangerous, because you are pushing more money at fewer goods, which feeds inflation. The diagnostic rule of thumb is simple: if prices and output move in the same direction, think demand; if they move in opposite directions, think supply.',
    model:
      'The lecture contrasts demand shocks and supply shocks. In a demand shock, spending collapses, prices and output fall together, and stimulus such as rate cuts or government spending is the remedy. In a supply shock, production capacity is restricted, so output falls while prices rise, and stimulus would worsen inflation. The speaker offers a rule of thumb: prices and output moving together indicate demand problems, while opposite movements indicate supply problems.'
  },
  {
    id: 'rl5',
    topic: 'Memory and spaced repetition',
    script:
      'Why do students forget most of what they cram the night before an exam? The answer lies in how memory consolidates. Each time we retrieve a fact, the neural pathway to it strengthens, but the strengthening is greatest when retrieval is effortful, when we are just on the edge of forgetting. This is why spaced repetition works so well. Reviewing material at expanding intervals, one day, three days, a week, a month, times each review to arrive precisely when forgetting begins. Massed practice, by contrast, feels productive because everything is fresh, but the retrievals are too easy to build durable memory. The practical advice for any learner is blunt: distribute your practice, test yourself constantly, and distrust the fluency of cramming.',
    model:
      'The lecture explains why spaced repetition beats cramming. Memory strengthens most when retrieval is effortful, at the edge of forgetting, so reviews spaced at expanding intervals such as one day, three days, then a week arrive exactly when they are most effective. Cramming feels productive because material is fresh, but easy retrieval builds weak memory. The speaker advises learners to distribute practice, self-test constantly and distrust the fluent feeling of cramming.'
  }
];

/* ---------------- Respond to a Situation ---------------- */

export const RESPOND_SITUATIONS: RespondSituationItem[] = [
  {
    id: 'rts1',
    register: 'formal',
    situation:
      'You have a university exam on Friday, but your employer has scheduled you for an important shift the same afternoon. Call your manager to explain the clash and propose a solution.',
    model:
      'Good morning, thanks for taking my call. I wanted to speak with you about Friday’s shift. Unfortunately, my university has scheduled a final exam that afternoon, and it cannot be moved. I know the shift is important, so I have already spoken to Daniel, who is happy to swap with me and take Friday if I cover his Sunday. Would that arrangement work for you? I really appreciate your flexibility, and I will make sure the handover is completely smooth.'
  },
  {
    id: 'rts2',
    register: 'informal',
    situation:
      'Your friend lent you a book two months ago. You have just discovered your dog chewed the cover badly. Tell your friend what happened and offer to make it right.',
    model:
      'Hey, I have a confession to make about your book. I finally finished it, and it was brilliant, but my dog got hold of it yesterday and absolutely destroyed the cover. I feel terrible about it. Let me order you a brand new copy this week, or if you would rather, we can go to the bookshop together this weekend and I will grab it then. Again, I am really sorry. I owe you a coffee on top of the book.'
  },
  {
    id: 'rts3',
    register: 'formal',
    situation:
      'You submitted an assignment on time through the university portal, but the system shows it as late and a penalty has been applied. Speak to your course coordinator about the error.',
    model:
      'Good afternoon, Professor. Thank you for seeing me. I am writing regarding my essay for this unit, which the portal has flagged as late with a ten percent penalty. I actually submitted it forty minutes before the deadline, and I have the confirmation email and a screenshot with the timestamp to verify that. Could I send you both documents so the penalty can be reviewed? I would really appreciate it being corrected before final grades are released. Thank you for your time.'
  },
  {
    id: 'rts4',
    register: 'semi-formal',
    situation:
      'Your neighbour’s renovation work starts very early every morning, including weekends, and it is affecting your sleep before an important week at work. Raise the issue with your neighbour.',
    model:
      'Hi, have you got a minute? First, the renovation is looking fantastic. I did want to mention one thing, though. The drilling has been starting around six most mornings, including Saturdays, and I have a huge week coming up at work, so the early starts are really wearing me down. Would it be possible for the noisy work to begin after eight, at least on weekends? I would honestly appreciate it, and I am happy to be flexible about the weekdays.'
  },
  {
    id: 'rts5',
    register: 'formal',
    situation:
      'You bought a laptop three weeks ago and the screen has started flickering. The store initially offered only a repair, but you would prefer a replacement. Speak with the store manager.',
    model:
      'Good morning. I purchased this laptop from your store three weeks ago, and the screen has developed a persistent flicker. Your colleague kindly offered a repair, but given the machine is under a month old, I believe a replacement is the more reasonable outcome, and consumer guarantee rules do provide for that when a new product is faulty. I have the receipt here. Could we arrange a replacement today, or order one in if stock is unavailable? Thank you, I appreciate your help.'
  },
  {
    id: 'rts6',
    register: 'informal',
    situation:
      'A close friend has invited you to their birthday dinner on Saturday, but you are unwell and will not recover in time. Call them to explain and suggest an alternative.',
    model:
      'Hey, it is me. Listen, I have some rubbish news about Saturday. I have come down with a nasty flu, and there is no way I will be human again by then. I am so sorry to miss your birthday dinner, I was really looking forward to it. How about I take you out next weekend instead, just the two of us, anywhere you like, my shout? Have an amazing night, save me a photo of the cake, and I will text you Sunday.'
  },
  {
    id: 'rts7',
    register: 'formal',
    situation:
      'You are leading a group project at university. One team member has missed two meetings and has not delivered their section, and the deadline is one week away. Address this with them.',
    model:
      'Hi Sam, thanks for making time. I wanted to check in because you have missed the last two meetings and your section is still outstanding, and the submission is due next Friday. Is everything alright? If something is getting in the way, I would rather know now so we can adjust. Could you commit to sending a draft by Tuesday? If that is not realistic, let us split the remaining work tonight so nobody is overloaded at the last minute. I want us all to do well here.'
  },
  {
    id: 'rts8',
    register: 'semi-formal',
    situation:
      'Your landlord has notified you of a rent increase, but the hot water system has been faulty for a month despite repeated requests. Respond to the landlord.',
    model:
      'Hi, thanks for letting me know about the proposed increase. Before we finalise anything, I need to raise the hot water system again. It has now been faulty for over a month, and I have reported it three times in writing. I am happy to discuss the new rent once the repair is completed, as I think that is a fair sequence. Could you confirm a repair date this week? I have been a reliable tenant for two years and I would like to keep this arrangement working well for both of us.'
  }
];

/* ---------------- Summarize Group Discussion ---------------- */

export const GROUP_DISCUSSIONS: GroupDiscussionItem[] = [
  {
    id: 'sgd1',
    topic: 'Should the company adopt a four-day working week?',
    lines: [
      { speaker: 'Anna', text: 'I think we should seriously trial a four-day week. The productivity data from the UK trials was genuinely impressive. Most firms kept output stable while staff burnout dropped sharply.' },
      { speaker: 'Ben', text: 'I am sceptical, honestly. Our clients expect coverage five days a week. If they call on a Friday and nobody answers, we look unreliable, and that costs us more than any wellbeing gain.' },
      { speaker: 'Anna', text: 'But coverage and hours are separate problems. We could stagger the teams, half take Monday off, half take Friday, and the phones stay covered every weekday.' },
      { speaker: 'Chloe', text: 'Can I add a middle option? Rather than jumping straight to four days, we could start with nine-day fortnights. It is a smaller change, easier to reverse, and it gives us real data from our own teams instead of borrowed statistics.' },
      { speaker: 'Ben', text: 'A trial with our own data I could support. My worry was never the idea, it is betting client relationships on someone else’s study.' },
      { speaker: 'Anna', text: 'Then we agree on the principle. Run a six-month nine-day-fortnight pilot, measure output and client response, and revisit the full four-day model after that.' },
      { speaker: 'Chloe', text: 'Agreed. I will draft the pilot proposal and the metrics we track, and we can present it to management next month.' }
    ],
    model:
      'The discussion focuses on whether the company should move to a four-day working week. Anna supports the change, citing UK trial data showing stable productivity and reduced burnout, and suggests staggered days off to maintain coverage. Ben is initially opposed, worried that missing Friday coverage would damage client relationships and that borrowed statistics are not proof. Chloe proposes a compromise: a reversible nine-day-fortnight pilot generating the company’s own data. In the end, all three agree to run a six-month pilot with clear metrics before revisiting the full four-day model.'
  },
  {
    id: 'sgd2',
    topic: 'Should cars be banned from the city centre?',
    lines: [
      { speaker: 'David', text: 'The evidence from European cities is overwhelming. When you pedestrianise the centre, air quality improves, foot traffic rises, and retail spending actually goes up, not down.' },
      { speaker: 'Emma', text: 'That works in cities with world-class public transport. Ours is patchy at best. Ban cars tomorrow and you strand elderly residents and anyone with a disability who cannot manage a long walk from the fringe car parks.' },
      { speaker: 'Frank', text: 'There is also the tradie problem. Plumbers, electricians, delivery drivers, they cannot carry their equipment on a tram. Any scheme needs permits for commercial vehicles, or half the businesses in the centre cannot function.' },
      { speaker: 'David', text: 'Both fair points, but they are arguments for designing the ban well, not for dropping it. Amsterdam kept access permits for trades and mobility exemptions for disabled drivers from day one.' },
      { speaker: 'Emma', text: 'Then the sequencing matters. Fix the bus frequency first, add accessible parking at the perimeter with shuttle links, and only then close the core streets in stages.' },
      { speaker: 'Frank', text: 'Staged closure I can live with. Start with weekends, measure the impact, expand if it works. Businesses adapt when they can see the timetable in advance.' },
      { speaker: 'David', text: 'So none of us actually oppose the destination, we differ on the road there. Staged, permit-friendly, transport-first. That is a workable consensus.' }
    ],
    model:
      'The discussion examines whether cars should be banned from the city centre. David strongly supports a ban, citing European evidence of cleaner air and higher retail spending. Emma raises accessibility concerns, arguing weak public transport would strand elderly and disabled residents, while Frank highlights the needs of tradespeople and deliveries, insisting on commercial permits. David responds that these are design questions rather than objections, pointing to Amsterdam’s exemption system. The group converges on a staged approach: improve buses and perimeter parking first, begin with weekend closures, include permits and mobility exemptions, and expand based on measured results.'
  },
  {
    id: 'sgd3',
    topic: 'Should university exams move fully online?',
    lines: [
      { speaker: 'Grace', text: 'Fully online exams are the logical next step. Students already study, submit and collaborate online. Digital exams give faster marking, typed answers instead of illegible handwriting, and no more hiring giant exam halls.' },
      { speaker: 'Hassan', text: 'The integrity problem is unsolved, though. Remote proctoring software is invasive, students hate it, and it still misses organised cheating. The moment grades depend on an unsupervised environment, the qualification loses credibility.' },
      { speaker: 'Grace', text: 'Then supervise differently. Keep the exams digital but sit them on campus in computer labs. You get every benefit of typing and instant marking with none of the remote cheating risk.' },
      { speaker: 'Isla', text: 'I would push further and ask why we are defending three-hour memory tests at all. Most disciplines could assess with open-book tasks and projects that mirror real work. The cheating debate partly disappears when the task is not memorisation.' },
      { speaker: 'Hassan', text: 'For some subjects, sure, but medicine and law still need verified individual competence under pressure. You do not want a surgeon who outsourced their assessment.' },
      { speaker: 'Isla', text: 'Agreed, it is discipline-specific. High-stakes professional fields keep supervised exams, digital where possible, and other fields shift toward authentic assessment.' },
      { speaker: 'Grace', text: 'That gives us a sensible landing point: on-campus digital exams for high-stakes fields, open-book and project assessment elsewhere, and paper phased out either way.' }
    ],
    model:
      'The discussion considers whether university exams should move fully online. Grace advocates digital exams for faster marking, typed answers and lower venue costs. Hassan objects that remote proctoring is invasive yet unreliable, threatening the credibility of qualifications. Grace refines her position to digital exams sat in supervised campus labs, while Isla questions traditional exams altogether, preferring open-book and project-based assessment that mirrors real work. Hassan insists fields like medicine and law still require verified individual competence. The group agrees on a differentiated model: supervised digital exams for high-stakes disciplines, authentic assessment elsewhere, and an end to paper exams.'
  }
];

/* ---------------- Answer Short Question ---------------- */

export const SHORT_QUESTIONS: ShortQuestionItem[] = [
  { q: 'What organ pumps blood around the body?', a: 'The heart' },
  { q: 'What do you call a person who studies the stars and planets?', a: 'An astronomer' },
  { q: 'How many sides does a hexagon have?', a: 'Six' },
  { q: 'What instrument is used to measure temperature?', a: 'A thermometer' },
  { q: 'Which gas do plants absorb from the atmosphere?', a: 'Carbon dioxide' },
  { q: 'What is frozen water called?', a: 'Ice' },
  { q: 'What do you call a doctor who treats animals?', a: 'A vet (veterinarian)' },
  { q: 'What is the opposite of artificial?', a: 'Natural' },
  { q: 'Which planet is closest to the sun?', a: 'Mercury' },
  { q: 'What do you call a person who writes books?', a: 'An author' },
  { q: 'What device tells you the direction, showing north, south, east and west?', a: 'A compass' },
  { q: 'How many years are there in a century?', a: 'One hundred' },
  { q: 'What is the payment students receive to help fund their study called?', a: 'A scholarship' },
  { q: 'Which season comes after winter?', a: 'Spring' },
  { q: 'What do bees produce?', a: 'Honey' },
  { q: 'What do you call the list of steps for cooking a dish?', a: 'A recipe' },
  { q: 'Which part of the plant grows underground and absorbs water?', a: 'The roots' },
  { q: 'What is the name for a shape with three sides?', a: 'A triangle' },
  { q: 'Where would you go to borrow books?', a: 'A library' },
  { q: 'What do you call water falling from clouds?', a: 'Rain' },
  { q: 'Which meal is eaten in the morning?', a: 'Breakfast' },
  { q: 'What is a group of students taught together called?', a: 'A class' },
  { q: 'What do you call the person who leads a university lecture?', a: 'A lecturer (professor)' },
  { q: 'Which natural satellite orbits the Earth?', a: 'The moon' },
  { q: 'What is the study of living organisms called?', a: 'Biology' },
  { q: 'What do you call a period of ten years?', a: 'A decade' },
  { q: 'Which organ do humans use to breathe?', a: 'The lungs' },
  { q: 'What is the opposite of maximum?', a: 'Minimum' },
  { q: 'What do you call the money paid to the government from your income?', a: 'Tax (income tax)' },
  { q: 'Which document do you need to travel between countries?', a: 'A passport' },
  { q: 'What is the first meal of an academic conference day, held before sessions, commonly called?', a: 'Breakfast' },
  { q: 'What do you call a building where historical objects are displayed?', a: 'A museum' },
  { q: 'Which direction does the sun rise from?', a: 'The east' },
  { q: 'What is the boss of a newspaper called?', a: 'The editor' },
  { q: 'What do you call the middle of a target?', a: 'The bullseye (centre)' },
  { q: 'Which liquid do vehicles with combustion engines need to run?', a: 'Petrol (fuel)' }
];
