import { defineSection } from "./types.js";

/**
 * Genetics & predictive testing — the dimension that sets HD apart. Because a
 * single gene test can tell an at-risk but healthy person whether they will
 * almost certainly develop an incurable disease decades from now, HD genetic
 * testing carries unusual ethical, psychological, and family weight. This
 * section covers diagnostic vs predictive testing, the established multi-step
 * counseling protocol, the deeply personal decision of whether to test, testing
 * of minors, reproductive options (PGD, prenatal, exclusion testing), genetic
 * discrimination protections, and what results mean for relatives.
 *
 * Educational synthesis — these are profoundly personal decisions that belong
 * with the individual, their family, and qualified genetic counselors.
 */
export const geneticsTesting = defineSection({
  id: "genetics-testing",
  title: "Genetics & Predictive Testing",
  description:
    "How HD genetic testing works and why it is ethically weighty: diagnostic vs predictive/presymptomatic testing, the established multi-step counseling protocol, the deeply personal decision of whether to learn one's status, testing of minors, reproductive options (PGD, prenatal, exclusion testing), genetic-discrimination protections, and the implications of results for relatives.",
  entries: [
    {
      id: "gt-diagnostic-vs-predictive",
      title: "Types of HD genetic testing",
      summary:
        "The same blood test means very different things in different settings: diagnostic (confirming HD in someone with symptoms), predictive/presymptomatic (testing a healthy at-risk person), prenatal (testing a pregnancy), and preimplantation (testing IVF embryos). Each has its own counseling and ethical considerations.",
      detail:
        "A single, highly accurate test — counting CAG repeats in the HTT gene from a blood sample — underlies several distinct kinds of testing. Diagnostic (confirmatory) testing is done in a person who already has symptoms suggestive of HD, to confirm the diagnosis; it is relatively straightforward ethically, though still done with counseling. Predictive (presymptomatic) testing is offered to a healthy adult who is at risk (typically with an affected parent) and wants to know whether they carry the expansion — this is the ethically weighty form, because it can foretell an incurable future disease in someone currently well. Prenatal testing examines a fetus (via chorionic villus sampling or amniocentesis) when a parent is a carrier or at risk. Preimplantation genetic diagnosis (PGD) tests embryos created by IVF so that only unaffected embryos are transferred. There is also 'exclusion testing,' a special prenatal/PGD approach for at-risk people who do not want to learn their own status. The type of testing determines the counseling pathway, the consent process, and the ethical questions involved.",
      sources: [
        {
          label: "Genetic Testing Protocol for Huntington's Disease",
          url: "https://hdsa.org/wp-content/uploads/2015/02/HDSA-Gen-Testing-Protocol-for-HD.pdf",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
      ],
      tags: ["genetics", "testing", "diagnostic", "predictive", "prenatal"],
    },
    {
      id: "gt-predictive-testing-protocol",
      title: "The predictive-testing protocol",
      summary:
        "Predictive testing for HD follows an established, deliberately careful multi-step protocol — pre-test genetic counseling (often over several sessions), informed consent, the option to stop at any point, in-person result disclosure, and structured follow-up support — first set out in international guidelines in the 1990s.",
      detail:
        "Because a predictive HD result is irreversible knowledge with lifelong implications, the field developed a structured, multidisciplinary protocol — codified in international guidelines (originally by the International Huntington Association and World Federation of Neurology in 1994, since updated). Core elements include: testing only at the explicit, voluntary request of the at-risk person (no pressure from family, employers, or insurers); pre-test genetic counseling, usually across more than one session, covering the inheritance, what each possible result would and would not mean, the absence (so far) of preventive treatment, and the potential psychological, family, financial, and insurance consequences; a neurological/psychological assessment and attention to current mental health and support; fully informed consent, with the explicit right to withdraw at any stage, even after the blood is drawn; disclosure of results in person, never by phone or mail; and planned follow-up support regardless of the result. Many programs encourage bringing a support person and discourage testing during acute crisis. The protocol exists to protect autonomy and wellbeing, not to gatekeep — but it reflects how seriously the HD community takes this decision.",
      sources: [
        {
          label: "Genetic Testing Protocol for Huntington's Disease",
          url: "https://hdsa.org/wp-content/uploads/2015/02/HDSA-Gen-Testing-Protocol-for-HD.pdf",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
      ],
      tags: ["genetics", "predictive-testing", "counseling", "protocol", "informed-consent"],
    },
    {
      id: "gt-deciding-whether-to-test",
      title: "Deciding whether to be tested — a personal choice",
      summary:
        "There is no right answer. Most at-risk people choose NOT to have predictive testing (uptake is often only around 5–20%). Reasons to test include planning and relief from uncertainty; reasons not to include the burden of certain bad news with no cure, and insurance or psychological concerns. The choice is the individual's alone.",
      detail:
        "Whether to learn one's HD status is one of the hardest decisions in medicine, and there is no medically 'correct' choice — because no treatment yet prevents HD, testing offers information, not a health intervention. In practice, a striking finding is that the majority of at-risk adults choose not to be tested: uptake of predictive testing is commonly reported in the range of only about 5–20%. People who choose to test often cite the wish to plan careers, relationships, finances, and family; to relieve the corrosive weight of not knowing; or to inform reproductive decisions. People who choose not to test often cite the unbearability of a certain, untreatable diagnosis hanging over decades of health; fear of depression or hopelessness; concern about insurance, employment, or privacy; the effect on relationships; or simply a preference to live without that knowledge. Some change their minds over time, or test when a concrete trigger (such as planning a pregnancy) arises. Good counseling supports whatever the person decides and never pushes toward testing. A decision to defer or decline is fully legitimate.",
      sources: [
        {
          label: "Genetic Testing Protocol for Huntington's Disease",
          url: "https://hdsa.org/wp-content/uploads/2015/02/HDSA-Gen-Testing-Protocol-for-HD.pdf",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Huntington's disease",
          url: "https://www.nhs.uk/conditions/huntingtons-disease/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["genetics", "decision-making", "at-risk", "predictive-testing", "uptake"],
      caution:
        "The decision to have or decline predictive testing is the at-risk person's alone — free from pressure by family, employers, or insurers — and is best made with genetic counseling.",
    },
    {
      id: "gt-counseling-psychological-support",
      title: "Genetic counseling and psychological support",
      summary:
        "Genetic counseling is central to HD testing — before, during, and after. Trained counselors help people understand risks and results, anticipate emotional impact, and access support. Updated guidelines stress that emotional support after result disclosure matters regardless of whether the news is 'good' or 'bad.'",
      detail:
        "Genetic counseling is woven through every stage of HD testing because the issues are as much emotional and relational as they are technical. Counselors (genetic counselors, clinical geneticists, and HD-clinic teams) explain the inheritance pattern, the meaning and uncertainty of possible results (including intermediate and reduced-penetrance findings), the lack of preventive treatment so far, and the implications for relatives and reproduction; they also assess psychological readiness and support systems and connect people to mental-health care and peer support. The emotional impact of results is not simply proportional to the result: a 'gene-negative' result can bring relief but also survivor guilt toward affected siblings, while a 'gene-positive' result, though feared, is something many people ultimately integrate and cope with, especially with support. Updated predictive-testing guidance emphasizes the clinician's responsibility to facilitate emotional support after disclosure regardless of the outcome. Studies over decades generally find that catastrophic outcomes after testing are uncommon when this careful, supported process is followed, but distress is real and individual, making follow-up essential.",
      sources: [
        {
          label: "Lessons learned from 30 years of presymptomatic testing in Huntington disease",
          url: "https://www.sciencedirect.com/science/article/abs/pii/S003537872500582X",
          publisher: "Revue Neurologique (Elsevier)",
          year: 2025,
        },
        {
          label: "Genetic Testing Protocol for Huntington's Disease",
          url: "https://hdsa.org/wp-content/uploads/2015/02/HDSA-Gen-Testing-Protocol-for-HD.pdf",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["genetics", "counseling", "psychological-support", "disclosure"],
    },
    {
      id: "gt-testing-of-minors",
      title: "Testing of children and minors",
      summary:
        "Predictive testing of asymptomatic children for HD is generally NOT recommended. Because there is no childhood benefit (no preventive treatment) and the result would remove the child's future right to choose, guidelines advise waiting until the person is an adult who can decide for themselves — unless the child has symptoms suggesting juvenile HD.",
      detail:
        "International guidelines and professional societies advise against predictive (presymptomatic) genetic testing of asymptomatic minors for adult-onset conditions like HD. The reasoning is rooted in the child's autonomy and welfare: there is no medical benefit to knowing in childhood because nothing can be done to prevent HD, and testing would foreclose the individual's future right to make this momentous decision — including the right not to know — once they are an adult. There are also concerns about the psychological burden on a child, effects on family dynamics and the child's self-image, and potential stigma or discrimination. The recommended approach is to defer predictive testing until the at-risk person reaches adulthood and can give informed consent for themselves, with counseling. The important exception is diagnostic testing of a child who already has symptoms compatible with juvenile HD: there, testing is appropriate to explain the child's clinical condition and guide care. Families with questions about a child's symptoms or about how and when to discuss HD risk with children are supported by HD clinics and counselors.",
      sources: [
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
        {
          label: "Genetic Testing Protocol for Huntington's Disease",
          url: "https://hdsa.org/wp-content/uploads/2015/02/HDSA-Gen-Testing-Protocol-for-HD.pdf",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["genetics", "minors", "children", "ethics", "autonomy"],
    },
    {
      id: "gt-family-planning-pgd",
      title: "Family planning: PGD, prenatal testing, and other options",
      summary:
        "Carriers and at-risk people who want children have several options to avoid passing on HD: preimplantation genetic diagnosis (PGD with IVF) to transfer only unaffected embryos, prenatal testing, using donor egg/sperm, adoption, or accepting the 50% risk. PGD lets a couple have an unaffected biological child but involves IVF's costs and demands.",
      detail:
        "For people who carry or are at risk of carrying the HD expansion, reproductive genetic options can prevent transmission to children. Preimplantation genetic diagnosis (PGD/PGT-M) combines IVF with genetic testing of early embryos so that only embryos without the expansion are transferred, allowing a couple to have an unaffected biological child; it avoids termination of a pregnancy but requires IVF, with its medical demands, costs, and per-cycle success rates (delivery rates per transfer are modest, so more than one cycle may be needed). Prenatal testing (chorionic villus sampling or amniocentesis) tests an established pregnancy, raising the possibility of a decision about continuation if the fetus carries the expansion. Other routes include using donor eggs or sperm from a non-carrier, adoption, choosing not to have biological children, or proceeding with the 50% risk. Each option carries practical, ethical, emotional, and (for many) financial and access considerations, and choices are deeply personal. Genetic counseling and fertility specialists help couples understand and navigate them.",
      sources: [
        {
          label:
            "Preimplantation genetic diagnosis (PGD) for Huntington's disease: the experience of three European centres",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3306852/",
          publisher: "European Journal of Human Genetics / PMC (NIH)",
          year: 2012,
        },
        {
          label: "Huntington Disease (GeneReviews)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK1305/",
          publisher: "GeneReviews (NCBI Bookshelf)",
        },
      ],
      tags: ["genetics", "family-planning", "pgd", "ivf", "prenatal", "reproduction"],
    },
    {
      id: "gt-exclusion-testing",
      title: "Exclusion testing — having children without learning your own status",
      summary:
        "Exclusion testing lets an at-risk person reduce a future child's risk WITHOUT revealing the parent's own status. It tracks whether the embryo or fetus inherited chromosomes from the affected vs unaffected grandparent. It avoids disclosing the parent's risk but has a notable drawback: some unaffected pregnancies/embryos may be excluded.",
      detail:
        "Exclusion testing addresses a specific dilemma: an at-risk person who does not want to know their own HD status but does want to avoid passing the gene to a child. Rather than testing for the expansion directly, exclusion testing uses linked genetic markers to determine whether the embryo or fetus inherited the relevant chromosome 4 region from the at-risk parent's affected grandparent (high risk) or unaffected grandparent (low risk) — without ever revealing whether the at-risk parent themselves carries the expansion. Its advantage is preserving the parent's choice not to know. Its well-recognized drawback is that, because the at-risk parent has only a 50% chance of carrying the gene, about half of the embryos or pregnancies flagged as 'high risk' would actually be unaffected, yet may be excluded or not transferred — meaning some genetically unaffected embryos/pregnancies are forgone, which raises ethical concerns for some people and clinics. Exclusion testing can be done prenatally or via PGD. It is one more option that genetic counseling helps families weigh against direct testing.",
      sources: [
        {
          label:
            "Preimplantation genetic diagnosis for Huntington's disease with exclusion testing",
          url: "https://www.nature.com/articles/5200865",
          publisher: "European Journal of Human Genetics",
          year: 2002,
        },
        {
          label:
            "Preimplantation genetic diagnosis (PGD) for Huntington's disease: the experience of three European centres",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3306852/",
          publisher: "European Journal of Human Genetics / PMC (NIH)",
          year: 2012,
        },
      ],
      tags: ["genetics", "exclusion-testing", "pgd", "prenatal", "ethics"],
    },
    {
      id: "gt-genetic-discrimination",
      title: "Genetic discrimination, privacy, and the law",
      summary:
        "Fear of discrimination — in health insurance, life insurance, or employment — is a real reason some people avoid testing. In the US, the Genetic Information Nondiscrimination Act (GINA) and the ACA bar genetic discrimination in health insurance and employment, but GINA does NOT cover life, disability, or long-term-care insurance.",
      detail:
        "Concerns about how a genetic result might be used are legitimate and influence many decisions about testing. In the United States, the Genetic Information Nondiscrimination Act of 2008 (GINA) prohibits health insurers from using genetic information to deny coverage or set premiums and prohibits employers from using it in hiring, firing, or job decisions; the Affordable Care Act further bars health insurers from denying coverage or charging more for pre-existing conditions. Importantly, however, GINA has gaps: it does not apply to life insurance, disability insurance, or long-term-care insurance, where insurers may, in many jurisdictions, ask about genetic test results or family history — so a predictive result could affect access to or cost of those products. Protections vary by country and by US state (some states add further safeguards), and the legal landscape evolves. Genetic counselors routinely discuss these practical implications, and some people choose to settle insurance matters before testing. Privacy of genetic data — including in direct-to-consumer testing and research databases — is a related consideration. None of this is medical advice, but awareness of the legal and financial context is part of informed decision-making.",
      sources: [
        {
          label: "Genetic Discrimination",
          url: "https://www.genome.gov/about-genomics/policy-issues/Genetic-Discrimination",
          publisher: "NIH / National Human Genome Research Institute",
        },
        {
          label: "Genetic Testing Protocol for Huntington's Disease",
          url: "https://hdsa.org/wp-content/uploads/2015/02/HDSA-Gen-Testing-Protocol-for-HD.pdf",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["genetics", "discrimination", "gina", "insurance", "privacy"],
      caution:
        "Legal protections differ by country and US state and change over time, and GINA does not cover life, disability, or long-term-care insurance — check current specifics with a counselor or qualified advisor.",
    },
  ],
});
