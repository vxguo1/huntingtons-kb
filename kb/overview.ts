import { defineSection } from "./types.js";

/**
 * Overview — the plain-language orientation to Huntington's disease (HD): what
 * it is, the motor/cognitive/psychiatric triad, the single genetic cause, the
 * long course, what can and cannot be treated today, who it affects, and why it
 * is fundamentally a family disease. Deeper mechanism, genetics, diagnosis,
 * symptoms, and treatment each have their own section.
 *
 * Educational synthesis — not medical advice.
 */
export const overview = defineSection({
  id: "overview",
  title: "Overview & Pathophysiology",
  description:
    "A plain-language orientation to Huntington's disease — an inherited, progressive brain disorder caused by a single gene; the motor, cognitive, and psychiatric triad; its long multi-decade course; what is treatable (symptoms) and not yet (the disease itself); who it affects; and why it is inherently a family disease.",
  entries: [
    {
      id: "overview-what-is-hd",
      title: "What Huntington's disease is",
      summary:
        "Huntington's disease (HD) is a rare, inherited, progressive disorder in which nerve cells in the brain gradually break down. A single faulty gene causes it, and over years to decades it erodes movement, thinking, and emotional health. There is no cure yet, but symptoms can be treated.",
      detail:
        "Huntington's disease is a hereditary neurodegenerative disorder: a fault in one gene (HTT) causes specific brain cells — especially in a deep region called the striatum (caudate and putamen), and later the cerebral cortex — to deteriorate and die over time. It is sometimes described, vividly if loosely, as having features of ALS, Parkinson's, and Alzheimer's at once, because it combines a movement disorder, cognitive decline, and psychiatric symptoms in a single illness. HD is rare and uniformly progressive, typically beginning in mid-adulthood (most often between ages 30 and 50) and unfolding over roughly 15–20 years. Because the gene is autosomal dominant, each child of an affected parent has a 50% chance of inheriting it. There is currently no treatment that slows or stops the underlying disease, but many of its symptoms — chorea, depression, irritability, and others — can be eased, and good multidisciplinary care meaningfully improves quality of life. It is named after George Huntington, who described the inherited 'hereditary chorea' in 1872.",
      sources: [
        {
          label: "What is Huntington's Disease?",
          url: "https://hdsa.org/what-is-hd/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Huntington's Disease",
          url: "https://www.ninds.nih.gov/health-information/disorders/huntingtons-disease",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
        {
          label: "Huntington's disease: a clinical review",
          url: "https://ojrd.biomedcentral.com/articles/10.1186/1750-1172-5-40",
          publisher: "Orphanet Journal of Rare Diseases (Roos)",
          year: 2010,
        },
      ],
      tags: ["overview", "definition", "neurodegeneration"],
    },
    {
      id: "overview-triad-symptoms",
      title: "The triad: movement, thinking, and mood",
      summary:
        "HD affects three domains at once — MOTOR (chorea, abnormal movements, later rigidity and trouble walking, speaking, and swallowing), COGNITIVE (slowed thinking, poor planning, eventually dementia), and PSYCHIATRIC (depression, irritability, apathy, sometimes elevated suicide risk).",
      detail:
        "The hallmark of HD is that it strikes movement, cognition, and emotion together, in varying mixtures. Motor features classically begin with chorea — brief, irregular, involuntary 'dance-like' movements — and can include dystonia (sustained twisting postures), incoordination, and, as the disease advances, slowed and stiffened movement (bradykinesia/rigidity), unsteady gait and falls, and difficulty with speech (dysarthria) and swallowing (dysphagia). Cognitive change often starts subtly with slowed processing and problems in 'executive function' — planning, organizing, multitasking, and mental flexibility — and progresses toward a subcortical dementia, though memory of facts is relatively spared until later. Psychiatric symptoms are common and can precede the movement disorder by years: depression, irritability and aggression, apathy, anxiety, obsessive-compulsive features, and (less often) psychosis. Depression and suicidality deserve particular attention, as suicide risk is elevated in HD. The mix and timing differ from person to person and even between relatives carrying the same mutation.",
      sources: [
        {
          label: "Huntington's disease — Symptoms and causes",
          url: "https://www.mayoclinic.org/diseases-conditions/huntingtons-disease/symptoms-causes/syc-20356117",
          publisher: "Mayo Clinic",
        },
        {
          label: "What is Huntington's Disease?",
          url: "https://hdsa.org/what-is-hd/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["overview", "symptoms", "triad", "motor", "cognitive", "psychiatric"],
    },
    {
      id: "overview-genetic-cause",
      title: "One gene, one expanded repeat",
      summary:
        "HD is caused by an expanded 'CAG' repeat in the HTT gene on chromosome 4. Everyone has this gene; in HD, a short DNA sequence (C-A-G) is repeated too many times (about 36 or more), producing a harmful form of the huntingtin protein. Longer repeats generally mean earlier onset.",
      detail:
        "Unlike most diseases, HD has a single, well-defined genetic cause: an expansion of a 'CAG' trinucleotide repeat near the start of the HTT (huntingtin) gene on chromosome 4. Everyone carries HTT and makes the huntingtin protein, which is important for nerve-cell function; the problem in HD is repeat length. Most people have fewer than ~27 CAG repeats; 36 or more repeats causes HD (with a small 'reduced-penetrance' zone from 36–39). The expanded gene makes a mutant huntingtin protein with an abnormally long 'polyglutamine' stretch that misfolds, aggregates, and becomes toxic to neurons — a 'toxic gain of function.' Repeat length is the strongest predictor of when symptoms begin: longer repeats tend to cause earlier onset, and very large expansions can cause juvenile HD. This clean genetic definition is why a blood test can confirm the diagnosis and why much of today's most promising research aims to lower the mutant protein.",
      sources: [
        {
          label: "Huntington's disease (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/huntingtons-disease/",
          publisher: "NIH / National Library of Medicine",
        },
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
      ],
      tags: ["overview", "genetics", "htt", "cag-repeat"],
    },
    {
      id: "overview-disease-course",
      title: "A long course: premanifest, early, middle, and late",
      summary:
        "HD unfolds slowly. People who carry the gene have a 'premanifest' period (no functional symptoms, sometimes for decades), then a gradual onset of movement, thinking, and mood changes, progressing over roughly 15–20 years from diagnosis through early, middle, and late stages to full dependence.",
      detail:
        "HD has an unusually long arc. Gene carriers spend years — often decades — in a premanifest (or prodromal) phase before clear functional impairment, though subtle changes in mood, cognition, or movement may appear in the years just before formal onset. 'Onset' is conventionally dated to the emergence of unequivocal motor signs, typically in the 30s–50s. From there the illness is staged by how much independent function remains. In early stages people usually remain largely independent and working; in middle stages chorea, cognitive decline, and psychiatric symptoms increasingly affect work, driving, finances, and daily tasks, requiring more help; in late stages people become dependent for most care, with severe motor impairment (often shifting from chorea toward rigidity and immobility), difficulty speaking and swallowing, weight loss, and advanced cognitive decline. Median survival is on the order of 15–20 years after motor onset, though this varies widely. Pneumonia (often from swallowing problems) and other complications are common causes of death. Understanding the stage helps match support and planning to needs.",
      sources: [
        {
          label: "Huntington's disease: a clinical review",
          url: "https://ojrd.biomedcentral.com/articles/10.1186/1750-1172-5-40",
          publisher: "Orphanet Journal of Rare Diseases (Roos)",
          year: 2010,
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["overview", "stages", "progression", "premanifest", "prognosis"],
    },
    {
      id: "overview-no-cure-symptomatic-care",
      title: "No cure yet — but symptoms are treatable and care matters",
      summary:
        "There is no approved treatment that slows or stops HD. But this is not 'nothing can be done': medications can reduce chorea and treat depression, irritability, and other symptoms, and multidisciplinary care (neurology, psychiatry, PT/OT, speech, nutrition, social work) substantially improves daily life.",
      detail:
        "It is important to hold two truths together. First, as of 2026 no therapy has been proven to slow, stop, or reverse the underlying neurodegeneration of HD — disease-modifying treatment remains an active research goal, not an available reality, and several high-profile trials have failed or stalled. Second, HD is far from untreatable in the day-to-day sense: chorea can be reduced with VMAT2 inhibitors (tetrabenazine, deutetrabenazine, and valbenazine, the last FDA-approved for HD chorea in 2023) or other agents; depression, anxiety, irritability, obsessive features, and psychosis respond to standard psychiatric treatments; and a coordinated team — neurology, psychiatry, physical and occupational therapy, speech and swallowing therapy, dietetics, social work, genetic counseling, and palliative care — can manage symptoms, prevent complications, support the family, and protect quality of life across the whole course. Specialized HD clinics (such as HDSA Centers of Excellence) exist to provide exactly this kind of comprehensive care. Honest hope lies both in good symptomatic care now and in a genuinely active therapeutic pipeline.",
      sources: [
        {
          label: "HDSA Centers of Excellence",
          url: "https://hdsa.org/find-help/clinical-care-services/hdsa-centers-of-excellence/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Huntington's disease",
          url: "https://www.nhs.uk/conditions/huntingtons-disease/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["overview", "treatment", "symptomatic", "multidisciplinary"],
    },
    {
      id: "overview-who-it-affects",
      title: "Who Huntington's disease affects",
      summary:
        "HD affects roughly 5 per 100,000 people worldwide, and more (around 7–12 per 100,000) in populations of European descent. Onset is usually between 30 and 50, affecting men and women equally. Many more people are 'at risk' as untested relatives of those affected.",
      detail:
        "HD is uncommon. Pooled global prevalence is about 4.9 per 100,000 people, but it varies widely by ancestry: it is markedly more common in populations of European descent (commonly cited at roughly 7–12 per 100,000, higher in some regions) and much rarer in East Asian, African, and some other populations — differences linked partly to genetic background (HTT haplotypes). Onset most often falls between ages 30 and 50, but ranges from childhood (juvenile HD) to old age. Men and women are affected equally, consistent with the gene being on a non-sex chromosome. Beyond those diagnosed, every affected person typically has relatives — children, siblings, parents — who are 'at risk' of having inherited the gene, so the population touched by HD is several times larger than prevalence figures suggest. These numbers frame HD as a rare disease that nonetheless casts a wide shadow across families and generations.",
      sources: [
        {
          label:
            "Prevalence and Incidence of Huntington's Disease: An Updated Systematic Review and Meta-Analysis",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10086981/",
          publisher: "Movement Disorders / PMC (NIH)",
          year: 2023,
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["overview", "epidemiology", "prevalence", "demographics"],
    },
    {
      id: "overview-family-disease",
      title: "A family disease across generations",
      summary:
        "Because HD is autosomal dominant, it runs in families: each child of an affected parent has a 50% chance of inheriting it, and carriers will almost always develop it if they live long enough. This shapes everything — the option of predictive genetic testing, family planning, and decades of shared caregiving.",
      detail:
        "More than almost any other illness, HD is a family condition. Its autosomal dominant inheritance means each child of a parent who carries a full-penetrance expansion has a 50% chance of inheriting it, and an inherited full-penetrance gene leads, given a normal lifespan, to the disease — so a positive family history carries profound weight. This reality creates dimensions of HD that go beyond the patient: adult children and siblings live with being 'at risk' and may face the hard, personal choice of whether to have predictive genetic testing; couples weigh reproductive options such as prenatal testing or preimplantation genetic diagnosis (PGD); and families often care for more than one affected relative across decades, sometimes while themselves at risk. The genetic transparency of HD — a single, testable gene — makes these decisions possible but also heavy. Good HD care therefore extends to genetic counseling, psychological support, and the whole family, not only the individual currently affected. This family dimension recurs throughout the genetics, caregiving, and patient-care sections.",
      sources: [
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
        {
          label: "What is Huntington's Disease?",
          url: "https://hdsa.org/what-is-hd/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["overview", "inheritance", "family", "autosomal-dominant", "at-risk"],
    },
  ],
});
