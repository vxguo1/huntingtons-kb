import { defineSection } from "./types.js";

/**
 * Research frontiers — the investigational science aimed at changing the course
 * of HD, told honestly about what is promising versus unproven. The central
 * huntingtin-lowering idea; the flagship antisense drug tominersen and its
 * disappointment-then-reboot; the uniQure AMT-130 gene-therapy signals; oral
 * huntingtin-lowering (PTC518); gene editing and zinc-finger repressors;
 * targeting somatic CAG instability; biomarkers (NfL); the natural-history
 * platforms (Enroll-HD, TRACK-HD, PREDICT-HD); and stem-cell research with its
 * cautions.
 *
 * Everything here is INVESTIGATIONAL — not approved or established care. HD has
 * a long record of trial failures, and these entries try to be honest about
 * what is genuinely promising and what is not.
 */
export const researchFrontiers = defineSection({
  id: "research-frontiers",
  title: "Research Frontiers",
  description:
    "Investigational directions aimed at modifying HD, told honestly: the huntingtin-lowering strategy, tominersen (antisense) and its disappointment-then-reboot, uniQure's AMT-130 gene therapy, oral huntingtin-lowering (PTC518), gene editing/zinc-finger repressors, targeting somatic CAG instability, biomarkers (NfL), the natural-history platforms (Enroll-HD, TRACK-HD, PREDICT-HD), and stem-cell research with cautions. None is approved care.",
  entries: [
    {
      id: "rf-huntingtin-lowering-strategies",
      title: "The central idea: lowering mutant huntingtin",
      summary:
        "Because HD is caused by a toxic protein, the leading therapeutic strategy is to reduce how much mutant huntingtin the brain makes — via antisense oligonucleotides, RNA interference, gene therapy, oral splicing modifiers, or gene editing. The concept is compelling and well-validated in animals, but lowering the protein safely and beneficially in people has proven hard.",
      detail:
        "The single most pursued disease-modifying strategy in HD is 'huntingtin lowering' (also called HTT-lowering or gene silencing): since the disease stems from a toxic gain of function by mutant huntingtin, reducing the amount of that protein should, in principle, slow or prevent damage. Multiple technologies aim at this: antisense oligonucleotides (ASOs) that bind HTT messenger RNA and trigger its degradation (e.g., tominersen); RNA interference using small RNAs delivered by gene therapy (e.g., AMT-130); orally available small molecules that alter HTT RNA splicing to reduce protein (e.g., PTC518); and DNA-level approaches such as zinc-finger repressors and CRISPR editing. A key design question is whether to lower both the normal and mutant copies ('non-selective,' simpler but removes some beneficial normal huntingtin) or only the mutant copy ('allele-selective'). The approach is strongly supported by animal studies, where lowering mutant huntingtin improves disease. Translating that to humans, however, has been difficult: it requires getting the therapy into the brain, achieving the right degree of lowering, and avoiding harm — and, as the tominersen story shows, success in lowering the protein has not yet straightforwardly translated into clinical benefit. Huntingtin lowering remains the field's central, still-unproven hope.",
      sources: [
        {
          label: "Therapies targeting DNA and RNA in Huntington's disease",
          url: "https://pubmed.ncbi.nlm.nih.gov/28920889/",
          publisher: "The Lancet Neurology (Wild & Tabrizi)",
          year: 2017,
        },
        {
          label: "Huntington's Disease",
          url: "https://www.ninds.nih.gov/health-information/disorders/huntingtons-disease",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["research", "huntingtin-lowering", "antisense", "rnai", "strategy"],
      evidence: "investigational",
    },
    {
      id: "rf-tominersen-aso",
      title: "Tominersen — the flagship antisense drug, disappointment, and reboot",
      summary:
        "Tominersen, an antisense drug that lowers huntingtin, was the field's great hope. It safely lowered the protein in a 2019 trial, but its Phase 3 GENERATION HD1 was halted in 2021 when it failed to help (and higher dosing looked harmful). Post-hoc analysis suggested possible benefit in younger, earlier patients, prompting a new trial (GENERATION HD2).",
      detail:
        "Tominersen (formerly IONIS-HTTRx/RG6042; Ionis and Roche) is an antisense oligonucleotide delivered by spinal injection that lowers both mutant and normal huntingtin, and it became the most closely watched HD drug. A Phase 1/2a study (published in NEJM in 2019) showed it could safely and dose-dependently reduce mutant huntingtin in cerebrospinal fluid — a landmark proof that huntingtin lowering was achievable in people. Hopes were high for the large Phase 3 GENERATION HD1 trial, but in March 2021 dosing was halted on the recommendation of the independent data monitoring committee: tominersen showed no clinical benefit, and the most frequently dosed group actually fared worse than placebo on some measures, a sobering and unexpected result. Subsequent post-hoc analyses suggested that younger participants with earlier-stage disease might have benefited (or at least not been harmed) by less frequent dosing, leading Roche to launch a new Phase 2 trial, GENERATION HD2, focused on younger, earlier patients at lower, less frequent doses. Tominersen thus embodies both the promise and the difficulty of huntingtin lowering: the protein can be lowered, but doing so safely and beneficially is unproven, and the drug remains investigational with its future uncertain.",
      sources: [
        {
          label: "Targeting Huntingtin Expression in Patients with Huntington's Disease",
          url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1900907",
          publisher: "New England Journal of Medicine (Tabrizi et al.)",
          year: 2019,
        },
        {
          label: "Roche provides update on tominersen programme in manifest Huntington's disease",
          url: "https://www.roche.com/media/releases/med-cor-2021-03-22b",
          publisher: "Roche",
          year: 2021,
        },
      ],
      tags: ["research", "tominersen", "antisense", "generation-hd1", "generation-hd2"],
      evidence: "failed",
      caution:
        "Tominersen's Phase 3 (GENERATION HD1) was halted for lack of benefit and possible harm at the highest exposure. It is investigational; the renewed GENERATION HD2 trial has not established benefit.",
    },
    {
      id: "rf-amt-130-gene-therapy",
      title: "AMT-130 — a one-time gene therapy with encouraging but unproven signals",
      summary:
        "AMT-130 (uniQure) is a one-time, surgically delivered gene therapy that uses an AAV virus to make a microRNA that lowers huntingtin. Long-term Phase 1/2 data have shown statistically significant slowing of decline versus external controls — among the most encouraging HD signals yet — but the FDA has signaled that this design may not suffice for approval, so it remains unproven.",
      detail:
        "AMT-130 (uniQure) is a gene therapy delivered once, by neurosurgery, directly into the striatum: an adeno-associated virus (AAV) carries a gene encoding a microRNA that lowers huntingtin in the targeted brain region, intended as a durable, one-time treatment. In 2024–2025, uniQure reported long-term (up to 36-month) data from its Phase 1/2 program suggesting a statistically significant slowing of disease progression in treated patients compared with a matched external control group drawn from natural-history data (Enroll-HD) — for example, slowing on the composite UHDRS and on Total Functional Capacity, alongside reductions in the neurofilament biomarker. These are among the most encouraging clinical signals ever reported in HD, and the therapy received FDA Regenerative Medicine Advanced Therapy and Breakthrough Therapy designations. Important caveats temper the optimism: the comparison relies on external (not randomized, concurrent placebo) controls, the patient numbers are small, brain surgery carries risks, and the FDA has indicated it does not consider the external-control design adequate on its own to support approval — leaving the path and timing uncertain. AMT-130 is a genuinely promising, closely watched program, but it is still investigational and not yet proven by the standard of a controlled trial.",
      sources: [
        {
          label:
            "The First Domino Falls: AMT-130 Gene Therapy Slows Huntington's in Landmark Trial",
          url: "https://en.hdbuzz.net/the-first-domino-falls-amt-130-gene-therapy-slows-huntingtons-in-landmark-trial/",
          publisher: "HDBuzz",
          year: 2025,
        },
        {
          label: "The road ahead for uniQure: FDA says more data needed for AMT-130 gene therapy",
          url: "https://en.hdbuzz.net/the-road-ahead-for-uniqure-fda-says-more-data-needed-for-amt-130-gene-therapy/",
          publisher: "HDBuzz",
          year: 2025,
        },
      ],
      tags: ["research", "amt-130", "gene-therapy", "aav", "uniqure"],
      evidence: "investigational",
      caution:
        "AMT-130's encouraging data come from a small Phase 1/2 study compared against external (not concurrent randomized) controls, and the FDA has said this may not suffice for approval. It involves brain surgery and remains investigational.",
    },
    {
      id: "rf-oral-htt-lowering",
      title: "Oral huntingtin-lowering: PTC518 (votoplam) and splicing modifiers",
      summary:
        "PTC518 (votoplam) is an oral small molecule that lowers huntingtin by altering HTT RNA splicing — attractive because a pill that crosses into the brain avoids spinal injections or surgery. Its Phase 2 PIVOT-HD study met its biomarker goal (lowering huntingtin) with favorable early clinical and NfL trends, but disease-modifying benefit is not yet proven.",
      detail:
        "An appealing alternative to injected or surgically delivered huntingtin-lowering is an oral drug. PTC518 (votoplam; PTC Therapeutics, with development moving to Novartis) is a small-molecule 'splicing modifier' taken by mouth that crosses the blood–brain barrier and reduces huntingtin production by altering how the HTT gene's RNA is spliced. In the Phase 2 PIVOT-HD study, PTC518 met its primary endpoint of dose-dependent lowering of huntingtin protein in blood, with reported reductions in mutant huntingtin and a favorable safety and tolerability profile; the company also reported dose-dependent trends on clinical scales (cUHDRS, TFC) and lowering of neurofilament light relative to natural history over longer follow-up, and indicated plans to pursue an accelerated-approval discussion. These are encouraging early signals, and oral dosing would be a major practical advantage, but the clinical (disease-modifying) benefit remains to be confirmed in adequately controlled, longer trials — biomarker lowering and trends are promising, not proof, especially given how often HD trends have failed to hold up. PTC518 is investigational. Its progress, alongside AMT-130, has nonetheless reinvigorated cautious optimism that huntingtin lowering may yet deliver.",
      sources: [
        {
          label: "PTC Therapeutics reports interim data from Huntington's (PIVOT-HD) trial",
          url: "https://www.clinicaltrialsarena.com/news/ptc-therapeutics-huntingtons/",
          publisher: "Clinical Trials Arena",
          year: 2022,
        },
        {
          label:
            "Pharmacokinetics and pharmacodynamics of PTC518, an oral huntingtin lowering splicing modifier: a first-in-human study",
          url: "https://pubmed.ncbi.nlm.nih.gov/39155237/",
          publisher: "Med (Cell Press) / PubMed",
          year: 2024,
        },
      ],
      tags: ["research", "ptc518", "votoplam", "oral", "splicing-modifier"],
      evidence: "investigational",
    },
    {
      id: "rf-gene-editing-zinc-finger",
      title: "Gene editing and zinc-finger repressors",
      summary:
        "DNA-level approaches aim to switch off or correct the mutant gene itself, potentially permanently: zinc-finger transcriptional repressors designed to silence the expanded allele, and CRISPR-based editing to inactivate or excise it. These are largely preclinical, with promise for allele-selective, durable effects but significant delivery and safety hurdles before human use.",
      detail:
        "Beyond lowering RNA, researchers are pursuing DNA-level strategies that could turn off or fix the mutant gene more permanently. Engineered zinc-finger protein transcription factors (and related designer DNA-binding proteins) can be designed to bind the expanded CAG repeat and selectively repress the mutant allele while sparing the normal one — an 'allele-selective' silencing approach that has shown promise in HD mouse models. CRISPR-Cas gene-editing approaches aim to inactivate, excise, or otherwise disrupt the mutant HTT gene or its expanded repeat, also with encouraging preclinical results. The appeal of editing is a potentially durable, even one-time, effect and the possibility of selectivity for the disease allele. The obstacles are substantial and the reason these remain mostly preclinical: delivering the editing machinery safely and widely enough in the human brain (typically via viral vectors), ensuring precision and avoiding off-target edits, managing immune responses, and the irreversibility that makes safety paramount. No gene-editing or zinc-finger therapy for HD is yet in routine human trials at the scale of the RNA-lowering programs, but they represent an active and important frontier that could complement or eventually surpass RNA-level lowering if the delivery and safety challenges are solved.",
      sources: [
        {
          label: "Therapies targeting DNA and RNA in Huntington's disease",
          url: "https://pubmed.ncbi.nlm.nih.gov/28920889/",
          publisher: "The Lancet Neurology (Wild & Tabrizi)",
          year: 2017,
        },
        {
          label: "Huntington's Disease",
          url: "https://www.ninds.nih.gov/health-information/disorders/huntingtons-disease",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["research", "gene-editing", "crispr", "zinc-finger", "allele-selective"],
      evidence: "investigational",
    },
    {
      id: "rf-somatic-instability-target",
      title: "Targeting somatic CAG instability (DNA-repair pathways)",
      summary:
        "A newer strategy follows the discovery that the CAG repeat keeps expanding inside neurons over life, driven by DNA-repair genes (like MSH3), and that this 'somatic instability' powers onset and progression. Slowing this ongoing expansion — for example by inhibiting MSH3 — is an emerging target to delay or slow HD.",
      detail:
        "The finding that DNA-mismatch-repair genes modify HD age at onset — and that the inherited CAG repeat continues to expand within neurons across a lifetime ('somatic instability'), with this ongoing expansion appearing to drive when and how fast disease develops — has opened a conceptually distinct therapeutic avenue. Rather than (or in addition to) lowering the huntingtin protein, this strategy aims to slow or halt the somatic expansion of the repeat itself, keeping it below the threshold that triggers rapid neuronal toxicity. The leading candidate target is MSH3, a mismatch-repair component that genetic studies repeatedly implicate as a modifier and that appears relatively dispensable for normal function, making it an attractive, potentially safer target; approaches under exploration include antisense or small-molecule inhibition of MSH3 and related repair factors. This approach is earlier-stage and largely preclinical, and it rests on the still-maturing model that somatic expansion is the key driver of onset/progression, but it is a scientifically exciting direction precisely because it targets an upstream cause of the timing of disease. It could, in principle, be especially powerful for delaying onset in premanifest carriers. It remains investigational and unproven in patients.",
      sources: [
        {
          label:
            "CAG Repeat Not Polyglutamine Length Determines Timing of Huntington's Disease Onset",
          url: "https://pubmed.ncbi.nlm.nih.gov/31398342/",
          publisher: "Cell (GeM-HD Consortium)",
          year: 2019,
        },
        {
          label: "Therapies targeting DNA and RNA in Huntington's disease",
          url: "https://pubmed.ncbi.nlm.nih.gov/28920889/",
          publisher: "The Lancet Neurology (Wild & Tabrizi)",
          year: 2017,
        },
      ],
      tags: ["research", "somatic-instability", "msh3", "dna-repair", "onset"],
      evidence: "emerging",
    },
    {
      id: "rf-biomarkers",
      title: "Biomarkers: neurofilament light (NfL), mutant huntingtin, and imaging",
      summary:
        "Biomarkers are crucial to testing new HD therapies. Neurofilament light (NfL) in blood and CSF tracks neurodegeneration and predicts onset; mutant huntingtin in CSF shows whether a huntingtin-lowering drug is hitting its target; and MRI volumetrics track brain atrophy. Together they let trials read out earlier and more objectively.",
      detail:
        "Reliable biomarkers are a quiet but essential frontier, because they make disease-modifying trials feasible — providing objective, sensitive measures of whether a drug engages its target and affects the disease, often earlier than clinical scales can. Neurofilament light chain (NfL), released when neurons are damaged, is the standout: measurable in cerebrospinal fluid and, conveniently, in blood, it rises before and around onset, correlates with brain atrophy and clinical progression, predicts disease onset and decline, and can indicate whether a therapy is reducing neurodegeneration (as suggested in the AMT-130 and PTC518 programs). Mutant huntingtin protein measured in CSF serves as a 'target-engagement' biomarker — confirming, for example, that tominersen or PTC518 actually lowered the protein. Imaging biomarkers, especially volumetric MRI of caudate/striatal and whole-brain atrophy, track neurodegeneration sensitively over time and were central to natural-history studies. Emerging measures include other fluid markers and advanced imaging. These tools, developed largely through the observational platforms below, are what allow modern HD trials to enroll the right people, dose rationally, and detect effects — and they make the prospect of prevention trials in premanifest carriers realistic.",
      sources: [
        {
          label:
            "Neurofilament light protein in blood as a potential biomarker of neurodegeneration in Huntington's disease",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5507767/",
          publisher: "The Lancet Neurology / PMC (Byrne et al.)",
          year: 2017,
        },
        {
          label: "Neurofilament light protein in blood predicts regional atrophy in Huntington disease",
          url: "https://www.neurology.org/doi/10.1212/WNL.0000000000005005",
          publisher: "Neurology",
          year: 2018,
        },
      ],
      tags: ["research", "biomarkers", "nfl", "mutant-huntingtin", "mri"],
      evidence: "emerging",
    },
    {
      id: "rf-natural-history-platforms",
      title: "Natural-history platforms: Enroll-HD, TRACK-HD, and PREDICT-HD",
      summary:
        "Large observational studies — PREDICT-HD and TRACK-HD (premanifest and early HD) and the ongoing global Enroll-HD — have mapped how HD progresses, validated biomarkers and clinical measures, and built the participant networks and 'external control' data that make today's therapeutic trials possible.",
      detail:
        "Much of the progress toward treatments rests on rigorous natural-history research that charts how HD unfolds and equips trials with tools and participants. PREDICT-HD and TRACK-HD were landmark observational studies of premanifest gene carriers and early-HD patients that demonstrated measurable brain (caudate atrophy), cognitive, and motor changes years before clinical onset, and helped validate sensitive endpoints and biomarkers (including imaging and, later, NfL) for use in trials. Building on these, Enroll-HD — a large, global, longitudinal observational study and clinical research platform run by the CHDI Foundation — has enrolled tens of thousands of participants across many countries, standardizing data and biosamples, tracking the disease over time, connecting participants to trials, and crucially providing the high-quality 'external control' datasets used to interpret early-phase results (as in AMT-130 and PTC518). These platforms also support studies of disease modifiers, biomarkers, and the premanifest window where prevention might one day be tested. While observational research does not itself treat anyone, it is foundational infrastructure: it tells the field what 'normal' HD progression looks like, against which any candidate therapy must prove itself, and it embodies the contribution of thousands of families to the search for treatments.",
      sources: [
        {
          label: "Enroll-HD — a global clinical research platform for Huntington's disease",
          url: "https://enroll-hd.org/",
          publisher: "Enroll-HD (CHDI Foundation)",
        },
        {
          label:
            "Neurobiological Predictors of Huntington's Disease (PREDICT-HD)",
          url: "https://www.ninds.nih.gov/health-information/disorders/huntingtons-disease",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["research", "natural-history", "enroll-hd", "track-hd", "predict-hd"],
      evidence: "established",
    },
    {
      id: "rf-stem-cells",
      title: "Stem-cell research — promise, and a strong caution",
      summary:
        "Stem cells are studied in HD as lab models of the disease, as tools to make therapies, and as a possible future means to replace or protect neurons — but no stem-cell treatment for HD is proven or approved. Crucially, pay-for-treatment 'stem-cell clinics' offering unproven injections are a real danger to avoid.",
      detail:
        "Stem cells play several legitimate roles in HD research and one dangerous role in the marketplace. In research, induced pluripotent stem cells (iPSCs) derived from people with HD are invaluable for modeling the disease in the lab and screening potential drugs; stem cells are also used to manufacture and study therapies. As a treatment, the ideas of replacing lost striatal neurons (cell transplantation) or using cells to deliver protective factors have been explored for decades, including small human transplantation studies, but results have been inconsistent and no stem-cell or cell-replacement therapy has been proven effective or approved for HD — the challenges (getting the right cells to integrate correctly, durability, immune issues, and the fact that HD damages many brain regions) are formidable, and this remains investigational at best. The serious caution: outside legitimate, regulated clinical trials, commercial 'stem-cell clinics' market expensive, unproven, and unapproved stem-cell injections to desperate patients; these are not real trials, can cause harm, and are condemned by scientific and regulatory bodies. Families should access stem-cell science only through reputable, registered clinical trials and HD organizations, and should be deeply skeptical of any clinic charging for a stem-cell 'treatment' or 'cure' for HD.",
      sources: [
        {
          label:
            "ISSCR Statement on Unproven and Unapproved Stem Cell-based Interventions",
          url: "https://www.isscr.org/isscr-news/isscr-urges-fda-and-ema-to-enforce-regulation-of-clinics-offering-unproven-and-unapproved-stem-cell-based-interventions",
          publisher: "International Society for Stem Cell Research (ISSCR)",
        },
        {
          label: "Huntington's Disease",
          url: "https://www.ninds.nih.gov/health-information/disorders/huntingtons-disease",
          publisher: "NIH / National Institute of Neurological Disorders and Stroke",
        },
      ],
      tags: ["research", "stem-cells", "ipsc", "caution", "predatory-clinics"],
      evidence: "investigational",
      caution:
        "No stem-cell therapy for HD is proven or approved. Avoid pay-for-treatment 'stem-cell clinics' offering unproven injections — they can cause harm; access stem-cell science only via registered clinical trials.",
    },
  ],
});
