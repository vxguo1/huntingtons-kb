import { defineSection } from "./types.js";

/**
 * Caregiving & family — the human work of supporting someone with HD, and the
 * family that surrounds them. The caregiver role and burden across a
 * decades-long illness; the distinctive genetic/family dimension (multiple
 * affected relatives, at-risk caregivers, guilt); communicating with someone
 * whose cognition and behavior are changing; managing difficult behaviors at
 * home; children and young people in HD families; and caregiver self-care,
 * respite, and practical/financial/legal navigation.
 *
 * Educational synthesis — supportive, not prescriptive; specialist HD social
 * workers and clinicians should guide specifics.
 */
export const caregiving = defineSection({
  id: "caregiving",
  title: "Caregiving & Family",
  description:
    "Supporting someone with HD and the family around them: the caregiver role and burden over a decades-long illness, the distinctive genetic/family dimension (multiple affected relatives, at-risk caregivers), communicating as cognition and behavior change, managing difficult behaviors at home, children and young people in HD families, and caregiver self-care, respite, and practical/financial/legal navigation.",
  entries: [
    {
      id: "care-role-and-burden",
      title: "The caregiver role and burden across decades",
      summary:
        "HD caregiving is uniquely long and demanding — often spanning 15–20+ years and shifting from subtle behavioral changes to total physical care. Caregivers face high rates of stress, isolation, financial strain, and depression. Recognizing and supporting the caregiver is essential, not optional.",
      detail:
        "Caring for someone with HD is among the more prolonged and complex caregiving roles in medicine. The illness can unfold over 15–20 years or more, and the demands evolve from coping with early personality and behavioral changes (often before diagnosis), through managing chorea, falls, cognitive decline, and psychiatric symptoms, to providing total physical care — feeding, mobility, hygiene — in late stages. Research consistently documents heavy caregiver burden: emotional distress, depression and anxiety, social isolation, financial pressure (often compounded by the person with HD losing income during prime working years), role changes within the family, and the strain of managing the cognitive-behavioral symptoms that caregivers frequently rate as harder than the physical ones. Burden is greater for sole caregivers, with more advanced disease (lower TFC), and where support and HD-specific expertise are lacking. Crucially, supporting the caregiver — through information, respite, mental-health care, peer support, and practical help — protects both the caregiver and the person with HD, and is a legitimate, necessary part of HD care rather than an afterthought. Caregivers are not a resource to be spent; they need care themselves.",
      sources: [
        {
          label: "Family Caregiver Personal Concerns in Huntington Disease",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3175316/",
          publisher: "Journal of Advanced Nursing / PMC (NIH)",
          year: 2012,
        },
        {
          label: "Caregiver Services and Resources",
          url: "https://hdsa.org/find-help/community-social-support/caregiver-services-and-resources/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["caregiving", "burden", "long-term", "caregiver-health"],
    },
    {
      id: "care-family-genetic-dimension",
      title: "The family/genetic dimension: multiple affected relatives and at-risk carers",
      summary:
        "HD uniquely entangles caregiving with genetics. A caregiver may be an at-risk child or sibling, may be caring for more than one affected relative over time, and may carry guilt, fear, and anticipatory grief about their own or their children's future. This compounds the emotional load.",
      detail:
        "Unlike most illnesses, HD weaves the caregiver's own fate into the caregiving. A spouse may watch the disease they fear for their children; an adult child caring for a parent is often themselves at 50% risk and may be untested, deciding whether they want to know, while seeing a possible version of their own future. Families frequently face HD in more than one relative across overlapping years — a parent and then a sibling, or several siblings — meaning caregiving can stretch across decades and people. Powerful, complicated emotions accompany this: anticipatory grief, survivor guilt (in those who test negative), guilt about possibly passing the gene to children, fear, resentment, and the strain of secrecy or stigma that some families maintain. Children grow up in households shaped by HD. These genetic-family dynamics are part of what makes HD caregiving distinctive and heavy, and they argue for genetic counseling, family-centered support, mental-health care, and peer connection that address not just the patient but the whole at-risk family system. Naming and supporting this dimension openly helps families cope.",
      sources: [
        {
          label: "Huntington's disease caregivers: A qualitative exploration of caregivers' experience",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12881155/",
          publisher: "PMC (NIH)",
          year: 2025,
        },
        {
          label: "What is Huntington's Disease?",
          url: "https://hdsa.org/what-is-hd/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["caregiving", "family", "genetics", "at-risk", "anticipatory-grief"],
    },
    {
      id: "care-communication-strategies",
      title: "Communicating with someone whose brain is changing",
      summary:
        "HD changes how a person processes, initiates, and regulates — so communication adapts: allow extra time, keep things simple and concrete, reduce choices, avoid arguing over fixed ideas (perseveration), don't mistake apathy for laziness, and remember the person often understands more than they can express.",
      detail:
        "Effective communication in HD works with the disease's cognitive and behavioral changes rather than against them. Practical strategies include: allowing extra time for the person to process and respond (slowed processing is common); using short, clear, concrete sentences and one idea at a time; reducing the number of choices and decisions to avoid overwhelm; establishing predictable routines and giving advance notice of changes; and asking yes/no or simple questions as speech and cognition decline. When the person fixates on a thought, demand, or grievance (perseveration), arguing or reasoning usually escalates it — gentle acknowledgment, redirection, distraction, or briefly stepping away tends to work better. Apathy should be read as a symptom needing prompts and structure, not laziness to be scolded. Irritability often signals frustration, fatigue, overstimulation, pain, or unmet needs, so looking for triggers helps. Importantly, comprehension and emotional awareness frequently outlast clear speech, so people should be addressed with respect, included in conversation, and never spoken about as if absent; communication aids (boards, devices) preserve their voice. Patience, calm, and not taking symptoms personally are the foundation.",
      sources: [
        {
          label: "Caregiver Services and Resources",
          url: "https://hdsa.org/find-help/community-social-support/caregiver-services-and-resources/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Huntington's disease",
          url: "https://www.hda.org.uk/",
          publisher: "Huntington's Disease Association (UK)",
        },
      ],
      tags: ["caregiving", "communication", "perseveration", "apathy", "strategies"],
    },
    {
      id: "care-behavioral-strategies",
      title: "Managing difficult behaviors at home",
      summary:
        "Irritability, aggression, impulsivity, and rigidity are often the hardest part of home caregiving. Strategies center on understanding triggers, keeping calm and consistent routines, reducing demands and stimulation, ensuring safety, and partnering with the clinical team — while recognizing the behaviors as disease, not choice.",
      detail:
        "Behavioral and psychiatric symptoms are frequently what caregivers find most challenging, and a structured, compassionate approach helps. The foundation is understanding that irritability, aggression, impulsivity, perseveration, and rigidity stem from brain changes, not willful misbehavior — which reframes responses from confrontation toward management. Useful strategies: identify and reduce triggers (frustration, fatigue, hunger, pain, constipation, overstimulation, unexpected change, communication failure); keep routines predictable and the environment calm and uncluttered; simplify demands and avoid time pressure; pick battles and avoid power struggles over fixed ideas; use redirection and offer limited, structured choices; and respond to escalation by staying calm, lowering stimulation, giving space, and ensuring everyone's safety. A safety plan for aggression — including knowing when to step back and how to get help — matters, as does securing the home (medications, vehicles, hazards) given impulsivity and impaired judgment. Caregivers should track patterns to share with the team, since reversible contributors (depression, pain, infection, medication effects) and treatments (see medications section) can change behavior. Working closely with HD-experienced clinicians and social workers, and getting respite, prevents crisis and burnout.",
      sources: [
        {
          label: "Psychiatric symptoms in Huntington's disease",
          url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9528255/",
          publisher: "Journal of Neurology / PMC (NIH)",
          year: 2022,
        },
        {
          label: "Caregiver Services and Resources",
          url: "https://hdsa.org/find-help/community-social-support/caregiver-services-and-resources/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["caregiving", "behavior", "aggression", "safety", "triggers"],
    },
    {
      id: "care-children-young-people",
      title: "Children and young people in HD families",
      summary:
        "Children in HD families live with a parent's illness, their own 50% risk, and sometimes caregiving roles or juvenile HD. They need age-appropriate honesty, support, and normalcy. Dedicated organizations (HDYO) and HD social workers help families talk with children and support young carers.",
      detail:
        "HD profoundly affects the children and young people in a family, in several ways at once: they may grow up with a parent who is increasingly ill and behaviorally changed; they carry their own 50% genetic risk and the questions that raises; some take on caregiving ('young carers') with real practical and emotional loads; and, rarely, a child or teen has juvenile HD themselves. Children generally cope better with age-appropriate honesty than with secrecy — explanations matched to their developmental level help them make sense of changes, reduce fear and self-blame, and keep trust — while preserving as much normal childhood, routine, school, and support as possible. They benefit from being able to ask questions, from reassurance that the illness is not their fault and not contagious, and from knowing whom to turn to. Resources exist specifically for them: the Huntington's Disease Youth Organization (HDYO) provides age-tailored information and support for young people in HD families worldwide, and HDSA offers youth programs (such as a National Youth Alliance) and social workers. Schools, counselors, and HD social workers can support young carers. Family-centered care that explicitly includes children is part of good HD support.",
      sources: [
        {
          label: "Huntington's Disease Youth Organization (HDYO)",
          url: "https://hdyo.org/",
          publisher: "Huntington's Disease Youth Organization (HDYO)",
        },
        {
          label: "Caregiver Services and Resources",
          url: "https://hdsa.org/find-help/community-social-support/caregiver-services-and-resources/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
      ],
      tags: ["caregiving", "children", "young-carers", "hdyo", "family"],
    },
    {
      id: "care-self-care-respite-support",
      title: "Caregiver self-care, respite, and peer support",
      summary:
        "Sustaining care over many years requires caring for the caregiver: accepting help, using respite (in-home help, adult day programs, short residential stays), protecting one's own health and mental health, and connecting with HD support groups. Burnout and caregiver depression are common and preventable.",
      detail:
        "Because HD caregiving is a marathon, caregiver self-care is not selfish — it is what makes sustained, safe care possible. Key elements: accepting and arranging help rather than going it alone (sole caregivers fare worst); using respite in its various forms — in-home care workers, adult day programs, volunteer or family relief, and planned short-stay/residential respite — to rest and recharge; protecting one's own physical health, sleep, and medical care; attending to one's own mental health, since caregiver depression, anxiety, and burnout are common (and themselves treatable); maintaining relationships, interests, and identity outside the caregiving role; and connecting with others who understand through HD support groups (in person and online) and organizations like HDSA and national HD associations, which offer peer support, social workers, education, and navigation help. Practical planning — knowing the disease trajectory, lining up resources before crises, and sharing care across more than one person where possible — reduces strain. Caregivers should be encouraged and helped to ask for support early and often; doing so improves outcomes for everyone and guards against the isolation and exhaustion that the literature repeatedly documents in HD families.",
      sources: [
        {
          label: "Community & Social Support",
          url: "https://hdsa.org/find-help/community-social-support/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Huntington's Disease (Family Caregiver Alliance)",
          url: "https://www.caregiver.org/resource/huntingtons-disease/",
          publisher: "Family Caregiver Alliance",
        },
      ],
      tags: ["caregiving", "self-care", "respite", "support-groups", "burnout"],
    },
    {
      id: "care-practical-financial-legal",
      title: "Practical, financial, and legal navigation",
      summary:
        "HD demands early practical planning: income and benefits as work becomes impossible, healthcare and long-term-care costs, and legal arrangements (power of attorney, guardianship, advance directives) made while the person still has capacity. HD social workers and organizations help families navigate these systems.",
      detail:
        "HD's long course and its onset during working years create significant practical, financial, and legal challenges that are best addressed proactively. Financially, families often face loss of the affected person's income, the costs of care and equipment, and complex benefit and insurance systems; social workers help identify and access disability benefits, healthcare coverage, and care funding, and families benefit from financial planning early. Legally, because HD progressively impairs cognition, judgment, and eventually decision-making capacity, it is important to put arrangements in place while the person can still participate and consent: durable power of attorney for finances and for healthcare, advance directives/living wills, and clarity about decision-making — with guardianship considered only if needed later. Capacity questions (for finances, driving, consent, and medical decisions) arise across the illness and are handled with assessment and respect for autonomy as long as possible. Workplace transitions, driving cessation, and housing/placement decisions all have practical and legal facets. HD-experienced social workers and HD organizations (HDSA, national associations) are invaluable guides through these systems, and addressing them early — rather than in crisis — keeps decisions in the person's and family's hands and reduces stress later.",
      sources: [
        {
          label: "Community & Social Support",
          url: "https://hdsa.org/find-help/community-social-support/",
          publisher: "Huntington's Disease Society of America (HDSA)",
        },
        {
          label: "Huntington's disease",
          url: "https://www.nhs.uk/conditions/huntingtons-disease/",
          publisher: "NHS (UK)",
        },
      ],
      tags: ["caregiving", "financial", "legal", "power-of-attorney", "capacity", "planning"],
    },
  ],
});
