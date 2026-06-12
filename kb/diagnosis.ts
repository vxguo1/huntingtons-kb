import { defineSection } from "./types.js";

/**
 * Diagnosis & staging — how HD is recognized and tracked. Clinical diagnosis
 * anchored in the family history and motor exam, definitive genetic
 * confirmation, the premanifest/prodromal phase and modern staging systems, the
 * UHDRS and Total Functional Capacity (TFC) scales, the CAP (CAG-Age Product)
 * score, imaging and fluid biomarkers, and the differential diagnosis when the
 * gene test is negative.
 *
 * Educational synthesis — diagnosis and staging belong with a neurologist and
 * HD team, not self-assessment.
 */
export const diagnosis = defineSection({
  id: "diagnosis",
  title: "Diagnosis & Staging",
  description:
    "How HD is diagnosed and monitored: clinical assessment plus definitive genetic confirmation, the premanifest/prodromal phase and modern staging, the UHDRS and Total Functional Capacity scales, the CAP (CAG-Age Product) score, imaging and fluid biomarkers, and the differential diagnosis of HD 'phenocopies'.",
  entries: [
    {
      id: "dx-clinical-diagnosis",
      title: "Clinical diagnosis: history, exam, and the role of motor signs",
      summary:
        "HD is recognized clinically from a suggestive family history plus characteristic motor, cognitive, and psychiatric features on examination. By long-standing convention, 'clinical onset' is dated to the emergence of unequivocal motor signs (especially chorea), though psychiatric and cognitive changes often come first.",
      detail:
        "Diagnosis begins with the clinical picture: a neurologist takes a detailed history (including family history across generations, which is pivotal but not always known or positive) and performs a neurological and mental-status examination looking for the characteristic combination of a movement disorder, cognitive change, and psychiatric symptoms. The motor examination is central — chorea, impaired voluntary movements, abnormal eye movements (slowed saccades are an early, sensitive sign), dystonia, and later bradykinesia and rigidity. Historically, the formal 'onset' or diagnosis of manifest HD has been tied to the appearance of unequivocal, otherwise-unexplained motor signs, captured by the examiner's 'diagnostic confidence' on the UHDRS, even though depression, irritability, apathy, or subtle cognitive decline frequently precede motor onset by years. This motor-anchored definition is clinically useful but increasingly seen as incomplete, since meaningful change happens earlier — which is why staging frameworks now formally recognize earlier phases. In someone with a known family history and classic features, the clinical diagnosis is often clear; genetic testing then confirms it.",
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
      tags: ["diagnosis", "clinical", "motor-onset", "examination"],
    },
    {
      id: "dx-genetic-confirmation",
      title: "Genetic confirmation: the definitive test",
      summary:
        "A genetic test counting CAG repeats in the HTT gene confirms or excludes HD with near-certainty. In a symptomatic person it confirms the diagnosis; the repeat number (≥36, with 36–39 reduced-penetrance) establishes HD and helps frame, but does not precisely predict, the course.",
      detail:
        "The diagnostic gold standard is the HTT CAG-repeat test, a blood test that directly measures the number of CAG repeats in each copy of the gene. In a person with symptoms, a result of 40 or more repeats confirms HD; 36–39 is in the reduced-penetrance range and is interpreted in clinical context; 27–35 is intermediate (does not cause HD in that person); 26 or fewer is normal. This test is highly accurate and has transformed diagnosis: it can confirm HD definitively, distinguish it from look-alike conditions, and (in the predictive setting, with counseling) identify carriers before symptoms. The repeat number carries prognostic information — longer repeats tend to mean earlier onset — but is a statistical, not individual, predictor, so clinicians are careful not to over-read a specific number as a precise forecast of timing or severity. In a symptomatic patient, testing is done with appropriate consent and counseling, recognizing that confirming HD also reveals genetic information relevant to relatives.",
      sources: [
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
        {
          label: "Huntington's disease (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/huntingtons-disease/",
          publisher: "NIH / National Library of Medicine",
        },
      ],
      tags: ["diagnosis", "genetic-testing", "cag-repeat", "confirmation"],
    },
    {
      id: "dx-premanifest-prodromal",
      title: "Premanifest and prodromal HD, and modern staging",
      summary:
        "Gene carriers spend years in a 'premanifest' phase before functional symptoms. Subtle changes can appear in a 'prodromal' window beforehand. New frameworks like the Huntington's Disease Integrated Staging System (HD-ISS) define biological stages from gene-positive at birth onward, important for prevention trials.",
      detail:
        "Because HD can be identified genetically long before symptoms, the disease is increasingly conceptualized as a continuum that begins at conception (with the inherited gene) and progresses through measurable biological and clinical stages. 'Premanifest' describes gene carriers without diagnostic motor signs or functional impairment; within that, a 'prodromal' phase in the years before motor onset can show subtle, often non-specific changes in cognition, mood, or fine motor control and early brain changes on imaging. To support research — especially trials aimed at intervening before damage accrues — the field developed the Huntington's Disease Integrated Staging System (HD-ISS, 2022), which defines four stages (from Stage 0, gene-expansion carriers without detectable pathology, through stages marked by biomarker changes, then clinical signs, then functional decline) using objective biomarker and clinical 'landmarks' rather than motor onset alone. This biological staging reframes 'when HD begins,' highlights the long window for potential early treatment, and standardizes how trials enroll and measure people across the disease course.",
      sources: [
        {
          label:
            "A biological classification of Huntington's disease: the Integrated Staging System (HD-ISS)",
          url: "https://pubmed.ncbi.nlm.nih.gov/35716693/",
          publisher: "The Lancet Neurology (Tabrizi et al.)",
          year: 2022,
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["diagnosis", "premanifest", "prodromal", "hd-iss", "staging"],
    },
    {
      id: "dx-uhdrs",
      title: "The Unified Huntington's Disease Rating Scale (UHDRS)",
      summary:
        "The UHDRS is the standard clinical instrument for HD. It assesses several domains — a motor score (Total Motor Score, including chorea), cognition, behavior, and functional capacity (TFC and functional/independence scales) — and is used in clinics and trials to characterize and track the disease.",
      detail:
        "The Unified Huntington's Disease Rating Scale (UHDRS), developed by the Huntington Study Group, is the workhorse for measuring HD in both clinical care and research. It bundles several components: the Total Motor Score (TMS), a detailed examiner rating of chorea, dystonia, bradykinesia, eye movements, gait, balance, and other motor features (and including the 'diagnostic confidence' rating used to define motor onset); cognitive tests (such as verbal fluency, the Symbol Digit Modalities Test, and the Stroop test) sensitive to HD's executive and processing-speed deficits; a behavioral assessment of psychiatric symptoms like depression, irritability, apathy, and obsessions; and functional assessments — the Total Functional Capacity (TFC), a Functional Assessment, and an Independence Scale — that capture real-world ability to work, manage finances, and handle daily activities. A composite measure (the cUHDRS) combines motor, cognitive, and functional elements and is used as a sensitive trial endpoint. The UHDRS gives clinicians and researchers a common language for severity and change over time.",
      sources: [
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
        {
          label:
            "Factors Influencing the Total Functional Capacity Score as a Critical Endpoint in Huntington's Disease Research",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10741795/",
          publisher: "Biomedicines / PMC (NIH)",
          year: 2023,
        },
      ],
      tags: ["diagnosis", "uhdrs", "total-motor-score", "cuhdrs", "assessment"],
    },
    {
      id: "dx-tfc-staging",
      title: "Total Functional Capacity (TFC) and clinical stages",
      summary:
        "The TFC scale (13 down to 0) rates function across work, finances, domestic chores, daily-living activities, and care level. It maps onto five clinical stages (early to late) and is a key way HD severity is described and a common endpoint in trials, declining roughly steadily over the disease course.",
      detail:
        "Total Functional Capacity (TFC), part of the UHDRS, summarizes how much independent function a person retains, scored from 13 (fully functional) down to 0 (total dependence) across five domains: occupation, ability to handle finances, domestic chores, activities of daily living, and level of care required. TFC underpins the classic five-stage description of HD (Shoulson–Fahn): Stage I (early, TFC ~11–13, fully functional, working), Stage II (early-intermediate, ~7–10, working with difficulty, needs some help with finances/chores), Stage III (late-intermediate, ~3–6, can no longer work or manage finances, needs substantial help), Stage IV (early-advanced, ~1–2, dependent but can live at home with support), and Stage V (advanced, 0, requiring full nursing care). TFC declines at a fairly predictable average rate over years, which makes it valuable for staging, planning support, and serving as a clinical-trial endpoint — though its rate is influenced by CAG length and age, and an individual's trajectory varies. Clinicians use the stage to anticipate needs and tailor care.",
      sources: [
        {
          label:
            "Factors Influencing the Total Functional Capacity Score as a Critical Endpoint in Huntington's Disease Research",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10741795/",
          publisher: "Biomedicines / PMC (NIH)",
          year: 2023,
        },
        {
          label: "Huntington's disease: a clinical review",
          url: "https://ojrd.biomedcentral.com/articles/10.1186/1750-1172-5-40",
          publisher: "Orphanet Journal of Rare Diseases (Roos)",
          year: 2010,
        },
      ],
      tags: ["diagnosis", "tfc", "staging", "function", "shoulson-fahn"],
    },
    {
      id: "dx-cap-score",
      title: "The CAP score — combining CAG length and age",
      summary:
        "The CAG-Age Product (CAP) score combines a person's CAG repeat length and current age into a single index of cumulative 'exposure' to mutant huntingtin. It estimates how far along the disease process someone is and helps predict time to onset — widely used in research to stratify and compare participants.",
      detail:
        "Because both how long the CAG repeat is and how long the body has lived with it matter, researchers combine them into the CAG-Age Product (CAP) score. The idea, rooted in work by Penney and colleagues (1997) showing that age × (CAG − constant) predicts striatal pathology, and formalized as the CAP score by Zhang and colleagues (2011), is that cumulative exposure to mutant huntingtin — roughly proportional to age multiplied by how far the repeat exceeds a threshold — drives both onset and progression. A typical formulation is CAP = age × (CAG − L) / K, with standard centering and scaling constants chosen so that a CAP near 100 corresponds approximately to expected disease onset. Higher CAP means greater accumulated burden and, on average, being closer to or further into manifest disease. CAP is widely used in HD research to estimate time to diagnosis, to stratify premanifest participants by how 'close' they are to onset, and to compare individuals of different ages and repeat lengths on a common scale. It is a population/research tool, not a precise personal countdown.",
      sources: [
        {
          label:
            "Indexing Disease Progression at Study Entry with Individuals At-Risk for Huntington Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3174494/",
          publisher: "American Journal of Medical Genetics / PMC (Zhang et al.)",
          year: 2011,
        },
        {
          label: "Standardizing the CAP Score in Huntington's Disease by Predicting Age-at-Onset",
          url: "https://journals.sagepub.com/doi/abs/10.3233/JHD-210475",
          publisher: "Journal of Huntington's Disease",
          year: 2022,
        },
      ],
      tags: ["diagnosis", "cap-score", "cag-age-product", "prognosis", "research-tool"],
    },
    {
      id: "dx-imaging-fluid-biomarkers",
      title: "Imaging and fluid biomarkers",
      summary:
        "HD diagnosis is genetic, but biomarkers help track it. MRI shows caudate/striatal atrophy, often before motor onset. Neurofilament light (NfL) in blood and CSF rises early and tracks neurodegeneration, and mutant huntingtin can be measured in CSF — tools increasingly used in trials and prognosis.",
      detail:
        "Although HD does not need imaging or biomarkers to be diagnosed (the gene test is definitive), these measures are central to staging, prognosis, and research. Structural MRI reveals the hallmark atrophy of the caudate and putamen — striatal volume loss is detectable even years before clinical motor onset and progresses with disease, making volumetric MRI a sensitive marker of neurodegeneration. Among fluid biomarkers, neurofilament light chain (NfL) — a protein released when neurons are damaged — measured in cerebrospinal fluid and, conveniently, in blood plasma, is elevated in HD gene carriers, rises around and before onset, correlates with brain atrophy and clinical measures, and can predict progression and onset; it has become a leading biomarker for monitoring disease and gauging whether experimental treatments are affecting neurodegeneration. Mutant huntingtin protein itself can be measured in CSF and serves as a target-engagement biomarker for huntingtin-lowering drugs. These tools (developed largely through natural-history studies such as TRACK-HD, PREDICT-HD, and Enroll-HD) are reshaping how HD is tracked and how trials read out, even though they are not part of routine diagnosis.",
      sources: [
        {
          label:
            "Neurofilament light protein in blood as a potential biomarker of neurodegeneration in Huntington's disease",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5507767/",
          publisher: "The Lancet Neurology / PMC (Byrne et al.)",
          year: 2017,
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["diagnosis", "biomarkers", "mri", "neurofilament", "nfl", "caudate-atrophy"],
    },
    {
      id: "dx-differential",
      title: "Differential diagnosis and HD 'phenocopies'",
      summary:
        "A few percent of people with an HD-like picture test negative for the HTT expansion — these 'HD phenocopies' include other genetic conditions (e.g., HDL2, C9orf72, SCA17, neuroferritinopathy) and acquired causes of chorea. A negative HTT test in a suspicious case prompts a careful search for these mimics.",
      detail:
        "When someone has features suggestive of HD but the HTT CAG test is negative, the case is called an HD 'phenocopy,' and a structured differential diagnosis follows. Inherited phenocopies — each individually rare — include Huntington's disease-like 2 (HDL2, a JPH3 repeat expansion seen mainly in people of African ancestry), C9orf72 expansions (more typically ALS/FTD but occasionally HD-like), spinocerebellar ataxia type 17 (SCA17/HDL4), neuroferritinopathy and other neurodegeneration-with-brain-iron-accumulation disorders, dentatorubral-pallidoluysian atrophy (DRPLA), Wilson disease, and others. Acquired causes of chorea must also be considered, such as autoimmune/paraneoplastic chorea, Sydenham chorea, thyroid disease, certain drugs, and structural or metabolic causes. The clinical context — ancestry, family pattern, associated features, and tempo — guides which mimics to test for. Identifying the correct diagnosis matters for prognosis, for some treatable conditions (e.g., Wilson disease), and for accurate counseling of the family. Most chorea with a positive family history and classic features, however, is HD, confirmed by the gene test.",
      sources: [
        {
          label:
            "The differential diagnosis of Huntington's disease-like syndromes: 'red flags' for the clinician",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3646286/",
          publisher: "Journal of Neurology, Neurosurgery & Psychiatry / PMC (NIH)",
          year: 2014,
        },
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
      ],
      tags: ["diagnosis", "differential", "phenocopy", "hdl2", "chorea-mimics"],
    },
  ],
});
