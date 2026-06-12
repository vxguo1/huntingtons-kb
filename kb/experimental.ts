import { defineSection } from "./types.js";

/**
 * Experimental therapies & trial outcomes — specific investigational HD agents
 * and their HONEST results, including the field's many failures. HD drug
 * development has a long graveyard, and reporting negative trials faithfully
 * matters as much as highlighting hope. Nothing here is established care.
 */
export const experimental = defineSection({
  id: "experimental",
  title: "Experimental Therapies & Trial Outcomes",
  description:
    "Investigational HD drugs and their honest outcomes, including high-profile failures: the trial 'graveyard' context, pridopidine (PROOF-HD), laquinimod (LEGATO-HD), pepinemab (SIGNAL), the branaplam (VIBRANT-HD) safety halt, the rigorous creatine (CREST-E) and coenzyme Q10 (2CARE) failures, and historical neuroprotection attempts. Investigational, not established care.",
  entries: [
    {
      id: "exp-trial-graveyard",
      title: "The honest backdrop: HD's long record of trial failures",
      summary:
        "Many biologically reasonable HD treatments have failed rigorous trials — creatine, coenzyme Q10, riluzole, ethyl-EPA, dimebon, laquinimod, pridopidine, and (so far) tominersen among them. This sobering history is the essential context for reading any new 'breakthrough' claim with hopeful but careful skepticism.",
      detail:
        "An honest account of experimental HD therapy must begin with how often promising ideas have failed. Despite a clear genetic cause and strong rationale, no drug has yet been proven to slow HD, and the list of candidates that looked encouraging but failed adequately powered trials is long: the antioxidant/energetic supplements creatine (CREST-E) and coenzyme Q10 (2CARE); riluzole; ethyl-EPA (an omega-3 derivative, Miraxion); dimebon (latrepirdine); the immunomodulator laquinimod (LEGATO-HD); the sigma-1 agonist pridopidine (PROOF-HD); and, most prominently, the huntingtin-lowering antisense drug tominersen, whose Phase 3 was halted for lack of benefit. Reasons for the high failure rate include the gap between mouse models and humans, HD's slow and variable course (making effects hard to detect), starting treatment after substantial damage, and — historically — limited biomarkers. This record is not a counsel of despair: better biomarkers (NfL), natural-history platforms, genetic targeting, and the recent more-encouraging signals from gene therapy (AMT-130) and oral huntingtin-lowering (PTC518) are improving the odds. But it is the reason to treat press releases — especially from companies with a stake — cautiously, to weight early or single-trial results lightly until replicated, and to value drugs that survive rigorous confirmation.",
      sources: [
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
        {
          label: "The CREST-E study of creatine for Huntington disease: A randomized controlled trial",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000004209",
          publisher: "Neurology (Huntington Study Group)",
          year: 2017,
        },
      ],
      tags: ["experimental", "trial-failures", "context", "skepticism"],
      evidence: "failed",
    },
    {
      id: "exp-pridopidine",
      title: "Pridopidine (PROOF-HD) — missed its primary endpoint",
      summary:
        "Pridopidine, a sigma-1 receptor agonist hoped to be neuroprotective, was tested in the Phase 3 PROOF-HD trial. In 2023 it failed: no benefit on the primary endpoint (Total Functional Capacity) or key secondary endpoint in the overall population. Subgroup analyses excluding certain medications suggested possible effects, but the trial did not establish efficacy.",
      detail:
        "Pridopidine (Prilenia), a small molecule acting as a sigma-1 receptor agonist with proposed neuroprotective effects, was one of the more anticipated recent HD candidates, and its Phase 3 PROOF-HD trial reported results in 2023. The outcome was negative for the main questions: pridopidine did not meet its primary endpoint of change in Total Functional Capacity (TFC) at week 65, nor the key secondary endpoint (the composite cUHDRS), in the overall study population, with small, non-significant differences from placebo. The company highlighted prespecified subgroup analyses suggesting potential benefit among participants not taking certain medications (neuroleptics/antidopaminergic or chorea drugs), and safety/tolerability were similar to placebo. However, such subgroup findings in an otherwise-negative trial are hypothesis-generating, not proof, and pridopidine is not approved or established for HD. PROOF-HD thus joined the list of well-conducted HD trials that failed their primary endpoints, illustrating again how a sound rationale and earlier signals do not guarantee a positive confirmatory result, and how cautiously post-hoc subgroup 'wins' should be read.",
      sources: [
        {
          label: "PROOF-HD study of pridopidine ends with negative result",
          url: "https://en.hdbuzz.net/342",
          publisher: "HDBuzz",
          year: 2023,
        },
        {
          label: "Pridopidine in early-stage manifest Huntington's disease: a phase 3 trial",
          url: "https://www.nature.com/articles/s41591-025-03920-3",
          publisher: "Nature Medicine (PROOF-HD investigators)",
          year: 2025,
        },
      ],
      tags: ["experimental", "pridopidine", "proof-hd", "sigma-1", "failed"],
      evidence: "failed",
    },
    {
      id: "exp-laquinimod",
      title: "Laquinimod (LEGATO-HD) — failed its motor primary endpoint",
      summary:
        "Laquinimod, an oral immunomodulator repurposed from multiple sclerosis research, was tested in the Phase 2 LEGATO-HD trial. It did not improve the primary endpoint (Total Motor Score) at one year. A secondary signal — reduced caudate atrophy on MRI — was noted, but the trial was negative and development for HD did not advance.",
      detail:
        "Laquinimod (Active Biotech/Teva), an oral immunomodulatory drug that had been studied in multiple sclerosis, was brought into HD on a neuroprotective/anti-inflammatory rationale and tested in the Phase 2 LEGATO-HD trial (about 350 early-HD participants across several doses). The result was negative on its primary endpoint: laquinimod did not significantly improve the UHDRS Total Motor Score at 12 months versus placebo. Of interest, a prespecified imaging secondary endpoint suggested reduced caudate volume loss (less brain atrophy) with treatment, and the drug was well tolerated with no new safety concerns — but a positive imaging signal cannot substitute for the missed clinical primary endpoint, and laquinimod was not advanced as an HD treatment. LEGATO-HD is another instructive case: an intriguing biomarker/imaging effect alongside no measurable clinical benefit, reinforcing that brain-imaging changes, while encouraging mechanistically, do not by themselves establish that patients are helped. It remains investigational/inactive for HD and is not a treatment.",
      sources: [
        {
          label:
            "Safety and efficacy of laquinimod for Huntington's disease (LEGATO-HD): a phase 2 study",
          url: "https://pubmed.ncbi.nlm.nih.gov/38280392/",
          publisher: "The Lancet Neurology",
          year: 2024,
        },
        {
          label: "Disappointing news from LEGATO-HD trial of laquinimod in Huntington's disease",
          url: "https://en.hdbuzz.net/262/",
          publisher: "HDBuzz",
          year: 2018,
        },
      ],
      tags: ["experimental", "laquinimod", "legato-hd", "immunomodulator", "failed"],
      evidence: "failed",
    },
    {
      id: "exp-pepinemab",
      title: "Pepinemab (SIGNAL) — missed clinical endpoints, with biomarker signals",
      summary:
        "Pepinemab, an antibody blocking SEMA4D to calm harmful glial activity, was tested in the Phase 2 SIGNAL trial. It did not meet its co-primary cognitive/clinical endpoints, but showed favorable safety and some imaging signals (reduced caudate atrophy, altered brain metabolism). It is not established, and the clinical benefit remains unproven.",
      detail:
        "Pepinemab (Vaccinex) is a monoclonal antibody against semaphorin-4D (SEMA4D), intended to reduce harmful astrocyte/microglial activity and protect neurons. Its Phase 2 SIGNAL trial enrolled about 265 late-prodromal and early-manifest HD participants for 18 monthly infusions. On its co-primary efficacy endpoints — a two-item cognitive assessment and a clinical global impression of change — SIGNAL did not show a significant benefit, so the trial was clinically negative. It did report a favorable safety profile and notable secondary/exploratory imaging findings: a treatment-related reduction in caudate atrophy and a reversal of the decline in brain metabolic activity typical of HD progression. As with laquinimod, these biomarker/imaging signals are scientifically interesting and have motivated further investigation, but they do not amount to demonstrated clinical benefit, and pepinemab is not an approved or established HD treatment. SIGNAL again underscores a recurring HD-trial pattern — encouraging effects on brain measures without (yet) a matching, statistically convincing clinical improvement — and the need for confirmatory, adequately powered evidence before any such therapy could be considered effective.",
      sources: [
        {
          label:
            "Pepinemab antibody blockade of SEMA4D in early Huntington's disease: a randomized, placebo-controlled, phase 2 trial",
          url: "https://www.nature.com/articles/s41591-022-01919-8",
          publisher: "Nature Medicine (SIGNAL investigators)",
          year: 2022,
        },
        {
          label:
            "Pepinemab antibody blockade of SEMA4D in early Huntington's disease (PMC)",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9361919/",
          publisher: "Nature Medicine / PMC (NIH)",
          year: 2022,
        },
      ],
      tags: ["experimental", "pepinemab", "signal", "sema4d", "failed"],
      evidence: "failed",
    },
    {
      id: "exp-branaplam-vibrant",
      title: "Branaplam (VIBRANT-HD) — an oral huntingtin-lowering drug halted for harm",
      summary:
        "Branaplam, an oral splicing modifier that lowers huntingtin (originally developed for spinal muscular atrophy), was tested in the Phase 2b VIBRANT-HD trial. Dosing was suspended in 2022 and development ended after signs of peripheral neuropathy (nerve damage) in participants — a reminder that huntingtin-lowering must be achieved safely.",
      detail:
        "Branaplam (LMI070; Novartis) was an orally administered small-molecule splicing modifier that lowers huntingtin, attractive because it could be taken by mouth and reach the brain — conceptually similar to PTC518. It entered the Phase 2b VIBRANT-HD trial in early-manifest HD. In August 2022, an independent monitoring committee recommended suspending dosing because of signs that branaplam might be causing peripheral neuropathy — damage to nerves outside the brain and spinal cord — supported by neurological exams, nerve-conduction studies, and rising blood NfL. Novartis subsequently discontinued the trial and ended development of branaplam for HD. The episode is doubly instructive: it shows that an oral huntingtin-lowering approach is feasible (and helped pave conceptual ground for others), but also that lowering the protein is not automatically safe — off-target effects of the mechanism (branaplam affects the splicing of genes beyond HTT) can cause real harm. It tempers enthusiasm for the broader oral-splicing-modifier class with a concrete safety lesson, even as the related agent PTC518 has so far reported a more favorable safety profile. Branaplam is no longer in development for HD.",
      sources: [
        {
          label:
            "Disappointing news from Novartis about branaplam and the VIBRANT-HD trial",
          url: "https://en.hdbuzz.net/338/",
          publisher: "HDBuzz",
          year: 2022,
        },
        {
          label: "RNA splicing modulator for Huntington's disease treatment induces peripheral neuropathy",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12059699/",
          publisher: "PMC (NIH)",
          year: 2025,
        },
      ],
      tags: ["experimental", "branaplam", "vibrant-hd", "splicing-modifier", "safety", "failed"],
      evidence: "failed",
    },
    {
      id: "exp-creatine-coq10",
      title: "Creatine (CREST-E) and coenzyme Q10 (2CARE) — rigorous supplement failures",
      summary:
        "Two large NIH-supported trials definitively tested popular supplements: CREST-E (creatine) and 2CARE (high-dose coenzyme Q10). Both were stopped early for futility — neither slowed HD. They are important not only as negative results but as proof that even 'natural,' low-risk-seeming supplements need rigorous testing, which they failed.",
      detail:
        "Creatine and coenzyme Q10, both with antioxidant/energy-metabolism rationales and both widely available supplements, were each tested in large, rigorous, NIH-supported randomized trials — and both failed. CREST-E evaluated high-dose creatine in early symptomatic HD; enrolling 553 participants from 2009, it was halted in 2014 after an interim analysis showed creatine would not slow functional decline (with more gastrointestinal side effects in the creatine group), and results were published in 2017. 2CARE tested high-dose coenzyme Q10 (2400 mg/day) in about 609 early-HD participants; it too was stopped early for futility (in 2014, results published 2016), finding no slowing of decline. These trials matter on two levels: as solid evidence that neither supplement is a disease-modifying treatment for HD, and as a demonstration that 'natural' or over-the-counter status does not exempt a compound from needing — and often failing — rigorous testing. They also weigh against taking these supplements as HD treatments (see the complementary-medicine section, which covers them from the supplement-safety angle). Their honest negative results are a model of the kind of definitive evidence the field needs.",
      sources: [
        {
          label:
            "Latest Findings From CREST-E Trial Don't Support Using Creatine To Treat Huntington's Disease",
          url: "https://www.nccih.nih.gov/research/research-results/latest-findings-from-creste-trial-dont-support-using-the-dietary-supplement-creatine-to-treat-huntingtons-disease",
          publisher: "NIH / National Center for Complementary and Integrative Health",
          year: 2017,
        },
        {
          label:
            "A randomized, double-blind, placebo-controlled trial of coenzyme Q10 in Huntington disease (2CARE)",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000003478",
          publisher: "Neurology (Huntington Study Group)",
          year: 2017,
        },
      ],
      tags: ["experimental", "creatine", "coenzyme-q10", "crest-e", "2care", "failed"],
      evidence: "failed",
    },
    {
      id: "exp-historical-neuroprotection",
      title: "Historical neuroprotection attempts and the lesson they teach",
      summary:
        "Earlier waves of HD trials tested neuroprotective and symptomatic ideas — riluzole, ethyl-EPA (Miraxion), dimebon (latrepirdine), minocycline, and others — almost all negative. They form the backbone of HD's cautionary history and underline why current strategies emphasize attacking the cause (huntingtin) and using better biomarkers and trial designs.",
      detail:
        "Before the current huntingtin-lowering era, HD therapeutic research cycled through many neuroprotective and symptomatic candidates, most of which failed rigorous testing. Riluzole (used in ALS) did not show meaningful disease modification in HD. Ethyl-EPA (an omega-3 fatty-acid derivative marketed as Miraxion) failed to demonstrate convincing benefit in HD trials. Dimebon (latrepirdine), an old antihistamine repurposed as a putative neuroprotectant, failed in HD (as it did in Alzheimer's). Minocycline and various antioxidants and metabolic agents were likewise unconvincing. The cumulative lesson from this history shaped the modern strategy: target the root cause (the mutant gene/protein) rather than downstream guesses; use sensitive, objective biomarkers (such as NfL and imaging) and natural-history data to design and read trials; intervene as early as feasible, including studying premanifest carriers; and maintain skepticism toward small or mechanistically-appealing-but-unconfirmed results. None of these historical agents is an established HD treatment, and they are recounted here not to discourage but to explain why today's most credible hopes (gene therapy, RNA- and DNA-level huntingtin lowering, and somatic-instability targeting) are organized the way they are — and why honest reporting of failure is integral to progress.",
      sources: [
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
        {
          label: "Therapies targeting DNA and RNA in Huntington's disease",
          url: "https://pubmed.ncbi.nlm.nih.gov/28920889/",
          publisher: "The Lancet Neurology (Wild & Tabrizi)",
          year: 2017,
        },
      ],
      tags: ["experimental", "historical", "neuroprotection", "riluzole", "lessons"],
      evidence: "failed",
    },
  ],
});
