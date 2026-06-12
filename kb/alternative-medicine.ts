import { defineSection } from "./types.js";

/**
 * Complementary & alternative approaches — evidence-graded, with safety flags.
 * Like other incurable diseases, HD attracts unproven and sometimes predatory
 * "alternative" marketing. This section is deliberately skeptical: it explains
 * what is and isn't supported, flags real risks (interactions, cost, false
 * hope, dangerous practices), and stresses that nothing here replaces standard
 * care or slows the disease.
 */
export const alternativeMedicine = defineSection({
  id: "alternative-medicine",
  title: "Complementary & Alternative Approaches",
  description:
    "An evidence-graded, skeptical look at complementary and alternative approaches in HD — supplements (creatine, CoQ10, vitamin E, omega-3s), diets, cannabis/CBD, and mind-body therapies — with honest appraisal of weak or negative evidence and clear safety warnings, plus the predatory 'cures' to avoid. Nothing here slows HD or replaces standard care.",
  entries: [
    {
      id: "am-overview-skepticism",
      title: "How to think about alternative HD treatments",
      summary:
        "An incurable disease draws many unproven 'alternative' treatments. Some complementary therapies genuinely help symptoms and wellbeing; none has been shown to slow HD. Use them as add-ons (with the care team informed), never as replacements, and watch for cost, interactions, false hope, and outright scams.",
      detail:
        "Facing a serious, incurable illness, it is completely understandable that people with HD and their families explore complementary and alternative medicine (CAM). A clear framework helps separate the helpful from the useless or harmful. First, distinguish goals: some complementary approaches can genuinely improve comfort, mood, sleep, and quality of life (the mind-body and supportive therapies below), but none has been proven to slow or stop HD itself. Second, 'complementary' (used alongside standard care, with the team informed) differs fundamentally from 'alternative' (used instead of it) — replacing proven, beneficial care (symptom medications, therapy, nutrition, mental-health treatment) with unproven remedies can cause real harm. Third, watch for red flags: claims to 'cure,' 'reverse,' or 'heal' HD, secret or proprietary formulas, large out-of-pocket costs, testimonials instead of trial evidence, and providers who discourage standard care. Fourth, even 'natural' supplements can interact with medications, have side effects, and lack quality control. Finally, tell the care team about anything being taken. Reputable sources — HD clinics, HD organizations, and the NIH's NCCIH — can help check claims, and the rigorous failures of creatine and coenzyme Q10 (below) show why HD-specific evidence, not plausibility, must guide use.",
      sources: [
        {
          label: "Complementary, Alternative, or Integrative Health: What's In a Name?",
          url: "https://www.nccih.nih.gov/health/complementary-alternative-or-integrative-health-whats-in-a-name",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
        {
          label: "Huntington's disease",
          url: "https://www.nhs.uk/conditions/huntingtons-disease/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["alternative-medicine", "framework", "skepticism", "safety"],
      evidence: "no-convincing-evidence",
      caution:
        "No complementary or alternative therapy has been shown to slow HD. Never replace proven treatment with an unproven remedy, and tell your care team about anything you take.",
    },
    {
      id: "am-supplements",
      title: "Supplements: creatine, coenzyme Q10, vitamin E, and omega-3s",
      summary:
        "Many supplements have been tried in HD on antioxidant or energy-metabolism rationales — creatine, coenzyme Q10, vitamin E, omega-3 (ethyl-EPA), and others — but rigorous trials (including the large CREST-E and 2CARE studies) have not shown they slow the disease. They are not recommended as treatments, and high doses carry their own risks.",
      detail:
        "Because oxidative stress and impaired energy metabolism are part of HD biology, antioxidant and 'neuroprotective' supplements are among the most commonly tried alternative approaches — but the evidence does not support them as treatments. Creatine was definitively tested in the large CREST-E trial and did not slow HD (and caused more gastrointestinal side effects). High-dose coenzyme Q10 (CoQ10) was tested in the large 2CARE trial and likewise showed no benefit, stopped early for futility. Vitamin E and other antioxidants have not demonstrated meaningful benefit in controlled HD studies, and ethyl-EPA (an omega-3 fatty-acid derivative) failed to show convincing benefit in HD trials. Numerous other supplements and proprietary 'brain formulas' lack credible evidence of disease-modifying effect in HD. Beyond ineffectiveness, cautions apply: megadose supplements can have side effects and toxicities, can interact with medications, are poorly regulated for quality and purity, and can be costly. A reasonable, evidence-based stance is to correct any genuine nutritional deficiencies and maintain good overall nutrition and adequate calories (which genuinely matters in HD; see the therapies section) under a dietitian's guidance, while not relying on supplements as treatment. Discuss any supplement with the care team.",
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
      tags: ["alternative-medicine", "supplements", "creatine", "coq10", "antioxidants"],
      evidence: "no-convincing-evidence",
    },
    {
      id: "am-diet",
      title: "Special diets — and the nutrition fact that does matter",
      summary:
        "No special 'HD diet' (ketogenic, alkaline, restrictive cleanses, proprietary regimens) is proven to slow HD, and restrictive or low-calorie diets can be harmful by worsening the weight loss that predicts faster decline. The genuinely important, evidence-based point is the opposite: maintaining weight with enough calories.",
      detail:
        "Various special diets are promoted for HD — ketogenic, 'alkaline,' anti-inflammatory, raw-food, and assorted restrictive or proprietary protocols. None has been shown in rigorous trials to slow HD progression, and some carry a specific danger: restrictive or low-calorie regimens can worsen the unintended weight loss that is itself linked to faster decline in HD. This is where the evidence flips the usual diet narrative. The nutrition fact that genuinely matters in HD is maintaining body weight and getting enough calories and protein — people who keep their weight up tend to do better, and being underweight is associated with worse outcomes (which is why high-calorie nutrition and, when needed, feeding tubes are part of standard care; see the therapies section). So evidence-based 'diet' advice in HD is closer to 'eat enough, energy-dense food to maintain weight, with dietitian support' than to any fashionable restrictive plan. There is legitimate early research interest in metabolic strategies, but proprietary 'HD diets' marketed as treatments should be viewed skeptically and discussed with the dietitian and care team — especially before adopting anything restrictive, which could do real harm in a disease defined partly by calorie deficit.",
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
      tags: ["alternative-medicine", "diet", "ketogenic", "nutrition", "weight"],
      evidence: "no-convincing-evidence",
      caution:
        "Restrictive or low-calorie diets can be dangerous in HD by worsening weight loss. Do not adopt a restrictive 'HD diet' without dietitian/care-team input.",
    },
    {
      id: "am-cannabis-cbd",
      title: "Cannabis and CBD",
      summary:
        "Cannabis and CBD do not slow HD, and evidence for treating HD symptoms is limited and weak. Cannabinoids are sometimes used for symptoms like anxiety, sleep, appetite, or possibly chorea/dystonia, but data in HD are scant. Use should be discussed with the care team, mindful of legality, side effects, and interactions.",
      detail:
        "Interest in cannabis and CBD (cannabidiol) for HD is common, but the honest evidence picture is thin. There is no good evidence that cannabis or CBD slows or modifies HD, and high-quality clinical-trial evidence for relieving HD symptoms specifically is limited; small studies of cannabinoids for HD chorea or other features have not established clear benefit. Some people use cannabinoids for symptomatic relief of anxiety, agitation, sleep problems, pain, or poor appetite (the last potentially relevant given HD's weight loss), and a cannabinoid effect on movement or dystonia is biologically plausible but not well demonstrated in HD. As a symptomatic, quality-of-life tool — not a disease treatment — cannabinoids may have a place for some individuals, but expectations should be modest. Practical cautions apply: legal status varies widely; products vary greatly in composition, dose, and quality (especially unregulated CBD products); side effects include sedation, dizziness, and cognitive effects (concerning in a disease that already impairs cognition and balance); and drug interactions are possible. Anyone considering cannabis or CBD for HD symptoms should discuss it with their care team to weigh benefits, risks, form, dose, and legality, rather than expecting disease-modifying effects.",
      sources: [
        {
          label: "Cannabis (Marijuana) and Cannabinoids: What You Need To Know",
          url: "https://www.nccih.nih.gov/health/cannabis-marijuana-and-cannabinoids-what-you-need-to-know",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
      ],
      tags: ["alternative-medicine", "cannabis", "cbd", "symptomatic"],
      evidence: "preliminary",
    },
    {
      id: "am-mind-body",
      title: "Mind-body and physical complementary therapies",
      summary:
        "Massage, gentle adapted yoga or tai chi, mindfulness and relaxation, music and art therapy, and similar approaches won't affect HD itself, but can ease stress, low mood, stiffness, and tension and support wellbeing — making them reasonable, low-risk complements to standard care when adapted to ability and safety.",
      detail:
        "Mind-body and hands-on complementary therapies are among the safest and most reasonable to consider in HD — not as treatments for the disease but as supports for comfort, mood, and quality of life. Massage and gentle bodywork can ease muscle tension, stiffness (relevant as rigidity and dystonia develop), pain, and stress, and provide comforting human contact. Mindfulness, meditation, relaxation, and breathing practices can help with anxiety and low mood and support coping, which meaningfully affect quality of life in HD. Adapted, very gentle yoga or tai-chi-style movement, guided by therapists and carefully matched to the person's abilities and safety (balance, falls, and cognitive limits matter), may aid flexibility, relaxation, and a sense of agency, overlapping with the benefits of supervised exercise. Music and art therapy can support emotional expression, engagement, and connection — valuable as communication changes. The key framing: these are complements that can enhance wellbeing alongside standard care, must be adapted to the person's physical and cognitive limitations and safety, and should be chosen for comfort and quality of life rather than expected to alter the disease. Their low risk when sensibly applied is exactly what distinguishes them from costly or dangerous 'alternative cures.'",
      sources: [
        {
          label: "Complementary, Alternative, or Integrative Health: What's In a Name?",
          url: "https://www.nccih.nih.gov/health/complementary-alternative-or-integrative-health-whats-in-a-name",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
        {
          label: "Community & Social Support",
          url: "https://hdsa.org/find-help/community-social-support/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["alternative-medicine", "mind-body", "massage", "yoga", "music-therapy", "wellbeing"],
      evidence: "mixed",
    },
    {
      id: "am-dangerous-unproven",
      title: "Dangerous and predatory 'cures' to avoid",
      summary:
        "Some 'alternative' HD offerings are not merely useless but harmful or exploitative: pay-for-treatment stem-cell clinics, chelation and 'detox' regimens, miracle-cure products, and anyone urging abandonment of standard care. Watch for cure claims, secrecy, urgency, and high costs — and verify with the care team.",
      detail:
        "Beyond the merely unproven, a category of 'alternative' HD treatments is actively harmful or predatory, and recognizing them protects families from physical, financial, and emotional harm. Examples include: commercial 'stem-cell clinics' that charge large fees for unapproved, unproven injections (these are not legitimate trials and can cause serious injury — see the research-frontiers stem-cell entry); chelation therapy and 'detox'/cleanse regimens sold on the false premise that HD is caused by toxins to flush out (HD is caused by a known gene, not toxins); expensive proprietary supplement cocktails and 'miracle cures' marketed directly to desperate patients; and any practitioner who urges abandoning standard care (symptom medications, therapy, nutrition, the HD clinic) for their product. Hallmarks to watch for: explicit promises to 'cure,' 'reverse,' or 'heal' HD; reliance on testimonials rather than published trial evidence; secret or proprietary formulas; pressure and urgency; large out-of-pocket costs; and discouragement of conventional treatment or second opinions. The protective steps are simple: be skeptical of cure claims for a disease that has none yet, verify anything with the HD care team and reputable organizations, access experimental science only through registered clinical trials, and never stop proven care for an unproven promise. Hope is healthy; exploitation of that hope is what to guard against.",
      sources: [
        {
          label:
            "ISSCR Statement on Unproven and Unapproved Stem Cell-based Interventions",
          url: "https://www.isscr.org/isscr-news/isscr-urges-fda-and-ema-to-enforce-regulation-of-clinics-offering-unproven-and-unapproved-stem-cell-based-interventions",
          publisher: "International Society for Stem Cell Research (ISSCR)",
        },
        {
          label: "Complementary, Alternative, or Integrative Health: What's In a Name?",
          url: "https://www.nccih.nih.gov/health/complementary-alternative-or-integrative-health-whats-in-a-name",
          publisher: "NIH / National Center for Complementary and Integrative Health",
        },
      ],
      tags: ["alternative-medicine", "predatory", "stem-cell-clinics", "safety", "caution"],
      evidence: "no-convincing-evidence",
      caution:
        "Be especially wary of pay-for-treatment stem-cell clinics, 'detox'/chelation, and any product promising to cure or reverse HD, or anyone urging you to stop standard care.",
    },
  ],
});
