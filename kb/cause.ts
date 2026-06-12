import { defineSection } from "./types.js";

/**
 * Cause & neurobiology — what drives HD at the level of the gene, the protein,
 * and the brain. The HTT CAG-repeat expansion and its inheritance; the
 * penetrance ranges; repeat instability, anticipation, and the paternal bias;
 * mutant huntingtin's toxic gain (and partial loss) of function; the selective
 * vulnerability of the striatum and cortex; the converging molecular
 * mechanisms; juvenile and late-onset extremes; genetic modifiers; and
 * epidemiology.
 *
 * Educational synthesis. HD has one necessary and sufficient cause — the
 * expanded HTT repeat — but the downstream biology is complex and still being
 * worked out.
 */
export const cause = defineSection({
  id: "cause",
  title: "Cause & Neurobiology",
  description:
    "The biology of HD: the HTT CAG-repeat expansion and its autosomal dominant inheritance, the penetrance ranges, repeat instability/anticipation and paternal bias, mutant huntingtin's toxic gain of function, selective striatal and cortical neurodegeneration, the converging molecular mechanisms, juvenile and late-onset extremes, genetic modifiers, and epidemiology.",
  entries: [
    {
      id: "cause-htt-cag-expansion",
      title: "The HTT gene and the CAG-repeat expansion",
      summary:
        "HD is caused by an expanded CAG trinucleotide repeat in exon 1 of the HTT gene on chromosome 4p16.3. The CAG sequence, repeated too many times, encodes an over-long 'polyglutamine' tract in the huntingtin protein. It is inherited in an autosomal dominant manner — one bad copy is enough.",
      detail:
        "Every case of HD traces to one molecular lesion: an expansion of a 'CAG' triplet repeat near the beginning (exon 1) of the HTT gene on the short arm of chromosome 4 (4p16.3), identified in 1993. CAG is the genetic codon for the amino acid glutamine, so a string of CAGs encodes a string of glutamines (a 'polyglutamine' or polyQ tract) in the huntingtin protein; the more CAG repeats, the longer this tract. HD is autosomal dominant, meaning a single expanded copy of HTT is sufficient to cause disease (people do not need two bad copies), and each child of a carrier has a 50% chance of inheriting the expanded allele. Huntingtin is a large, widely expressed protein with normal roles in development, vesicle and organelle transport, and cell survival; the disease arises not from losing normal huntingtin but mainly from the damage done by the expanded, mutant form. Because the cause is a single, measurable gene change, a genetic test can definitively confirm or exclude it.",
      sources: [
        {
          label:
            "A novel gene containing a trinucleotide repeat that is expanded and unstable on Huntington's disease chromosomes",
          url: "https://pubmed.ncbi.nlm.nih.gov/8458085/",
          publisher: "Cell (The Huntington's Disease Collaborative Research Group)",
          year: 1993,
        },
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
      ],
      tags: ["genetics", "htt", "cag-repeat", "autosomal-dominant", "polyglutamine"],
    },
    {
      id: "cause-penetrance-ranges",
      title: "CAG repeat length: normal, intermediate, and disease ranges",
      summary:
        "Repeat length defines risk. Up to ~26 CAG is normal; 27–35 is an 'intermediate allele' (the person won't develop HD but the gene may expand in their children); 36–39 is 'reduced penetrance' (HD may or may not appear); 40 or more is 'full penetrance' — HD will develop given a normal lifespan.",
      detail:
        "The number of CAG repeats sorts HTT alleles into well-defined ranges that determine whether and how surely HD develops. Alleles of about 26 or fewer repeats are normal and stably transmitted. Alleles of 27–35 repeats are 'intermediate' (sometimes called 'mutable normal'): the carrier will not develop HD, but the repeat can be unstable and may expand into the disease range when passed to a child — an important counseling point. Alleles of 36–39 repeats are 'reduced-penetrance' alleles: some carriers develop HD (often later and more mildly) and some never do, so a result in this range cannot promise either outcome. Alleles of 40 or more repeats are 'full-penetrance' HD-causing alleles, associated with development of HD given a normal lifespan. Within the disease range, longer repeats correlate with earlier onset, but the relationship is statistical, not a precise predictor for an individual — two people with the same repeat length can begin at quite different ages. These thresholds are central to interpreting a genetic test result.",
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
      tags: ["genetics", "penetrance", "cag-repeat", "intermediate-allele"],
      caution:
        "Repeat-range interpretation — especially reduced-penetrance and intermediate results — is nuanced and should be discussed with a genetic counselor, not read off a chart.",
    },
    {
      id: "cause-anticipation-paternal-bias",
      title: "Repeat instability, anticipation, and the paternal bias",
      summary:
        "The CAG repeat can change length when passed to the next generation — usually expanding. This 'anticipation' can make HD start earlier and more severely in successive generations. Large expansions occur almost exclusively through the father, which is why juvenile HD is usually paternally inherited.",
      detail:
        "Expanded CAG repeats are genetically unstable: when transmitted to a child, the repeat number can change, and it more often expands than contracts. This underlies 'anticipation' — the tendency for HD to appear at a younger age (and sometimes more severely) in successive generations of a family. The instability is strongly sex-biased in transmission. Expansions are far more common, and the largest expansions occur almost exclusively, through paternal transmission, because the repeat is especially unstable during the many cell divisions of sperm production (spermatogenesis); maternal transmission tends to be more stable and can even contract. This is why a parent with adult-onset HD can have a child with juvenile HD when the gene is inherited from the father, and why a father with an intermediate or low expansion can have an affected child even if he himself never develops symptoms. Anticipation and the paternal effect are important both for understanding family patterns and for genetic counseling about reproductive risk.",
      sources: [
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
        {
          label: "Clinical Review of Juvenile Huntington's Disease",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11307030/",
          publisher: "Journal of Huntington's Disease / PMC (NIH)",
          year: 2024,
        },
      ],
      tags: ["genetics", "anticipation", "instability", "paternal-transmission"],
    },
    {
      id: "cause-mutant-huntingtin-toxicity",
      title: "Mutant huntingtin: a toxic gain of function",
      summary:
        "The expanded polyglutamine tract makes huntingtin misfold and clump into aggregates. The mutant protein (and fragments of it) becomes toxic to neurons through many routes, while also partly impairing huntingtin's normal jobs. This combined 'toxic gain plus partial loss of function' damages and kills brain cells.",
      detail:
        "The expanded polyglutamine stretch changes how the huntingtin protein behaves: it makes the protein and especially its cleaved N-terminal fragments prone to misfold and self-aggregate, forming the intracellular inclusions characteristic of HD. The dominant, lifelong damage is best understood as a 'toxic gain of function' — the mutant protein actively harms neurons through multiple, overlapping mechanisms — rather than simply from losing normal huntingtin, though a degree of impaired normal function (huntingtin's roles in transport, transcription, and neuronal survival) likely contributes too. The mutant protein and its fragments disrupt gene transcription, mitochondrial energy production and quality control, calcium handling, axonal transport, synaptic function, and the cell's protein-clearance and autophagy systems, and they can trigger neuroinflammation. Crucially, this toxicity accumulates over time in proportion to how much mutant protein the cell has been exposed to (which is why CAG length and age together predict the disease), and it is why so much current therapeutic effort aims simply to lower the amount of mutant huntingtin produced.",
      sources: [
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
        {
          label: "Huntington's disease (MedlinePlus Genetics)",
          url: "https://medlineplus.gov/genetics/condition/huntingtons-disease/",
          publisher: "NIH / National Library of Medicine",
        },
      ],
      tags: ["pathophysiology", "huntingtin", "polyglutamine", "aggregation", "toxic-gain"],
    },
    {
      id: "cause-striatal-cortical-degeneration",
      title: "Selective vulnerability: the striatum and cortex",
      summary:
        "Although mutant huntingtin is made throughout the body, certain brain cells are most vulnerable — especially the medium spiny neurons of the striatum (caudate and putamen), which waste away early, followed by the cerebral cortex. This selective loss explains HD's movement, thinking, and mood features.",
      detail:
        "One of the central puzzles of HD is selectivity: the mutant gene is expressed in cells throughout the brain and body, yet damage is not uniform. The earliest and most severe degeneration hits the striatum — the caudate nucleus and putamen — and particularly its GABAergic 'medium spiny neurons,' which progressively die, causing visible shrinkage (atrophy) of the caudate that can be seen on brain scans and is one of the disease's pathological signatures. The striatum is a hub of the basal ganglia circuits that regulate movement, so its loss helps produce chorea and, later, the rigidity and slowing of advanced disease. As HD progresses, degeneration extends to the cerebral cortex and other regions, contributing to cognitive decline, psychiatric symptoms, and overall brain atrophy. Why medium spiny neurons are so vulnerable is an active research question, with proposed factors including their particular energetic demands, glutamate (excitotoxic) inputs, and cell-type-specific transcriptional vulnerabilities. This regional pattern of cell loss maps onto the clinical triad.",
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
      tags: ["pathophysiology", "striatum", "medium-spiny-neurons", "atrophy", "basal-ganglia"],
    },
    {
      id: "cause-molecular-mechanisms",
      title: "Converging downstream mechanisms of neuronal injury",
      summary:
        "Mutant huntingtin harms neurons through many interacting pathways: disrupted gene transcription, mitochondrial and energy failure, glutamate excitotoxicity, impaired protein clearance and axonal transport, synaptic dysfunction, and neuroinflammation. No single pathway acts alone.",
      detail:
        "Downstream of the mutant protein, HD research has identified a web of interlocking cellular failures rather than one tidy cause. Transcriptional dysregulation is prominent — mutant huntingtin interferes with transcription factors and coactivators (for example reducing the activity of CREB-binding protein and the PGC-1α pathway important to mitochondria), altering the expression of many genes. Mitochondrial dysfunction and impaired cellular energy metabolism leave the highly active striatal neurons vulnerable. Glutamate excitotoxicity — overstimulation of neurons by the excitatory neurotransmitter glutamate, with damaging calcium influx — is implicated in striatal cell death. The cell's quality-control systems struggle: the ubiquitin-proteasome system and autophagy are impaired, so misfolded proteins accumulate. Axonal transport and synaptic signaling (including loss of trophic support such as reduced BDNF delivery to the striatum) are disrupted, and neuroinflammation (activated microglia and astrocytes) amplifies injury. These mechanisms reinforce one another in a vicious cycle that plays out over years. Their multiplicity is one reason purely downstream drugs have struggled, and why upstream 'huntingtin-lowering' strategies are attractive.",
      sources: [
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
        {
          label: "Huntington's Disease",
          url: "https://www.ninds.nih.gov/health-information/disorders/huntingtons-disease",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["pathophysiology", "transcription", "mitochondria", "excitotoxicity", "neuroinflammation"],
    },
    {
      id: "cause-juvenile-hd",
      title: "Juvenile HD — large expansions and the Westphal variant",
      summary:
        "Juvenile HD (onset before age 20) accounts for a small fraction of cases and is usually caused by very large expansions (often >55 repeats), most often inherited from the father. It tends to present not with chorea but with rigidity, slowness, seizures, and cognitive/behavioral decline (the 'Westphal variant'), and progresses faster.",
      detail:
        "Juvenile Huntington's disease (JHD) is defined by symptom onset before age 20 and makes up roughly 5–10% of cases. It is usually driven by very large CAG expansions — commonly more than 55 repeats — which, because the largest expansions occur almost exclusively through paternal transmission, means the affected gene is most often inherited from the father (in the great majority of childhood-onset cases). Clinically, JHD frequently differs from adult HD: instead of prominent chorea, children and adolescents more often show a hypokinetic-rigid, parkinsonian picture (the 'Westphal variant') with stiffness, slowness, and dystonia, along with prominent cognitive decline, behavioral and psychiatric changes, deteriorating school performance, and — distinctively — seizures, which are common in JHD but rare in adult HD. The course tends to be more rapid than adult-onset disease. Because JHD is rare and atypical, diagnosis can be delayed; awareness of the paternal-transmission pattern and the rigid/seizure presentation, plus genetic testing, are key. Care is multidisciplinary and supportive, adapted to a young person and family.",
      sources: [
        {
          label: "Clinical Review of Juvenile Huntington's Disease",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11307030/",
          publisher: "Journal of Huntington's Disease / PMC (NIH)",
          year: 2024,
        },
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
      ],
      tags: ["genetics", "juvenile-hd", "westphal", "paternal-transmission", "seizures"],
    },
    {
      id: "cause-late-onset",
      title: "Late-onset and reduced-penetrance HD",
      summary:
        "At the other extreme, smaller expansions (especially 36–39, and lower-40s) can cause HD that begins late in life — sometimes after 60 — and is often milder and more slowly progressive, with chorea but relatively preserved cognition. Reduced-penetrance alleles may never cause symptoms at all.",
      detail:
        "Just as very large repeats cause early, severe disease, smaller expansions tend to cause later, milder disease — the opposite end of the spectrum. People with repeats in the reduced-penetrance range (36–39) or the low full-penetrance range (around 40–44) may not develop symptoms until their 60s, 70s, or beyond, and reduced-penetrance carriers may live a normal lifespan without ever developing HD. Late-onset HD is often dominated by chorea with comparatively preserved cognition and function, and a slower course, though this varies. Late-onset and reduced-penetrance cases complicate the family picture: an older relative with mild, late, or absent symptoms may mean HD goes unrecognized in a family until a younger member is diagnosed, and a 'negative family history' does not exclude HD when a parent died young, was misdiagnosed, or carried a reduced-penetrance allele. These cases underscore that CAG length predicts onset only on average, and that counseling must convey genuine uncertainty for results near the thresholds.",
      sources: [
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
        {
          label: "Huntington's disease: a clinical review",
          url: "https://ojrd.biomedcentral.com/articles/10.1186/1750-1172-5-40",
          publisher: "Orphanet Journal of Rare Diseases (Roos)",
          year: 2010,
        },
      ],
      tags: ["genetics", "late-onset", "reduced-penetrance", "variability"],
    },
    {
      id: "cause-genetic-modifiers",
      title: "Why onset varies: genetic modifiers and somatic instability",
      summary:
        "CAG length explains only part of when HD begins; the rest reflects other genes and chance. Large studies have found that DNA-repair genes (e.g., MSH3, FAN1, MLH1) modify age at onset, largely by influencing how much the CAG repeat keeps expanding within brain cells over a lifetime ('somatic instability').",
      detail:
        "Inherited CAG length accounts for roughly half to two-thirds of the variation in age at motor onset; the remainder is due to other genetic factors and environment/chance. Genome-wide association studies (GWAS) by the GeM-HD consortium and others have identified modifier genes that shift onset earlier or later — strikingly, many are DNA-mismatch-repair and related genes such as MSH3, FAN1, MLH1, PMS1/PMS2, and LIG1. The leading explanation is 'somatic instability': within an individual's neurons (especially striatal cells), the inherited CAG repeat is not fixed but continues to expand over the lifetime, and the rate of this somatic expansion — modulated by those DNA-repair genes — determines how quickly toxicity accumulates and disease begins. This reframes the inherited repeat as a starting point whose ongoing growth in the brain actually drives onset and progression. It is a major conceptual shift with therapeutic implications: slowing somatic CAG expansion (for example by targeting MSH3) has become a new strategy to delay or slow HD, complementing efforts to lower the mutant protein.",
      sources: [
        {
          label:
            "CAG Repeat Not Polyglutamine Length Determines Timing of Huntington's Disease Onset",
          url: "https://pubmed.ncbi.nlm.nih.gov/31398342/",
          publisher: "Cell (GeM-HD Consortium)",
          year: 2019,
        },
        {
          label:
            "Identification of Genetic Factors that Modify Clinical Onset of Huntington's Disease",
          url: "https://pubmed.ncbi.nlm.nih.gov/26194970/",
          publisher: "Cell (GeM-HD Consortium)",
          year: 2015,
        },
      ],
      tags: ["genetics", "modifiers", "somatic-instability", "dna-repair", "msh3"],
    },
    {
      id: "cause-epidemiology",
      title: "Epidemiology: how common HD is, and where",
      summary:
        "Worldwide prevalence of HD is roughly 2.7–5 per 100,000; in populations of European ancestry it is higher (about 7–12 per 100,000), and several times lower in East Asian and African populations. Incidence is about 0.4–0.5 per 100,000 per year. Differences partly reflect HTT haplotype background.",
      detail:
        "HD is a rare disease whose frequency varies markedly by ancestry. A systematic review and meta-analysis estimated pooled global prevalence at about 4.9 per 100,000 people and pooled global incidence at about 0.48 per 100,000 person-years, though estimates depend heavily on the populations studied. Prevalence is substantially higher in populations of European descent — figures of roughly 7 per 100,000 are commonly cited, with some Western European and isolated populations higher (the UK has reported figures above 10 per 100,000) — and roughly 10-fold or more lower in East Asian, sub-Saharan African, and some other populations. Much of this variation is attributed to the genetic background on which the HTT gene sits: particular chromosomal 'haplotypes' more common in Europeans are associated with a greater tendency for the repeat to expand into the disease range, partly explaining the East Asia–Europe difference. Ascertainment differences (how thoroughly cases are found and diagnosed) also contribute. Improved diagnosis and an aging population mean recorded prevalence has tended to rise over time.",
      sources: [
        {
          label:
            "Prevalence and Incidence of Huntington's Disease: An Updated Systematic Review and Meta-Analysis",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10086981/",
          publisher: "Movement Disorders / PMC (NIH)",
          year: 2023,
        },
        {
          label:
            "HTT haplotypes contribute to differences in Huntington disease prevalence between Europe and East Asia",
          url: "https://www.nature.com/articles/ejhg2010229",
          publisher: "European Journal of Human Genetics",
          year: 2011,
        },
      ],
      tags: ["epidemiology", "prevalence", "incidence", "ancestry", "haplotype"],
    },
  ],
});
