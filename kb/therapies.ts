import { defineSection } from "./types.js";

/**
 * Therapy & multidisciplinary care — the non-drug backbone of HD management.
 * The specialized HD clinic model; physical therapy and the strong evidence for
 * exercise; occupational therapy and home adaptation; speech therapy and
 * communication aids; swallowing management and feeding-tube decisions;
 * nutrition and the distinctive high-calorie need; psychiatric and
 * psychological care; falls and safety; and social work and navigation.
 *
 * Educational synthesis. These supportive therapies do not slow HD but
 * substantially protect function, safety, and quality of life.
 */
export const therapies = defineSection({
  id: "therapies",
  title: "Therapy & Multidisciplinary Care",
  description:
    "The non-drug backbone of HD care: the specialized HD-clinic model, physical therapy and exercise (with good evidence), occupational therapy and home adaptation, speech therapy and communication aids, swallowing management and feeding-tube decisions, the distinctive high-calorie nutrition need, psychiatric/psychological care, falls and safety, and social-work navigation.",
  entries: [
    {
      id: "ther-multidisciplinary-clinic",
      title: "The multidisciplinary HD clinic model",
      summary:
        "Because HD affects movement, cognition, mood, communication, nutrition, and the family at once, care is best delivered by a coordinated team — neurology, psychiatry, genetic counseling, PT/OT, speech and swallowing, dietetics, social work, nursing, and palliative care. Specialized HD clinics (e.g., HDSA Centers of Excellence) provide this.",
      detail:
        "HD's breadth — a movement disorder plus cognitive decline plus psychiatric symptoms plus nutritional, communication, social, genetic, and family dimensions — means no single clinician can address it well alone. The standard of care is a multidisciplinary team that brings together neurology (often a movement-disorders specialist), psychiatry/psychology, genetic counseling, physical and occupational therapy, speech-language pathology (for both communication and swallowing), dietetics/nutrition, nursing, social work, and palliative care, coordinating around the person and family across the long course. Specialized HD centers — for example, HDSA Centers of Excellence in the US (a network of dozens of sites) and equivalent clinics internationally — exist to provide this coordinated, expert care, link families to trials and resources, and support genetic counseling and at-risk relatives. Benefits include better symptom control, fewer crises and complications, earlier planning, and support for caregivers. Where a specialized center is not local, care can be shared between an HD clinic for periodic expert review and local providers for ongoing management. Connecting with such a team early is one of the most useful steps after diagnosis.",
      sources: [
        {
          label: "HDSA Centers of Excellence",
          url: "https://hdsa.org/find-help/clinical-care-services/hdsa-centers-of-excellence/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
      ],
      tags: ["therapy", "multidisciplinary", "hd-clinic", "centers-of-excellence"],
    },
    {
      id: "ther-physical-therapy",
      title: "Physical therapy",
      summary:
        "Physical therapy helps maintain mobility, balance, strength, posture, and gait, and reduces falls. Evidence-based clinical recommendations (2020) support PT across the disease course, from fitness and gait work early to positioning, contracture prevention, and respiratory care in late stages.",
      detail:
        "Physical therapy (physiotherapy) is a cornerstone of HD care, addressing the motor problems that drive disability and falls. Across the disease course, PT targets balance and gait training, strength and aerobic fitness, posture and core stability, transfers and mobility, and falls prevention, adapting as the picture shifts from chorea-dominant to rigidity-dominant. In 2020, a multidisciplinary group (with the Huntington Study Group and European Huntington's Disease Network) published evidence-based clinical recommendations to guide PT practice in HD, reflecting research that physical therapy can improve fitness, motor function, and gait; the recommendations span treatment classifications from exercise capacity and mobility to balance/falls and end-stage care (positioning, contracture prevention, comfort, and respiratory support). PT also advises on appropriate mobility aids — important because standard walkers can be unsafe with chorea, so weighted or wheeled alternatives may be needed — and educates families on safe handling. Early and ongoing involvement of a physiotherapist, ideally one familiar with HD, helps people stay active and independent longer and lowers injury risk.",
      sources: [
        {
          label: "Clinical recommendations to guide physical therapy practice for Huntington disease",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000008887",
          publisher: "Neurology (American Academy of Neurology)",
          year: 2020,
        },
        {
          label: "Physiotherapy Working Group",
          url: "https://ehdn.org/physiotherapy-wg/",
          publisher: "European Huntington's Disease Network (EHDN)",
        },
      ],
      tags: ["therapy", "physical-therapy", "physiotherapy", "balance", "gait"],
      evidence: "supported",
    },
    {
      id: "ther-exercise",
      title: "Exercise and physical activity",
      summary:
        "Structured exercise is one of the better-supported non-drug interventions in HD: trials and reviews show it can improve fitness, motor function, gait, and possibly mood, and it is safe and feasible when supervised. Exercise won't slow the underlying disease in proven terms, but it benefits function and wellbeing.",
      detail:
        "Exercise has become a recognized, evidence-supported part of HD management. Controlled studies and systematic reviews indicate that aerobic exercise and combined aerobic-plus-resistance training can improve cardiovascular fitness, motor performance, gait, and balance in people with HD, with reasonable safety and feasibility when programs are supervised and tailored; exercise may also support mood, sleep, and overall wellbeing. Preclinical work has long suggested environmental enrichment and exercise are beneficial in HD models, and while it is not proven that exercise slows neurodegeneration in people, the functional and psychological benefits are real and exercise is broadly encouraged. Programs are individualized to disease stage and safety (balance and falls risk, cardiac considerations), often delivered or guided by physiotherapists, and may include stationary cycling, walking, supervised strength work, and balance training; in later stages, activity shifts toward assisted movement, stretching, and positioning. The key messages are that staying active is beneficial and safe with appropriate guidance, that it complements (never replaces) other care, and that consistency and adaptation over time matter more than intensity.",
      sources: [
        {
          label: "Clinical recommendations to guide physical therapy practice for Huntington disease",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000008887",
          publisher: "Neurology (American Academy of Neurology)",
          year: 2020,
        },
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
      ],
      tags: ["therapy", "exercise", "physical-activity", "fitness"],
      evidence: "supported",
    },
    {
      id: "ther-occupational-therapy",
      title: "Occupational therapy and daily living",
      summary:
        "Occupational therapy helps people keep doing daily activities safely as abilities change — assessing the home, recommending adaptations and equipment, simplifying tasks, supporting routines and cognitive strategies, and advising on work, driving, and safety. It bridges the motor and cognitive sides of HD into practical daily function.",
      detail:
        "Occupational therapy (OT) focuses on the practical business of daily life — self-care, household tasks, work, leisure, and safety — and is especially valuable in HD because it addresses the combination of motor and cognitive impairment. OTs assess how a person manages activities of daily living and the home environment, then recommend adaptations and assistive equipment (adapted utensils and cups, dressing aids, bathroom safety equipment, supportive seating, communication and memory aids), strategies to simplify and structure tasks, and routines and cues that compensate for executive dysfunction and reduced initiation. They help manage energy and reduce fall and injury risk, advise on home modifications, and support difficult transitions such as stopping driving or adjusting work, balancing safety with autonomy and dignity. As HD advances, OT input shifts toward positioning, pressure-care, safe seating and transfers, and equipment for caregivers. By translating the disease's deficits into concrete accommodations, OT helps people remain as independent and engaged as possible for as long as possible, and supports caregivers in providing safe, practical day-to-day care.",
      sources: [
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
        {
          label: "Huntington's disease",
          url: "https://www.nhs.uk/conditions/huntingtons-disease/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["therapy", "occupational-therapy", "daily-living", "home-adaptation"],
    },
    {
      id: "ther-speech-communication",
      title: "Speech therapy and communication",
      summary:
        "Speech-language pathologists help with HD's worsening speech (dysarthria) and, importantly, with maintaining communication as speech fails — through strategies, communication boards, and assistive technology. Preserving the ability to communicate protects autonomy, relationships, and safety even in advanced disease.",
      detail:
        "Speech-language pathologists (SLPs) play two crucial roles in HD: supporting speech and supporting communication more broadly. For dysarthria, they teach strategies to maximize intelligibility — pacing, breath support, over-articulation, reducing background noise, and conversational techniques for partners — and adapt as speech declines. Equally important, because comprehension and the wish to connect often outlast clear speech, SLPs help establish augmentative and alternative communication (AAC): from low-tech tools (alphabet and word boards, picture cards, yes/no systems, partner-assisted scanning) to high-tech speech-generating devices and apps, chosen to fit the person's motor and cognitive abilities (which matters, since chorea and cognitive change affect what devices work). Maintaining communication preserves autonomy, allows people to express needs, preferences, pain, and choices, supports decision-making and advance-care planning, and protects relationships and dignity through to late stages. SLPs also lead swallowing assessment and management (next entry), since the same team handles speech and swallow. Early SLP involvement — before communication is severely impaired — allows people to learn tools while they are easier to adopt, and to do voice/message banking if desired.",
      sources: [
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["therapy", "speech", "communication", "aac", "dysarthria"],
    },
    {
      id: "ther-swallowing-management",
      title: "Swallowing management and feeding-tube decisions",
      summary:
        "Because dysphagia leads to choking and aspiration pneumonia (a leading cause of death), swallowing care is vital: formal swallow assessment, modified food/liquid textures, safe-swallow techniques, and upright positioning. When swallowing becomes unsafe or intake inadequate, a feeding tube (PEG) is discussed as part of advance planning.",
      detail:
        "Managing swallowing safely is one of the most important — and life-affecting — parts of HD care. Speech-language pathologists assess swallowing (clinically and, when needed, with instrumental studies such as videofluoroscopy or FEES) and recommend interventions: modifying food textures and thickening liquids, safe-swallow strategies (small bites, slow pacing, chin position, alternating solids and liquids, minimizing distraction and impulsive fast eating), optimal upright positioning, and oral-care and suction measures for secretions. These reduce, though cannot eliminate, the risk of choking and aspiration pneumonia. As swallowing deteriorates and eating becomes unsafe, exhausting, or insufficient to maintain weight, the team raises the option of enteral feeding via a percutaneous endoscopic gastrostomy (PEG) tube — which can provide nutrition, hydration, and medications and may reduce aspiration risk from oral intake, though it does not eliminate aspiration of saliva and is a significant decision with quality-of-life and ethical dimensions. Whether and when to place a feeding tube is best decided in advance, while the person can express their wishes, as part of advance-care planning (see patient-care section), weighing benefits, burdens, and personal values.",
      sources: [
        {
          label: "Aspiration pneumonia and death in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3269785/",
          publisher: "PLoS Currents / PMC (NIH)",
          year: 2012,
        },
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
      ],
      tags: ["therapy", "dysphagia", "swallowing", "peg", "aspiration"],
    },
    {
      id: "ther-nutrition-high-calorie",
      title: "Nutrition: the distinctive high-calorie need",
      summary:
        "HD inverts usual diet advice: people tend to LOSE weight and often need MORE calories than expected, because chorea and a higher metabolic rate burn energy. Maintaining weight is a goal (low weight predicts faster decline), so dietitians recommend energy- and protein-dense foods, snacks, supplements, and adaptations for swallowing.",
      detail:
        "Nutrition in HD is distinctive and important. Unintended weight loss is characteristic, and being underweight is associated with faster disease progression — so unlike most chronic-disease advice, the priority in HD is usually to maintain or gain weight, not restrict. People with HD often need substantially more calories than expected because involuntary movements (chorea) and a raised metabolic rate increase energy expenditure, while swallowing difficulty, cognitive/behavioral issues, and the labor of eating reduce intake. Dietitians therefore recommend energy- and protein-dense foods, fortifying meals (adding fats, oils, nut butters, full-fat dairy), frequent snacks and oral nutritional supplements/shakes, easy-to-eat and texture-appropriate foods coordinated with swallowing recommendations, and attention to hydration and constipation. Mealtime adaptations (adapted utensils, a calm unhurried environment, supervision, and good positioning) support both safety and intake. Weight should be monitored over time as a key clinical sign. In advanced disease, when oral intake cannot maintain nutrition safely, tube feeding is considered (previous entry). The simple, evidence-aligned headline — eat enough, keep weight up, with dietitian support — is one of the most actionable pieces of HD self-care.",
      sources: [
        {
          label: "Nutrition and Huntington's Disease — A Review of Current Practice and Theory",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11739192/",
          publisher: "Journal of Huntington's Disease / PMC (NIH)",
          year: 2025,
        },
        {
          label: "Does Proper Nutrition Help People With Huntington's Disease?",
          url: "https://health.clevelandclinic.org/huntingtons-disease-and-nutrition",
          publisher: "Cleveland Clinic",
        },
      ],
      tags: ["therapy", "nutrition", "weight", "high-calorie", "dietitian"],
      evidence: "supported",
    },
    {
      id: "ther-psychiatric-psychological-care",
      title: "Psychiatric and psychological care",
      summary:
        "Given how central psychiatric symptoms and suicide risk are in HD, mental-health care is not optional — it is core. This includes psychiatry for medication management, psychotherapy and counseling, support for adjustment and grief, caregiver mental-health support, and active, repeated screening for depression and suicidality.",
      detail:
        "Psychiatric and psychological care runs through HD management from before diagnosis (the stress of being at risk and of predictive testing) to the end of life. Its components include: psychiatric assessment and medication management for depression, anxiety, irritability/aggression, obsessive features, and psychosis (see the medications section); psychotherapy and counseling — supportive, cognitive-behavioral, and adapted to cognitive ability — for adjustment, mood, coping, and relationship strain; and structured attention to the elevated suicide risk, with direct, repeated asking about suicidal thoughts, safety planning, and rapid response at high-risk transitions. Psychological support extends to the whole family: at-risk relatives, partners, children, and caregivers all carry significant emotional burden, and caregiver depression and burnout are common and themselves need care. Peer support and HD-specific support groups (in person and online, often via HD organizations) help reduce isolation. Neuropsychological assessment can clarify cognitive strengths and weaknesses to guide accommodations and capacity discussions. Because insight may be limited and symptoms normalized as 'just HD,' proactive, ongoing mental-health involvement — ideally embedded in the HD team — is essential rather than reactive.",
      sources: [
        {
          label: "Psychiatric symptoms in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9528255/",
          publisher: "Journal of Neurology / PMC (NIH)",
          year: 2022,
        },
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
      ],
      tags: ["therapy", "psychiatric", "psychological", "counseling", "suicide-screening"],
    },
    {
      id: "ther-falls-safety-social-support",
      title: "Falls prevention, home safety, and social support",
      summary:
        "Practical safety and support hold daily life together: falls prevention and home-hazard reduction, suitable equipment and seating, supervision matched to judgment/impulsivity, plus social work to navigate benefits, care funding, work transitions, day programs, respite, and eventually residential or specialist care.",
      detail:
        "Much of what keeps people with HD safe and supported is practical and social. Falls prevention and home safety — removing hazards, grab rails and bathroom equipment, good lighting, padded or appropriate furniture, supportive seating to manage chorea and posture, and carefully chosen mobility aids — reduce injuries, as do supervision and environmental structure matched to the person's judgment, impulsivity, and cognitive state. Equipment needs evolve from minor aids to wheelchairs, specialized seating, hospital beds, and hoists in advanced disease, and occupational therapists and care teams help anticipate and arrange these. Social workers are vital in HD: they help families navigate the maze of disability benefits, healthcare and care-funding systems, work and insurance transitions, legal and financial planning (including capacity and power-of-attorney issues), access to home care, day programs, respite, and — when home care is no longer sustainable — residential, nursing, or specialist HD care facilities (general facilities sometimes struggle with HD's combination of movement, behavior, and young age, so HD-experienced placements are valuable). HD organizations (such as HDSA and national associations) provide social-work support, navigation, and resources. This scaffolding of safety and support is as important to quality of life as any medication.",
      sources: [
        {
          label: "Community & Social Support",
          url: "https://hdsa.org/find-help/community-social-support/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Clinical recommendations to guide physical therapy practice for Huntington disease",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000008887",
          publisher: "Neurology (American Academy of Neurology)",
          year: 2020,
        },
      ],
      tags: ["therapy", "falls", "home-safety", "social-work", "respite"],
    },
  ],
});
