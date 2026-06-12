# Huntington's Disease Knowledge Base

A caring, well-sourced **Huntington's disease (HD) reference**. It pulls together
general, reputable medical knowledge into a clean, structured, typed knowledge
base, and provides a separate **private** space for an individual's own notes
that never leaves this machine.

> **📖 This is a public, educational reference.** Everything in this repository is
> general, synthesized HD information drawn from reputable public sources — there
> is **no personal or patient-specific data here**. Any individual's health
> information is kept strictly private and **out of this repository** (see
> [Two clearly separated layers](#two-clearly-separated-layers)). This material is
> educational only and is **not medical advice**.

> ## ⚠️ Important disclaimer — please read
>
> This project is an **educational synthesis** of publicly available information
> from reputable sources. **It is not medical advice**, not a diagnosis, and
> **not a substitute for a care team** (neurologist/movement-disorder specialist,
> HD clinic, psychiatrist, genetic counselor, physical/occupational/speech
> therapists, dietitian, social worker, palliative care, and others who know the
> person's situation).
>
> - Do not start, stop, or change any medication or intervention based on
>   anything here — those decisions belong with the prescriber and care team.
>   Several HD chorea drugs carry warnings for depression/suicidality.
> - Where evidence is mixed or emerging, the entries say so. The "Research
>   Frontiers" and "Experimental" sections are **investigational**, not
>   established care, and HD has a long record of trial failures.
> - Complementary approaches are **evidence-graded**, not endorsed. Be **very**
>   skeptical of any product claiming to cure or reverse HD, and avoid
>   pay-for-treatment "stem-cell clinics."
> - **Suicide risk is elevated in HD.** If you or someone you support is in
>   crisis, seek help immediately — in the US, call or text **988** (Suicide &
>   Crisis Lifeline). **In an emergency, contact local emergency services.**

---

## Why this exists

HD touches movement, thinking, mood, communication, swallowing, the ability to
work and live independently, and — because it is inherited — the whole family
across generations, over a course that can last 15–20 years or more. Good
information — organized, accurate, and cited — makes it easier to understand
what's happening, ask better questions at appointments, weigh genuinely hard
decisions (predictive genetic testing, family planning, feeding tubes, advance
care planning) honestly, and provide good care. This repo keeps that general
knowledge in one trustworthy place, and keeps any personal details **private and
local**.

## Structure

```
huntingtons-kb/
├── kb/                      General, well-sourced knowledge (typed TS modules)
│   ├── types.ts             Shared interfaces (KbEntry, KbSection, Source)
│   ├── index.ts             Aggregates all sections; helper lookups
│   ├── overview.ts          Overview & pathophysiology (intro: triad, gene, course)
│   ├── cause.ts             CAUSE: HTT CAG expansion, penetrance ranges, anticipation/paternal bias, mutant-huntingtin toxicity, striatal/cortical degeneration, mechanisms, juvenile & late-onset, modifiers, epidemiology
│   ├── genetics-testing.ts  GENETICS & TESTING: diagnostic vs predictive testing, the counseling protocol, deciding whether to test, minors, PGD/prenatal/exclusion testing, genetic discrimination
│   ├── diagnosis.ts         DIAGNOSIS & STAGING: clinical + genetic confirmation, premanifest/prodromal & HD-ISS, UHDRS, TFC staging, CAP score, biomarkers, differential
│   ├── symptoms.ts          SYMPTOMS: motor (chorea, dystonia, gait/falls, dysarthria, dysphagia), cognitive (executive → dementia), psychiatric (depression, ELEVATED SUICIDE RISK, irritability, apathy, OCD, psychosis), weight/sleep
│   ├── medications.ts       TREATMENT: symptomatic only — VMAT2 inhibitors for chorea (tetrabenazine, deutetrabenazine, valbenazine), antipsychotics, antidepressants/mood, other symptomatic meds
│   ├── therapies.ts         THERAPY: multidisciplinary HD clinic, PT & exercise, OT, speech & communication, swallowing & feeding tubes, high-calorie nutrition, psychiatric care, falls/safety, social work
│   ├── caregiving.ts        Caregiver role & burden, the family/genetic dimension, communication, behavior, children/young carers, self-care/respite, practical/financial/legal
│   ├── patient-care.ts      PATIENT CARE: comfort focus, early advance care planning, capacity, palliative & hospice/end-of-life, psychiatric-crisis & suicide safety, wellbeing, verified orgs
│   ├── research-frontiers.ts Investigational directions: huntingtin lowering, tominersen, AMT-130 gene therapy, oral PTC518, gene editing, somatic instability, biomarkers (NfL), Enroll-HD/TRACK-HD, stem cells (+caution)
│   ├── experimental.ts      Investigational agents with honest outcomes — incl. high-profile failures (pridopidine, laquinimod, pepinemab, branaplam, creatine, CoQ10)
│   └── alternative-medicine.ts Complementary/integrative approaches, evidence-graded with safety warnings
│
├── patient/                 🔒 PRIVATE personal layer (git-ignored)
│   └── TEMPLATE.md          The only committed file here — empty templates to copy
│
├── scripts/
│   ├── validate.mts         Integrity checks, counts, + bibliography-coverage check
│   └── build-sources.mts    Generates SOURCES.md from the KB
│
├── updates/                 Optional periodic research digests (see updates/README.md)
├── SOURCES.md               Consolidated bibliography (auto-generated; every source, deduped)
├── README.md
├── package.json
├── tsconfig.json
└── .gitignore
```

### Two clearly separated layers

1. **`kb/` — general knowledge.** Reputable, cited, educational. Every entry is a
   typed `KbEntry` with an `id`, `title`, `summary`, `detail`, and one or more
   `sources` (each with a real URL and publisher). Organized into themed sections.

2. **`patient/` — private personal layer.** Where an individual's own information
   would live: current medications, a function/symptom log across the motor,
   cognitive, and psychiatric domains, questions for the next clinic visit,
   care-team contacts, private family/genetic notes, communication notes, and
   advance-care-planning wishes. This folder is **git-ignored** (except the blank
   `TEMPLATE.md`) and is **never committed or pushed**.

## Coverage: four pillars

The knowledge base is built to be comprehensive across four pillars:

- **CAUSE** — `overview.ts` + `cause.ts` + `genetics-testing.ts`: the HTT
  CAG-repeat expansion and autosomal dominant inheritance, the penetrance ranges,
  repeat instability/anticipation and the paternal bias, mutant-huntingtin
  toxicity, selective striatal/cortical neurodegeneration, the molecular
  mechanisms, juvenile and late-onset HD, genetic modifiers and somatic
  instability, epidemiology — plus the heavy genetics/predictive-testing and
  family-planning dimension.
- **TREATMENT** — `medications.ts` + `experimental.ts`: the honest frame that
  treatment is symptomatic only (no disease-modifying drug yet); the VMAT2
  inhibitors for chorea (tetrabenazine, deutetrabenazine, and valbenazine's 2023
  HD-chorea approval); antipsychotics, antidepressants, and other symptomatic
  drugs; and investigational agents with their real (often negative) trial
  outcomes.
- **THERAPY** — `therapies.ts` + `alternative-medicine.ts`: the multidisciplinary
  HD-clinic model, physical therapy and the evidence for exercise, occupational
  therapy, speech therapy and communication technology, swallowing management and
  feeding-tube decisions, the distinctive high-calorie nutrition need, psychiatric
  and psychological care, falls/safety, social work, and evidence-graded
  complementary medicine.
- **PATIENT CARE** — `patient-care.ts` + `caregiving.ts` + the symptom/diagnosis
  sections: comfort-focused care across a long trajectory, the especially
  important early advance care planning and decision-making capacity, palliative
  and hospice/end-of-life care, the elevated-suicide-risk safety dimension,
  caregiving and burden across decades, the family/genetic dimension, and verified
  support organizations.

## Sources leaned on

Entries cite reputable, externally verifiable sources. For general knowledge:

- **Huntington's Disease Society of America (HDSA)** — hdsa.org (helpline
  1-800-345-4372); **Huntington's Disease Association** (UK) — hda.org.uk;
  **HDYO** (youth) — hdyo.org
- **NIH / NINDS** (National Institute of Neurological Disorders and Stroke);
  **NCCIH**; **MedlinePlus Genetics**; **NHGRI**
- **Mayo Clinic** — mayoclinic.org; **Cleveland Clinic**; **NHS** (UK)
- **GeneReviews** and **StatPearls** (NCBI Bookshelf)
- **Enroll-HD** (CHDI Foundation); **HDBuzz** (scientist-written research news)

For the treatment, experimental, and complementary-medicine sections, entries
lean on **primary literature** — peer-reviewed journals (NEJM, The Lancet /
Lancet Neurology, Neurology, JAMA, Nature Medicine, Cell) — and company/regulatory
announcements, plus the patient-organization summaries above. Landmark trials are
cited directly (e.g. **First-HD** and **KINECT-HD** for HD-chorea drugs, the
**GENERATION HD1** halt and 2019 NEJM proof-of-lowering for **tominersen**, the
**AMT-130** gene-therapy data, **PIVOT-HD** for PTC518), and results are reported
honestly — including the field's many high-profile **failures** (**CREST-E**
creatine, **2CARE** coenzyme Q10, **LEGATO-HD** laquinimod, **PROOF-HD**
pridopidine, **SIGNAL** pepinemab, and the **branaplam/VIBRANT-HD** safety halt) —
and complementary approaches are **evidence-graded** rather than oversold, with
explicit warnings about predatory "stem-cell clinics" and "cures."

The complete, de-duplicated list of every source is in [SOURCES.md](SOURCES.md),
generated from the KB and kept in sync by the validator. Statistics and citations
are not invented; where the evidence is uncertain or emerging, the text says so.
Source URLs may change over time — if a link breaks, search the publisher's site
for the entry title.

## Getting started

```bash
npm install        # install dev dependencies (tsx, typescript)
```

## How to validate the knowledge base

The validator loads every module and checks that:

- every section and entry has its required fields,
- entry ids are **unique** across the whole KB,
- every entry has **at least one source with a valid URL**,
- the consolidated **bibliography (SOURCES.md) is in sync** — every KB source URL
  appears in it, and it lists no stale URLs,

then prints per-section and total counts (entries, source references, and unique
sources).

```bash
npm run validate       # runs scripts/validate.mts via tsx
npm run build:sources  # regenerate SOURCES.md after editing kb modules
npm run typecheck      # tsc --noEmit — type-check everything
```

If you edit the KB, run `npm run build:sources` so SOURCES.md stays current;
`npm run validate` will fail otherwise. All three should pass cleanly before
committing changes.

## Contributing notes (for future edits)

- Keep medical content **accurate and cited**. Add a real source URL to every
  entry. Don't fabricate statistics or citations.
- Frame everything as **educational**, not individualized advice.
- Be **honest about evidence** — grade it, and report negative/failed trials.
- Give each entry a unique, stable, kebab-case `id`.
- **Never** put real personal or medical details into `kb/` or into
  `patient/TEMPLATE.md`. Personal notes go only in git-ignored files under
  `patient/`.
