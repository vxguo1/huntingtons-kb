import { defineSection } from "./types.js";

/**
 * Patient care — caring well across HD's long trajectory and at its end. The
 * comfort-and-quality-of-life focus; the especially important early advance
 * care planning (because cognition declines); decision-making capacity and
 * surrogate decisions; the hard choices (feeding tubes, hospitalization,
 * resuscitation); palliative care alongside the illness; late-stage and
 * end-of-life/hospice care; psychiatric-crisis and suicide-risk safety with
 * crisis resources; wellbeing and dignity; and verified support organizations.
 *
 * Educational synthesis — not a care plan. Crisis resources are included; in an
 * emergency contact local emergency services.
 */
export const patientCare = defineSection({
  id: "patient-care",
  title: "Patient Care, Planning & End of Life",
  description:
    "Caring across HD's long trajectory and at its end: the comfort/quality-of-life focus, the especially important early advance care planning, decision-making capacity, hard choices (feeding tubes, hospitalization, resuscitation), palliative and hospice/end-of-life care, psychiatric-crisis and suicide-risk safety with crisis resources, wellbeing and dignity, and verified support organizations.",
  entries: [
    {
      id: "pc-trajectory-comfort-goals",
      title: "Caring across a long trajectory: comfort and goals of care",
      summary:
        "HD's decades-long course means care is a marathon focused on comfort, function, and quality of life rather than cure. Good care anticipates the next stage, manages symptoms proactively, and keeps decisions aligned with the person's values — which is why goals-of-care conversations recur throughout, not just at the end.",
      detail:
        "Because HD cannot yet be cured or slowed, the orientation of care is to maximize comfort, function, dignity, and quality of life across a long, progressive illness — supporting the person and family at each stage. Practically, this means proactive, anticipatory care: managing chorea, mood, sleep, pain, weight, swallowing, and safety before they become crises; planning equipment and support ahead of need; and regularly revisiting what matters most to the person as the disease changes. Goals-of-care conversations are not a single end-of-life event but a recurring thread — what the person wants from treatment, where they want to be cared for, what trade-offs (for example, between alertness and symptom control) they prefer — revisited as circumstances and capacity evolve. This framing helps families and clinicians make countless smaller decisions coherently and humanely, and it pairs naturally with early advance care planning (next entry). Throughout, the person with HD should be kept at the center: included, respected, and supported to live as fully and comfortably as possible at every stage, with the care team and family adapting as the trajectory unfolds.",
      sources: [
        {
          label: "Palliative Care in Huntington Disease: Personal Reflections and a Review of the Literature",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5395679/",
          publisher: "Tremor and Other Hyperkinetic Movements / PMC (NIH)",
          year: 2017,
        },
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
      ],
      tags: ["patient-care", "comfort", "quality-of-life", "goals-of-care"],
    },
    {
      id: "pc-advance-care-planning",
      title: "Early advance care planning — especially important in HD",
      summary:
        "Because HD progressively impairs cognition and decision-making, advance care planning is especially valuable done EARLY — while the person can still express their wishes about future treatment, feeding tubes, ventilation/resuscitation, place of care, and who should decide for them. Early planning keeps choices in the person's own hands.",
      detail:
        "Advance care planning (ACP) matters in every serious illness, but HD makes it especially important to do early, because the disease steadily erodes cognition, insight, and ultimately the capacity to make and communicate complex decisions. Doing ACP while the person can still participate lets them shape their own future care: documenting values and preferences, completing an advance directive or living will, appointing a healthcare proxy/power of attorney, and discussing specific likely decisions — feeding tubes for when swallowing fails, hospitalization and intensive treatment versus comfort-focused care, resuscitation preferences (and documents such as POLST/MOLST or a DNACPR where applicable), and preferred place of care and death. These conversations are best revisited over time as the illness and the person's wishes evolve, and involve the family and care team so that everyone understands the plan. Early ACP reduces crisis decisions made by exhausted families without guidance, lessens conflict, and — most importantly — keeps the person's own voice and values in control of their care even after they can no longer speak for themselves. HD clinics, palliative-care teams, and social workers can facilitate it sensitively.",
      sources: [
        {
          label: "Palliative Care in Huntington Disease: Personal Reflections and a Review of the Literature",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5395679/",
          publisher: "Tremor and Other Hyperkinetic Movements / PMC (NIH)",
          year: 2017,
        },
        {
          label: "Huntington's disease",
          url: "https://www.nhs.uk/conditions/huntingtons-disease/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["patient-care", "advance-care-planning", "advance-directive", "capacity", "early"],
    },
    {
      id: "pc-decision-capacity-surrogate",
      title: "Decision-making capacity and surrogate decisions",
      summary:
        "HD gradually reduces the capacity to make complex decisions, often before families realize it (and insight is frequently impaired). Care involves assessing capacity for specific decisions, supporting the person to decide for as long as possible, and, when capacity is lost, surrogate decision-makers guided by the person's prior wishes.",
      detail:
        "Decision-making capacity in HD is not all-or-nothing: it is decision-specific (someone may manage simple choices but not complex financial or medical ones) and declines over time, often alongside reduced insight (anosognosia) that can mask the loss. Good care respects autonomy by supporting the person to make their own decisions for as long as possible — simplifying information, allowing time, and involving them in choices that affect them — while recognizing when a particular decision exceeds current capacity. Formal capacity assessment, neuropsychological input, and clear documentation help, as do legal arrangements (durable power of attorney for health and finances, set up early) so that a trusted, designated surrogate can step in smoothly. When the person can no longer decide, surrogate decision-makers are guided first by the person's previously expressed wishes (advance directives, prior conversations) and then by their best interests, ideally in partnership with the care team. Handling capacity transitions thoughtfully — neither over-riding a person who can still choose nor leaving an incapacitated person without a clear decision-maker — protects dignity and prevents both harm and conflict. This is a recurring, evolving issue across HD, not a one-time determination.",
      sources: [
        {
          label: "Huntington Disease (StatPearls)",
          url: "https://www.ncbi.nlm.nih.gov/books/NBK559166/",
          publisher: "NCBI Bookshelf / NIH",
          year: 2024,
        },
        {
          label: "International Guidelines for the Treatment of Huntington's Disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618900/",
          publisher: "Frontiers in Neurology / PMC (NIH)",
          year: 2019,
        },
      ],
      tags: ["patient-care", "capacity", "surrogate", "autonomy", "decision-making"],
    },
    {
      id: "pc-palliative-care",
      title: "Palliative care alongside the illness",
      summary:
        "Palliative care — specialist support focused on comfort, symptom relief, and quality of life — is valuable in HD well before the end of life, running alongside other care. It helps with complex symptoms, difficult decisions, psychological and family support, and planning, and is increasingly recognized as under-used in HD.",
      detail:
        "Palliative care is specialized care aimed at relieving symptoms and stress and improving quality of life for people with serious illness and their families, and it can — and increasingly should — be involved in HD long before the final months, alongside neurological and other care, rather than only at the very end. In HD it adds value by helping manage complex, refractory symptoms (pain, agitation, distressing chorea, secretions, breathlessness, psychiatric symptoms); supporting hard decisions and advance care planning (feeding tubes, hospitalization, goals of care); attending to psychological, existential, and family needs across a long illness; and coordinating care. Reviews note that palliative care is under-utilized in HD and that the field is still defining HD's unique palliative needs — complicated by HD's variability, young age, psychiatric and cognitive features, and the lack of clear prognostic criteria. A 'primary palliative care' approach (palliative principles delivered by the HD team) plus specialist palliative referral for complex situations is a practical model. Introducing palliative care as an extra layer of support — not as 'giving up' — helps dispel the common misconception and brings real benefit to comfort and quality of life through the illness.",
      sources: [
        {
          label:
            "A Scoping Review of Palliative Care for Adults with Huntington's Disease: Current Practice and Future Directions",
          url: "https://pubmed.ncbi.nlm.nih.gov/34847736/",
          publisher: "Journal of Palliative Medicine",
          year: 2022,
        },
        {
          label: "Palliative Care in Huntington Disease: Personal Reflections and a Review of the Literature",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5395679/",
          publisher: "Tremor and Other Hyperkinetic Movements / PMC (NIH)",
          year: 2017,
        },
      ],
      tags: ["patient-care", "palliative-care", "symptom-relief", "quality-of-life"],
    },
    {
      id: "pc-late-stage-end-of-life",
      title: "Late-stage and end-of-life care",
      summary:
        "In late-stage HD people become fully dependent, with severe motor impairment, minimal communication, swallowing failure, and weight loss; death is most often from pneumonia (frequently aspiration) or other complications. Hospice and comfort-focused care support dignity and symptom relief at the end of life.",
      detail:
        "Late-stage HD (Shoulson–Fahn stage V) involves near-total dependence: profound motor impairment (often rigidity and immobility), severe cognitive decline, very limited or absent speech, unsafe swallowing, weight loss, incontinence, and high vulnerability to complications. The most common causes of death are pneumonia — frequently aspiration pneumonia from swallowing failure — and other complications such as other infections, and the consequences of falls or poor nutrition; cardiovascular causes also occur. Care in this stage is comfort-focused: meticulous attention to positioning and skin/pressure care, secretion and breathing comfort, pain and agitation management, mouth care, and gentle, dignified personal care, with decisions about nutrition/hydration and treatment of infections guided by the advance care plan and goals of care. Hospice care — appropriate when life expectancy is judged to be roughly six months or less — provides expert symptom management, psychosocial and spiritual support, and family support, in the home, a care facility, or a hospice setting; prognostication in HD is difficult, so referral conversations should happen early. Throughout, the aims are comfort, dignity, honoring the person's previously expressed wishes, and supporting the family through dying and bereavement.",
      sources: [
        {
          label: "Aspiration pneumonia and death in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3269785/",
          publisher: "PLoS Currents / PMC (NIH)",
          year: 2012,
        },
        {
          label: "Palliative care in advanced Huntington's disease: a scoping review",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10155365/",
          publisher: "BMC Palliative Care / PMC (NIH)",
          year: 2023,
        },
      ],
      tags: ["patient-care", "end-of-life", "late-stage", "hospice", "comfort"],
    },
    {
      id: "pc-psychiatric-crisis-suicide-safety",
      title: "Psychiatric crisis and suicide-risk safety",
      summary:
        "Given HD's elevated suicide risk and possible psychiatric crises (severe depression, agitation, psychosis), families need a safety plan: recognize warning signs, ask directly about suicidal thoughts, reduce access to means, know crisis resources, and seek urgent help when needed. Suicidal thoughts are an emergency.",
      detail:
        "Because suicide risk is elevated in HD and crises can occur — severe depression, dangerous agitation or aggression, psychosis, or acute suicidality, especially around high-risk transitions like predictive testing, symptom onset, and loss of independence — every HD family benefits from a safety plan. Key elements: learn the warning signs (worsening depression or hopelessness, talk of death or being a burden, giving things away, withdrawal, sudden calm after distress, escalating agitation or psychosis); ask directly and without fear about suicidal thoughts (asking does not plant the idea and opens the door to help); reduce access to lethal means (safely store or remove firearms, stockpiled medications, and other hazards); ensure depression and other psychiatric symptoms are actively treated; and know in advance whom to call. In a crisis, urgent help is essential — contact mental-health crisis services or emergency services. In the United States, the 988 Suicide and Crisis Lifeline is available 24/7 by call or text to 988. The HDSA national helpline (1-800-345-HDSA / 1-800-345-4372) can connect families to HD-knowledgeable support and resources. Treating suicidality as the emergency it is — and planning for it proactively — saves lives in HD.",
      sources: [
        {
          label: "988 Suicide and Crisis Lifeline",
          url: "https://988lifeline.org/",
          publisher: "988 Suicide & Crisis Lifeline (US)",
        },
        {
          label: "Risk Factors and Interventions for Suicide in Huntington's Disease — A Systematic Review",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11205005/",
          publisher: "Brain Sciences / PMC (NIH)",
          year: 2024,
        },
      ],
      tags: ["patient-care", "suicide", "crisis", "safety-plan", "988"],
      caution:
        "Suicidal thoughts or a psychiatric crisis are emergencies. In the US, call or text 988 (Suicide & Crisis Lifeline); elsewhere contact local emergency services or a crisis line. Do not wait.",
    },
    {
      id: "pc-wellbeing-dignity",
      title: "Wellbeing, meaning, and dignity",
      summary:
        "Living with HD is not only about managing decline. Quality of life is protected by staying engaged in valued activities and relationships, preserving choice and dignity, adapting hobbies and roles, addressing mood, and being treated as a whole person — not a diagnosis — at every stage of the illness.",
      detail:
        "Amid the focus on symptoms and decline, wellbeing and meaning deserve deliberate attention, because they are central to quality of life and are achievable at every stage of HD. This includes helping the person stay engaged in activities, relationships, and roles that matter to them — adapting hobbies, work, and social connection to changing abilities rather than abandoning them; preserving choice, autonomy, and dignity wherever possible (offering options, respecting preferences, maintaining privacy and respectful personal care); and supporting identity and self-worth as capabilities change. Treating depression, anxiety, and apathy directly lifts wellbeing, as do exercise, routine, social contact, and reducing isolation. Communication aids keep the person's voice present. Families and caregivers benefit from seeing and relating to the whole person — their history, humor, preferences, and personhood — rather than the disease, which also sustains the relationship through hard changes. Peer connection, support groups, spiritual or community life, and small sources of pleasure and purpose all contribute. Good HD care holds both realities together: honest management of a serious illness, and active protection of a meaningful, dignified life within it.",
      sources: [
        {
          label: "Community & Social Support",
          url: "https://hdsa.org/find-help/community-social-support/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Palliative Care in Huntington Disease: Personal Reflections and a Review of the Literature",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5395679/",
          publisher: "Tremor and Other Hyperkinetic Movements / PMC (NIH)",
          year: 2017,
        },
      ],
      tags: ["patient-care", "wellbeing", "dignity", "quality-of-life", "meaning"],
    },
    {
      id: "pc-organizations-resources",
      title: "Verified support organizations and registries",
      summary:
        "Reputable HD organizations provide information, social work, support groups, specialist clinics, and research links: HDSA (US; helpline 1-800-345-4372) and its Centers of Excellence, the Huntington's Disease Association (UK), HDYO (for young people), and research/registry programs such as Enroll-HD and ClinicalTrials.gov.",
      detail:
        "A number of established, reputable organizations support people and families affected by HD and can be trusted starting points for information, services, and research links. In the United States, the Huntington's Disease Society of America (HDSA) offers a national helpline (1-800-345-HDSA / 1-800-345-4372), social workers, support groups, educational resources, and a network of HDSA Centers of Excellence providing specialized multidisciplinary care. In the United Kingdom, the Huntington's Disease Association (England and Wales; with sister organizations in Scotland and Ireland) provides specialist advisers, information, and support; many countries have national HD associations, often linked through the International Huntington Association and (in Europe) the European Huntington Association/EHDN. The Huntington's Disease Youth Organization (HDYO) provides age-appropriate support for children and young people in HD families internationally. For research and trials, Enroll-HD is a large global observational study and platform that also connects participants to research, and ClinicalTrials.gov lists registered trials; HD organizations and clinics can help families learn about appropriate studies. Using these vetted sources helps families find accurate information and real support, and avoid the misinformation and predatory 'cures' that surround a serious incurable disease.",
      sources: [
        {
          label: "Huntington's Disease Society of America (HDSA)",
          url: "https://hdsa.org/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Enroll-HD — a global clinical research platform for Huntington's disease",
          url: "https://enroll-hd.org/",
          publisher: "Enroll-HD (CHDI Foundation)",
        },
      ],
      tags: ["patient-care", "organizations", "hdsa", "enroll-hd", "resources", "helpline"],
    },
  ],
});
