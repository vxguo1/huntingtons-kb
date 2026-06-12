import { defineSection } from "./types.js";

/**
 * Symptoms — the three intertwined domains of HD plus the systemic features.
 * MOTOR (chorea, dystonia, bradykinesia/rigidity, gait and falls, dysarthria,
 * dysphagia), COGNITIVE (executive dysfunction progressing to dementia), and
 * PSYCHIATRIC (depression — with notably ELEVATED SUICIDE RISK, flagged clearly
 * below — irritability/aggression, apathy, anxiety, OCD, psychosis), plus
 * weight loss, sleep, and other systemic effects.
 *
 * Educational synthesis. Suicide risk in HD is real and elevated; the
 * suicide-risk entry below is flagged, and crisis resources are in the
 * patient-care section.
 */
export const symptoms = defineSection({
  id: "symptoms",
  title: "Symptoms",
  description:
    "HD's intertwined symptom domains: MOTOR (chorea, dystonia, bradykinesia/rigidity, gait/falls, dysarthria, dysphagia), COGNITIVE (executive dysfunction to dementia), and PSYCHIATRIC (depression with elevated suicide risk, irritability/aggression, apathy, anxiety, OCD, psychosis), plus weight loss, sleep, and other systemic features.",
  entries: [
    {
      id: "sym-chorea",
      title: "Chorea and the motor picture",
      summary:
        "Chorea — brief, irregular, involuntary 'dance-like' movements that flow from one body part to another — is the classic motor sign of HD. Early, subtle signs also include restlessness, fidgetiness, and slowed eye movements. Chorea often peaks in mid-disease and may lessen as rigidity takes over later.",
      detail:
        "Chorea is the most recognizable feature of HD: involuntary, brief, irregular movements that seem to flow or dance unpredictably from one muscle group to another — fingers, hands, face, trunk, limbs. Early on it can look like fidgetiness, clumsiness, restlessness, facial grimacing, or 'piano-playing' finger movements, and people may incorporate movements into seemingly purposeful gestures (parakinesia) so that others underestimate them. Among the earliest and most sensitive motor signs are abnormal eye movements — slowed or delayed saccades and difficulty initiating gaze. As HD progresses, chorea typically increases through the early–middle stages, then often gives way to more disabling features: reduced voluntary motor control, bradykinesia (slowness), dystonia, and rigidity. Chorea itself is usually not the most disabling symptom (impaired voluntary movement, balance, swallowing, and cognition matter more for function), but it can interfere with daily activities, cause injuries and falls, increase energy expenditure and weight loss, and affect self-image — which is why it is the target of the main HD-specific medications.",
      sources: [
        {
          label: "Huntington's disease — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/huntingtons-disease/symptoms-causes/syc-20356117",
          publisher: "Mayo Clinic",
        },
        {
          label: "Huntington's disease: a clinical review",
          url: "https://ojrd.biomedcentral.com/articles/10.1186/1750-1172-5-40",
          publisher: "Orphanet Journal of Rare Diseases (Roos)",
          year: 2010,
        },
      ],
      tags: ["symptoms", "motor", "chorea", "eye-movements"],
    },
    {
      id: "sym-dystonia-rigidity",
      title: "Dystonia, bradykinesia, and rigidity",
      summary:
        "Alongside or after chorea, HD causes dystonia (sustained, twisting muscle contractions and abnormal postures), bradykinesia (slowness of voluntary movement), and rigidity. In juvenile and late-stage HD a rigid, slow, parkinsonian picture (the Westphal variant) can dominate instead of chorea.",
      detail:
        "HD's motor disorder is broader than chorea. Dystonia — sustained or repetitive muscle contractions producing twisting movements and abnormal, sometimes painful postures (of the neck, trunk, limbs, or face) — is common and tends to become more prominent as the disease advances. Bradykinesia (slowness and reduced amplitude of voluntary movement) and rigidity (stiffness) also develop, reflecting the basal-ganglia degeneration, and these 'hypokinetic' features are often more closely tied to functional disability than chorea is. In juvenile-onset HD and in the late stages of adult HD, this rigid–akinetic, parkinsonian presentation — the Westphal variant — can predominate, with little or no chorea, leading to profound slowness, stiffness, and immobility. Impaired fine motor control and coordination affect handwriting, dressing, and self-care, while bradykinesia and rigidity contribute to the loss of independence over time. Recognizing this evolution from chorea-dominant toward rigidity-dominant matters for treatment, since drugs that suppress chorea can worsen bradykinesia and stiffness.",
      sources: [
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
        {
          label: "Clinical Review of Juvenile Huntington's Disease",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11307030/",
          publisher: "Journal of Huntington's Disease / PMC (NIH)",
          year: 2024,
        },
      ],
      tags: ["symptoms", "motor", "dystonia", "bradykinesia", "rigidity", "westphal"],
    },
    {
      id: "sym-gait-balance-falls",
      title: "Gait, balance, and falls",
      summary:
        "HD impairs walking and balance through a mix of chorea, dystonia, rigidity, slowed reactions, and impulsivity, producing an unsteady, lurching gait. Falls are frequent and a major source of injury — making balance training, home safety, and mobility aids important parts of care.",
      detail:
        "Mobility problems are among the most disabling features of HD. Gait becomes wide-based, irregular, and lurching ('choreic gait'), and balance is impaired by the combination of involuntary movements, dystonia, rigidity, slowed postural reflexes, and reduced ability to make quick corrective movements; cognitive changes (impaired attention, judgment, and impulsivity) add risk. The result is frequent falls, which cause injuries, fractures, fear of falling, and loss of confidence and independence, and which tend to worsen as the disease progresses. Falls are a leading cause of injury and hospitalization in HD. Management is multidisciplinary and proactive: physical therapy for balance, strength, and gait; occupational therapy and home assessment to reduce hazards; appropriate mobility aids (which must be chosen carefully, since standard walkers can be unsafe with chorea — weighted or wheeled options are sometimes used); supervision and environmental adaptations; and, in advanced disease, wheelchairs and transfer aids. Addressing falls early protects both safety and quality of life.",
      sources: [
        {
          label: "Clinical recommendations to guide physical therapy practice for Huntington disease",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000008887",
          publisher: "Neurology (American Academy of Neurology)",
          year: 2020,
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["symptoms", "motor", "gait", "balance", "falls"],
    },
    {
      id: "sym-dysarthria-dysphagia",
      title: "Speech (dysarthria) and swallowing (dysphagia)",
      summary:
        "HD progressively impairs speech (dysarthria — slurred, effortful, poorly articulated) and swallowing (dysphagia). Dysphagia is dangerous: choking and aspiration of food or liquid into the lungs lead to aspiration pneumonia, a leading cause of death in HD, making swallowing assessment and management critical.",
      detail:
        "As HD affects the muscles of the mouth, tongue, throat, and breathing, communication and eating become harder. Dysarthria — slurred, slow, imprecise, or explosive speech from impaired motor control — worsens over time and can eventually make speech very difficult to understand, though comprehension and the wish to communicate often remain, so speech therapy and communication aids matter. Dysphagia (difficulty swallowing) is especially important because it is dangerous: incoordination of swallowing, chorea, impulsive fast eating, and weak cough lead to choking and to aspiration — food, liquid, or saliva entering the airway and lungs. Aspiration causes pneumonia, which is the leading cause of death in HD. Signs include coughing or throat-clearing with meals, wet or gurgly voice, prolonged eating, weight loss, and recurrent chest infections. Management includes formal swallow evaluation by a speech-language pathologist, modified food and liquid textures, safe-swallow strategies and pacing, upright positioning, and, when swallowing becomes unsafe or intake inadequate, discussion of a feeding tube (PEG) as part of broader care and advance planning.",
      sources: [
        {
          label: "Aspiration pneumonia and death in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3269785/",
          publisher: "PLoS Currents / PMC (NIH)",
          year: 2012,
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["symptoms", "motor", "dysarthria", "dysphagia", "aspiration", "speech"],
      caution:
        "Swallowing problems are a safety issue — a leading cause of death in HD is aspiration pneumonia. Coughing/choking with meals warrants a professional swallow evaluation.",
    },
    {
      id: "sym-cognitive-executive",
      title: "Cognitive change: executive dysfunction and slowing",
      summary:
        "HD's cognitive decline typically starts with 'executive' problems — slowed thinking, trouble planning, organizing, multitasking, focusing, and switching tasks — plus reduced mental flexibility and impaired judgment. Memory for facts is relatively spared early; retrieval and processing speed are more affected.",
      detail:
        "Cognitive impairment is a core, near-universal part of HD and often begins before or around motor onset. Its pattern is 'subcortical/executive' rather than the amnestic memory loss of Alzheimer's: people experience slowed information processing, difficulty with planning, organizing, sequencing, and multitasking, reduced cognitive flexibility (trouble shifting between tasks or ideas), impaired attention and concentration, and difficulty with judgment and decision-making. Memory is affected more at the level of retrieval and learning efficiency than storage, so recognition and cueing help, and factual memory is relatively preserved until later. Reduced 'cognitive estimation,' impaired recognition of emotions in others, impulsivity, and lack of insight (anosognosia — reduced awareness of one's own deficits) are common and have real consequences for work, driving, finances, relationships, and safety, sometimes before the person or family attributes them to HD. Because insight can be limited, families often notice changes the person does not. Cognitive symptoms are a major driver of loss of independence, and accommodations — structure, routine, written reminders, simplified choices, and reducing time pressure — can help considerably.",
      sources: [
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
        {
          label: "Huntington's disease: a clinical review",
          url: "https://ojrd.biomedcentral.com/articles/10.1186/1750-1172-5-40",
          publisher: "Orphanet Journal of Rare Diseases (Roos)",
          year: 2010,
        },
      ],
      tags: ["symptoms", "cognitive", "executive-dysfunction", "processing-speed", "anosognosia"],
    },
    {
      id: "sym-dementia-progression",
      title: "Progression to HD dementia",
      summary:
        "Over years, HD's cognitive decline deepens into dementia — global impairment of thinking that, combined with motor and psychiatric symptoms, erodes the ability to work, manage daily life, and eventually communicate. Unlike Alzheimer's, it remains 'subcortical,' with relatively preserved recognition but severe slowing and dysexecutive features.",
      detail:
        "As HD advances, the early executive and processing-speed deficits broaden into a dementia — a progressive, global decline in cognition severe enough to impair independent function. Thinking becomes markedly slowed; planning, problem-solving, and abstract reasoning fail; attention and working memory worsen; and the person needs increasing structure and supervision. The dementia of HD is characteristically 'subcortical': language (naming, vocabulary) and basic recognition memory are comparatively spared relative to the profound slowing, apathy, and executive failure, distinguishing it from the prominent amnesia and aphasia of Alzheimer's, though late in the disease impairment is severe across domains. Reduced insight (anosognosia) often persists, and apathy frequently deepens, which can be mistaken for depression. The cognitive decline interacts with motor and psychiatric symptoms — for example, impaired judgment plus impulsivity plus chorea heightens safety risks. Cognitive symptoms contribute heavily to the loss of capacity to work, drive, manage finances, and live independently, and shape decisions about supervision, decision-making capacity, and advance planning while the person can still participate.",
      sources: [
        {
          label: "Huntington's disease: a clinical review",
          url: "https://ojrd.biomedcentral.com/articles/10.1186/1750-1172-5-40",
          publisher: "Orphanet Journal of Rare Diseases (Roos)",
          year: 2010,
        },
        {
          label: "Huntington's Disease",
          url: "https://www.ninds.nih.gov/health-information/disorders/huntingtons-disease",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["symptoms", "cognitive", "dementia", "subcortical", "progression"],
    },
    {
      id: "sym-depression",
      title: "Depression and mood symptoms",
      summary:
        "Depression is the most common psychiatric symptom in HD, affecting a large share of people (estimates often span 30–70%), and can appear years before motor onset. It is partly a biological feature of the disease, not just a reaction to diagnosis — and it is treatable, so recognizing it matters greatly.",
      detail:
        "Psychiatric symptoms are intrinsic to HD, and depression is the most common, with prevalence estimates commonly cited between roughly 30% and 70% across the disease course — far above the general population. Crucially, depression in HD is not merely an understandable reaction to a grim diagnosis (though that reaction is real too); it also arises from the disease's effects on brain circuits and can appear in the premanifest/prodromal phase, sometimes years before motor signs. Features include low mood, loss of interest, hopelessness, sleep and appetite disturbance, fatigue, guilt, and — importantly — suicidal thoughts (see the dedicated suicide-risk entry). Apathy (see the irritability/apathy entry) can coexist with or be mistaken for depression but is distinct. The vital practical point is that depression in HD is treatable: antidepressants (commonly SSRIs), psychotherapy, exercise, and psychosocial support can substantially help, and treating it improves quality of life, function, and safety. Because insight may be limited and symptoms attributed to 'just HD,' active screening for depression at every stage is part of good care.",
      sources: [
        {
          label: "Psychiatric symptoms in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9528255/",
          publisher: "Journal of Neurology / PMC (NIH)",
          year: 2022,
        },
        {
          label:
            "Clinical Correlates of Depression and Suicidality in Huntington Disease (Enroll-HD)",
          url: "https://pubmed.ncbi.nlm.nih.gov/35486527/",
          publisher: "Neurology (Enroll-HD analysis)",
          year: 2022,
        },
      ],
      tags: ["symptoms", "psychiatric", "depression", "mood", "treatable"],
    },
    {
      id: "sym-suicide-risk",
      title: "Elevated suicide risk — a critical safety concern",
      summary:
        "Suicide risk is substantially elevated in HD — studies estimate roughly a two- to several-fold increase, and suicide is among the leading causes of death in HD. Suicidal ideation is common (around 1 in 5 in some cohorts). Risk peaks at key transitions, including receiving an at-risk/positive result and the early symptomatic stage.",
      detail:
        "This is one of the most important safety facts about HD: the risk of suicide is markedly higher than in the general population — studies estimate roughly a twofold to several-fold increase, and suicide ranks among the leading causes of death in HD (after pneumonia and other causes). Suicidal ideation is common: in a large Huntington Study Group cohort about 19% endorsed current suicidal ideation, and high proportions report ideation or attempts over the illness. Risk is not constant; it concentrates around critical transition points — notably the period around predictive testing and learning one is a carrier, the time approaching and at the transition to manifest (symptomatic) disease, and the stage when independence and functioning are being lost. Major risk factors include depression, anxiety, irritability/aggression, impulsivity, prior attempts, and the impaired judgment and disinhibition that HD itself can cause. The actionable message: suicidality in HD must be asked about directly and repeatedly, taken seriously, and treated — with mental-health care, treatment of depression, reducing access to means, support, and crisis resources. It is a treatable, not inevitable, risk. (Crisis lines and safety resources are in the patient-care section.)",
      sources: [
        {
          label: "Critical Periods of Suicide Risk in Huntington's Disease",
          url: "https://psychiatryonline.org/doi/full/10.1176/appi.ajp.162.4.725",
          publisher: "American Journal of Psychiatry (Paulsen et al.)",
          year: 2005,
        },
        {
          label: "Risk Factors and Interventions for Suicide in Huntington's Disease — A Systematic Review",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11205005/",
          publisher: "Brain Sciences / PMC (NIH)",
          year: 2024,
        },
      ],
      tags: ["symptoms", "psychiatric", "suicide", "safety", "crisis"],
      caution:
        "Suicide risk in HD is elevated, especially around predictive testing, the onset of symptoms, and loss of independence. Suicidal thoughts are a medical emergency — seek immediate help (in the US, call or text 988). See the patient-care section for crisis resources.",
    },
    {
      id: "sym-irritability-aggression-apathy",
      title: "Irritability, aggression, and apathy",
      summary:
        "Irritability, short temper, impulsivity, and sometimes aggression are common in HD and can strain relationships; apathy — loss of motivation and initiative — is also very common and tends to worsen with the disease. Both stem partly from the brain changes of HD, and both can be managed.",
      detail:
        "Beyond depression, two behavioral changes profoundly affect daily life and caregivers. Irritability is frequent: a lowered threshold for frustration, short temper, impatience, and sometimes verbal or physical aggression or explosive outbursts, often worsened by impulsivity and reduced ability to self-regulate or read situations. These behaviors reflect HD's effects on the brain's control circuits, not willful cruelty, though that understanding does not make them easy to live with; identifying triggers (frustration, fatigue, overstimulation, unmet needs, communication difficulty), keeping routines, reducing demands, and, when needed, medications (such as SSRIs or, for severe aggression, antipsychotics/mood stabilizers) can help. Apathy — a loss of motivation, initiative, interest, and spontaneous activity — is among the most common and progressive neuropsychiatric features of HD, distinct from depression (the person may not feel sad but simply does not initiate). Apathy is easily misread as laziness or depression; recognizing it allows families to provide structure, prompts, and external motivation rather than blame, and to avoid over-treating it as depression. Both irritability and apathy are part of the illness and part of what care addresses.",
      sources: [
        {
          label: "Psychiatric symptoms in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9528255/",
          publisher: "Journal of Neurology / PMC (NIH)",
          year: 2022,
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["symptoms", "psychiatric", "irritability", "aggression", "apathy"],
    },
    {
      id: "sym-ocd-anxiety-psychosis",
      title: "Anxiety, obsessive-compulsive features, and psychosis",
      summary:
        "HD can bring anxiety, obsessive-compulsive symptoms and rigid 'perseverative' thinking (getting stuck on ideas or demands), and, less commonly, psychosis (delusions or hallucinations). These add to the psychiatric burden, respond to treatment, and can be challenging for families to understand and manage.",
      detail:
        "The psychiatric range of HD extends beyond depression, irritability, and apathy. Anxiety is common and can amplify other symptoms. Obsessive-compulsive and 'perseverative' features are characteristic: people may become fixated on particular thoughts, routines, demands, or grievances and have difficulty letting go or shifting focus (perseveration), which can manifest as repetitive questioning, rigidity about schedules, or escalating insistence — behaviors rooted in the disease's effect on frontal-striatal circuits rather than stubbornness. Psychosis — delusions (often paranoid) or hallucinations — is less common but does occur, more so in some presentations and stages, and can be frightening and destabilizing. These symptoms respond, in varying degrees, to treatment: SSRIs and other agents for anxiety and obsessive features, antipsychotics for psychosis or severe agitation (with care about motor and metabolic side effects), and behavioral strategies (avoiding confrontation over fixed ideas, offering structure and gentle redirection, reducing triggers). Recognizing perseveration and psychosis as disease features helps families respond with strategy and compassion rather than escalation, and prompts psychiatric input as part of the HD team.",
      sources: [
        {
          label: "Psychiatric symptoms in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9528255/",
          publisher: "Journal of Neurology / PMC (NIH)",
          year: 2022,
        },
        {
          label: "Huntington's disease: a clinical review",
          url: "https://ojrd.biomedcentral.com/articles/10.1186/1750-1172-5-40",
          publisher: "Orphanet Journal of Rare Diseases (Roos)",
          year: 2010,
        },
      ],
      tags: ["symptoms", "psychiatric", "anxiety", "ocd", "perseveration", "psychosis"],
    },
    {
      id: "sym-weight-loss-sleep-systemic",
      title: "Weight loss, sleep disturbance, and other systemic features",
      summary:
        "HD has body-wide effects: unintended weight loss is characteristic (and predicts faster decline), driven by high energy expenditure from movement, swallowing difficulty, and metabolic changes. Sleep and circadian disruption, autonomic symptoms, and a higher rate of some conditions also occur.",
      detail:
        "Although HD is a brain disease, it has prominent systemic effects. Unintended weight loss is a well-known feature: many people lose weight despite normal or even increased appetite and intake, because of the high energy cost of chorea, increased metabolic rate, swallowing difficulties that limit intake, and disease-related metabolic changes. Being underweight is associated with faster disease progression, which reverses the usual dietary advice — in HD, maintaining or gaining weight with a high-calorie diet is generally the goal (see the therapies section). Sleep and circadian rhythm disturbances are common — difficulty falling or staying asleep, fragmented sleep, and altered day–night patterns — and worsen mood, cognition, and daytime function. Autonomic symptoms (such as sweating or temperature dysregulation) and other features can occur. HD has also been associated with metabolic and endocrine changes and, in some studies, altered rates of certain conditions. These systemic aspects matter because they affect comfort, function, and survival, and because several — especially weight and sleep — are modifiable with attentive care (nutrition support, sleep hygiene and treatment of sleep problems, and management of contributing symptoms).",
      sources: [
        {
          label: "Nutrition and Huntington's Disease — A Review of Current Practice and Theory",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11739192/",
          publisher: "Journal of Huntington's Disease / PMC (NIH)",
          year: 2025,
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["symptoms", "systemic", "weight-loss", "sleep", "metabolism"],
    },
  ],
});
