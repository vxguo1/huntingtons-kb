import { defineSection } from "./types.js";

/**
 * Treatment (medications) — symptomatic only. There is no approved
 * disease-modifying drug for HD; medications treat individual symptoms. Covers
 * the VMAT2 inhibitors for chorea (tetrabenazine, deutetrabenazine, and the
 * 2023 HD-chorea approval of valbenazine), antipsychotics, antidepressants and
 * mood treatment, drugs for irritability/aggression/psychosis, and other
 * symptomatic medicines — plus the nutrition/weight angle.
 *
 * Educational synthesis. Every drug choice, dose, and combination here belongs
 * with the prescriber and HD team; several carry important warnings (including
 * for depression/suicidality) noted in the entries.
 */
export const medications = defineSection({
  id: "medications",
  title: "Treatment — Medications",
  description:
    "Symptomatic drug treatment of HD (there is no disease-modifying drug yet): VMAT2 inhibitors for chorea (tetrabenazine, deutetrabenazine, and valbenazine — FDA-approved for HD chorea in 2023), antipsychotics, antidepressants and mood treatment, medications for irritability/aggression/psychosis, other symptomatic drugs, and the weight/nutrition angle.",
  entries: [
    {
      id: "med-symptomatic-only",
      title: "The honest frame: symptomatic, not disease-modifying",
      summary:
        "No medication slows or stops HD; all approved drug treatment is symptomatic. The goals are to reduce troublesome chorea, treat depression and other psychiatric symptoms, and ease specific problems — improving comfort and function while disease-modifying therapies remain in research.",
      detail:
        "It is essential to be clear: as of 2026 there is no approved drug that modifies the course of HD — nothing yet proven to slow, halt, or reverse the neurodegeneration. Drug treatment is entirely symptomatic, aimed at the problems that most affect a given person at a given time. That said, symptomatic treatment is genuinely valuable: medications can reduce disabling or distressing chorea, treat depression and anxiety (improving quality of life and safety), calm irritability or psychosis, and address problems like sleep disturbance. Treatment is individualized and dynamic — symptoms and priorities change across the disease, drugs are chosen and dosed to balance benefit against side effects (some chorea drugs can worsen depression, sedation, or parkinsonism), and 'less is more' often applies, since polypharmacy and side effects are real risks in a vulnerable brain. Many symptoms are treated with medications used off-label, guided by HD-specific evidence and experience. The disease-modifying hopes — huntingtin-lowering and related strategies — are covered in the research and experimental sections; here the focus is what can help symptoms today.",
      sources: [
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
        {
          label: "Huntington's Disease",
          url: "https://www.ninds.nih.gov/health-information/disorders/huntingtons-disease",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["treatment", "symptomatic", "overview"],
    },
    {
      id: "med-tetrabenazine",
      title: "Tetrabenazine (Xenazine) — the first HD-approved drug",
      summary:
        "Tetrabenazine, a VMAT2 inhibitor that reduces dopamine signaling, became the first FDA-approved treatment for HD chorea in 2008 (based on the TETRA-HD trial). It effectively reduces chorea but requires careful dosing and carries warnings for depression and suicidality, plus risks of parkinsonism, sedation, and akathisia.",
      detail:
        "Tetrabenazine (brand name Xenazine) was the first drug approved by the FDA specifically for a symptom of HD — chorea — in 2008, following the TETRA-HD randomized trial showing it significantly reduced chorea versus placebo. It works by inhibiting the vesicular monoamine transporter 2 (VMAT2), depleting dopamine (and other monoamines) at nerve terminals, which dampens the excess movement. It can meaningfully reduce chorea, but has notable drawbacks: it requires gradual dose titration and frequent dosing (short half-life), and its monoamine-depleting action can cause or worsen depression and suicidality — carrying an FDA boxed warning — as well as parkinsonism (slowness, rigidity), sedation, akathisia (restlessness), and, rarely, neuroleptic-malignant-syndrome-like reactions. It is generally avoided or used cautiously in people with active depression or suicidality. Its metabolism varies with the CYP2D6 enzyme, affecting dosing. Tetrabenazine remains effective and useful, but its side-effect profile and dosing burden are part of why the newer agents deutetrabenazine and valbenazine were developed.",
      sources: [
        {
          label:
            "Tetrabenazine as antichorea therapy in Huntington disease: a randomized controlled trial (TETRA-HD)",
          url: "https://pubmed.ncbi.nlm.nih.gov/16476934/",
          publisher: "Neurology (Huntington Study Group)",
          year: 2006,
        },
        {
          label:
            "Evidence-based guideline: Pharmacologic treatment of chorea in Huntington disease",
          url: "https://pubmed.ncbi.nlm.nih.gov/22815556/",
          publisher: "Neurology (American Academy of Neurology)",
          year: 2012,
        },
      ],
      tags: ["treatment", "chorea", "tetrabenazine", "vmat2", "xenazine"],
      caution:
        "Tetrabenazine can cause or worsen depression and suicidality (FDA boxed warning) and can cause parkinsonism and sedation — it is used cautiously, with monitoring, and often avoided in active depression.",
    },
    {
      id: "med-deutetrabenazine",
      title: "Deutetrabenazine (Austedo)",
      summary:
        "Deutetrabenazine (Austedo), FDA-approved for HD chorea in 2017 (First-HD trial), is a 'deuterated' version of tetrabenazine. The deuterium slows its breakdown, allowing less frequent dosing, steadier levels, and generally better tolerability, while sharing the VMAT2 mechanism and class warnings for depression/suicidality.",
      detail:
        "Deutetrabenazine (brand name Austedo) was approved by the FDA for chorea associated with HD in 2017, based on the First-HD randomized trial demonstrating reduced chorea versus placebo. It is a chemically modified ('deuterated') form of tetrabenazine: substituting deuterium for hydrogen at key positions slows the drug's metabolism, giving a longer, steadier presence in the body. The practical advantages are twice-daily (rather than three-times-daily) dosing, smoother drug levels, and in general somewhat better tolerability than tetrabenazine, with potentially less peak-related sedation or parkinsonism — though head-to-head superiority is inferred rather than from large direct comparisons. It shares the VMAT2-inhibitor mechanism and the class concerns: it carries the boxed warning for depression and suicidality in HD and can cause sedation, parkinsonism, akathisia, and fatigue, so it is used with similar caution and monitoring, and avoided or used carefully in active depression/suicidality. A later extended-release formulation simplified dosing further. Deutetrabenazine is a mainstay option for HD chorea when pharmacologic treatment is warranted.",
      sources: [
        {
          label:
            "Effect of Deutetrabenazine on Chorea Among Patients With Huntington Disease (First-HD)",
          url: "https://pubmed.ncbi.nlm.nih.gov/27380342/",
          publisher: "JAMA (Huntington Study Group)",
          year: 2016,
        },
        {
          label:
            "Teva Announces FDA Approval of AUSTEDO (deutetrabenazine) Tablets for Chorea Associated With Huntington's Disease",
          url: "https://www.tevapharm.com/news-and-media/latest-news/teva-announces-fda-approval-of-austedo-deutetrabenazine-tablets-for-the-treatment-of-chorea-associated/",
          publisher: "Teva Pharmaceuticals",
          year: 2017,
        },
      ],
      tags: ["treatment", "chorea", "deutetrabenazine", "vmat2", "austedo"],
      caution:
        "Like tetrabenazine, deutetrabenazine carries an FDA boxed warning for depression and suicidality in HD and can cause parkinsonism/sedation — monitoring and caution in active depression apply.",
    },
    {
      id: "med-valbenazine",
      title: "Valbenazine (Ingrezza) — HD chorea approval in 2023",
      summary:
        "Valbenazine (Ingrezza), already used for tardive dyskinesia, was FDA-approved for HD chorea in August 2023 (KINECT-HD trial). Also a VMAT2 inhibitor, it offers once-daily dosing without complex titration and significantly reduced chorea, expanding the options for treating HD chorea.",
      detail:
        "Valbenazine (brand name Ingrezza) became, in August 2023, the third VMAT2 inhibitor and the most recent FDA-approved option for chorea associated with HD. Its approval rested on the pivotal Phase 3 KINECT-HD trial (about 128 participants), in which valbenazine significantly reduced chorea (measured by the UHDRS Total Maximal Chorea score) versus placebo, with improvement seen within the first weeks; an open-label extension (KINECT-HD2) supported longer-term use. Valbenazine, already approved for tardive dyskinesia, is taken once daily and — unlike tetrabenazine — generally does not require the same complex up-titration, simplifying use. As a VMAT2 inhibitor it shares the class's mechanism and cautions, including effects on mood (the labeling addresses depression and suicidality), sedation/somnolence, and parkinsonian effects, so monitoring is still needed. Its arrival gives clinicians and patients another effective, convenient choice for HD chorea, and the availability of three agents allows tailoring to an individual's tolerability, dosing preferences, and other medications.",
      sources: [
        {
          label:
            "Neurocrine Biosciences Announces FDA Approval of INGREZZA (valbenazine) for Chorea Associated With Huntington's Disease",
          url: "https://www.prnewswire.com/news-releases/neurocrine-biosciences-announces-fda-approval-of-ingrezza-valbenazine-capsules-for-the-treatment-of-chorea-associated-with-huntingtons-disease-301904823.html",
          publisher: "Neurocrine Biosciences (PR Newswire)",
          year: 2023,
        },
        {
          label: "Drug to treat movement symptoms of HD approved by FDA",
          url: "https://en.hdbuzz.net/348/",
          publisher: "HDBuzz",
          year: 2023,
        },
      ],
      tags: ["treatment", "chorea", "valbenazine", "vmat2", "ingrezza", "kinect-hd"],
      caution:
        "Valbenazine is a VMAT2 inhibitor; its labeling addresses mood effects including depression/suicidality and it can cause somnolence and parkinsonism — use with clinical monitoring.",
    },
    {
      id: "med-antipsychotics-chorea",
      title: "Antipsychotics for chorea and behavior",
      summary:
        "Dopamine-blocking antipsychotics (e.g., olanzapine, risperidone, haloperidol, tiapride) are widely used — off-label — to reduce chorea, and have the advantage of simultaneously treating irritability, aggression, or psychosis. They carry their own risks (sedation, metabolic effects, parkinsonism, tardive dyskinesia).",
      detail:
        "Besides VMAT2 inhibitors, dopamine-receptor-blocking antipsychotics (neuroleptics) are a long-standing, commonly used treatment for HD chorea, generally off-label. They are especially useful when a person has both chorea and behavioral or psychiatric symptoms, since a single agent can address several problems: for example, olanzapine or risperidone can reduce chorea while helping irritability, agitation, or psychosis, and may aid appetite/weight (olanzapine) — a sometimes-welcome effect in HD's weight loss. Other agents used include haloperidol, quetiapine, aripiprazole, and (where available) tiapride and sulpiride. The trade-offs are real: antipsychotics can cause sedation, parkinsonism (worsening bradykinesia/rigidity, a particular concern as HD itself shifts toward rigidity), weight gain and metabolic effects, and — with long-term dopamine blockade — tardive dyskinesia, plus rare serious reactions. Choice is individualized to the symptom mix and side-effect profile, often favoring agents that also treat a coexisting psychiatric symptom. The evidence base is limited and guideline recommendations are cautious, but antipsychotics remain a practical mainstay, particularly for combined chorea-plus-behavioral problems.",
      sources: [
        {
          label:
            "Evidence-based guideline: Pharmacologic treatment of chorea in Huntington disease",
          url: "https://pubmed.ncbi.nlm.nih.gov/22815556/",
          publisher: "Neurology (American Academy of Neurology)",
          year: 2012,
        },
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
      ],
      tags: ["treatment", "chorea", "antipsychotics", "olanzapine", "risperidone", "behavior"],
    },
    {
      id: "med-antidepressants-mood",
      title: "Antidepressants for depression, anxiety, irritability, and OCD",
      summary:
        "SSRIs (and sometimes SNRIs or mirtazapine) are first-line for HD depression and are also used for anxiety, irritability, and obsessive-compulsive symptoms. Treating depression is one of the most important interventions in HD given the elevated suicide risk — and it is effective.",
      detail:
        "Because depression and related psychiatric symptoms are common, treatable, and tied to HD's elevated suicide risk, antidepressants are among the most valuable medications in HD care. Selective serotonin reuptake inhibitors (SSRIs) such as sertraline, citalopram/escitalopram, or fluoxetine are generally first-line for depression and are also used for anxiety, irritability/aggression, and obsessive-compulsive or perseverative symptoms, which often respond to serotonergic treatment. SNRIs (e.g., venlafaxine, duloxetine) and mirtazapine (which can also aid sleep and appetite/weight — useful in HD) are alternatives or adjuncts. Treatment of depression should be active and monitored, especially given suicide risk, and combined with psychotherapy and psychosocial support where possible. Practical considerations include starting low and titrating, watching for activation or worsening of suicidal thoughts early in treatment (as in any depression care), and drug interactions and side effects. Because depression in HD is partly biological and may not lift on its own, and because untreated depression worsens function and safety, recognizing and treating it is a cornerstone of management at every stage.",
      sources: [
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
        {
          label: "Psychiatric symptoms in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9528255/",
          publisher: "Journal of Neurology / PMC (NIH)",
          year: 2022,
        },
      ],
      tags: ["treatment", "psychiatric", "antidepressants", "ssri", "depression", "anxiety"],
    },
    {
      id: "med-aggression-psychosis-mood-stabilizers",
      title: "Treating severe irritability, aggression, and psychosis",
      summary:
        "When irritability or aggression is severe, or psychosis is present, treatment may add antipsychotics (e.g., risperidone, olanzapine, quetiapine) and sometimes mood stabilizers (e.g., valproate, carbamazepine). These are used carefully, alongside behavioral strategies and treatment of any underlying depression, pain, or unmet need.",
      detail:
        "Severe irritability, explosive aggression, and psychosis can endanger safety and relationships and are among the hardest symptoms for families. After first addressing contributors — depression, anxiety, pain, constipation, infection, sleep loss, environmental triggers, and communication frustration — and applying behavioral strategies, medications are layered as needed. SSRIs are often tried first for irritability/aggression; when insufficient or when there is significant aggression or psychosis, antipsychotics (such as risperidone, olanzapine, quetiapine, or aripiprazole) are used, with the dual benefit of also suppressing chorea but the costs of sedation, metabolic and parkinsonian effects, and tardive risk. Mood stabilizers/anticonvulsants such as valproate (which may also help if there is irritability with impulsivity) or carbamazepine are sometimes added for mood instability or aggression. Benzodiazepines may be used short-term for acute agitation or anxiety but carry sedation, fall, and dependence risks. The guiding principles are to treat reversible contributors first, use the fewest drugs at the lowest effective doses, monitor closely, and integrate psychiatric expertise — ideally within an HD multidisciplinary team.",
      sources: [
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
        {
          label: "Psychiatric symptoms in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9528255/",
          publisher: "Journal of Neurology / PMC (NIH)",
          year: 2022,
        },
      ],
      tags: ["treatment", "psychiatric", "aggression", "psychosis", "mood-stabilizers"],
    },
    {
      id: "med-other-symptomatic",
      title: "Other symptomatic medicines, and what to avoid overtreating",
      summary:
        "Targeted drugs help specific problems: clonazepam or muscle relaxants/botulinum toxin for dystonia and bruxism, agents for sleep, drugs for sialorrhea (drooling), and management of pain, constipation, and seizures (in juvenile HD). Equally important is avoiding overtreatment, since sedation and polypharmacy harm function.",
      detail:
        "Beyond chorea and mood, several HD problems have targeted treatments. Dystonia and painful muscle spasms may be eased with agents such as clonazepam, baclofen, or tizanidine, and focal dystonia or bruxism (teeth grinding) and sialorrhea may respond to botulinum toxin injections. Drooling (sialorrhea), from impaired swallowing, can be treated with anticholinergic measures or botulinum toxin, balanced against side effects. Sleep disturbance is addressed first with sleep hygiene and treating contributors, then, if needed, with cautious use of sleep-promoting agents (mirtazapine or others), avoiding heavy sedatives where possible. Pain, constipation (common and worsened by reduced mobility and some drugs), and weight loss are actively managed. In juvenile HD, seizures require antiseizure medication. A recurring theme is restraint: people with HD are sensitive to sedation, parkinsonism, and cognitive side effects, and polypharmacy can worsen falls, swallowing, and thinking — so clinicians regularly review whether each drug still helps, deprescribe when possible, and weigh symptom relief against functional cost. Nutrition (next section) and non-drug strategies often do as much good as medication.",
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
      tags: ["treatment", "symptomatic", "dystonia", "sialorrhea", "sleep", "deprescribing"],
    },
  ],
});
