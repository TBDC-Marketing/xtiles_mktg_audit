
import React, { useEffect, useMemo, useRef, useState } from "react"

const TOKENS = {
  bg: "#0B1120",
  surface: "#131B2E",
  surfaceHover: "#1A2540",
  border: "rgba(255,255,255,0.08)",
  text: "#E8E4DC",
  muted: "#8B8FA3",
  gold: "#D4A843",
  teal: "#2EC4B6",
  coral: "#E07A5F",
  horizon: "#3B82F6",
  pivot: "#F59E0B",
}

const CATEGORY_META = [
  { key: "websitePositioning", label: "Website Positioning Clarity", shortLabel: "Website", weight: "High" },
  { key: "trustSocialProof", label: "Trust & Social Proof", shortLabel: "Trust", weight: "High" },
  { key: "canadianReadiness", label: "Canadian / NA Market Readiness", shortLabel: "Canada", weight: "High" },
  { key: "linkedinPresence", label: "Founder & Company LinkedIn", shortLabel: "LinkedIn", weight: "Medium-High" },
  { key: "contentThoughtLeadership", label: "Content & Thought Leadership", shortLabel: "Content", weight: "Medium" },
  { key: "aiSearchVisibility", label: "AI Search Visibility", shortLabel: "AI Search", weight: "Medium" },
  { key: "conversionInfrastructure", label: "Conversion Infrastructure", shortLabel: "Conversion", weight: "Medium" },
  { key: "competitiveDifferentiation", label: "Competitive Differentiation", shortLabel: "Differentiation", weight: "Medium" },
]

const SECTION_DEFS = [
  { id: "title", label: "Overview" },
  { id: "radar", label: "Score Shape" },
  { id: "summary", label: "Summary" },
  { id: "findings", label: "Deep Dive" },
  { id: "benchmarking", label: "Benchmarking" },
  { id: "actions", label: "Action Plan" },
  { id: "footer", label: "Next Steps" },
]

/**
 * Source fidelity note:
 * - All company-level scores, recommendations, and findings below are distilled from the attached xTiles audit.
 * - The attached xTiles audit did NOT include official anonymized cohort averages, rank, or cluster assignment.
 * - Benchmarking is therefore scaffolded for a later data drop rather than populated with fabricated peer data.
 */
const AUDIT_DATA = {
  company: {
    name: "xTiles",
    program: "Horizon",
    country: "Ukraine",
    countryFlag: "🇺🇦",
    website: "https://xtiles.app/",
    founderNames: ["Maksym Kuchur"],
    auditDate: "March 26, 2026",
  },
  total: 20,
  maxTotal: 40,
  scores: {
    websitePositioning: 3,
    trustSocialProof: 2,
    canadianReadiness: 1,
    linkedinPresence: 1,
    contentThoughtLeadership: 4,
    aiSearchVisibility: 2,
    conversionInfrastructure: 3,
    competitiveDifferentiation: 4,
  },
  executiveSummary: {
    verdict:
      "A differentiated, high-quality product-led workspace with real neurodiversity credibility, but not yet packaged for Canadian enterprise trust.",
    topStrength:
      "Your strongest advantage is the way xTiles turns cognitive ergonomics and neurodiversity into a memorable product story. The experience feels modern, the language is natural, and the differentiation against rigid tools is already credible.",
    criticalGap:
      "Canadian enterprise buyers will hit trust friction almost immediately. The current public footprint still reads like a global consumer / prosumer product rather than a Canada-ready B2B vendor with localized compliance, proof, and accountable regional presence.",
    quickWin:
      "Launch a dedicated Canadian B2B landing page first. Put CAD pricing, PIPEDA-oriented compliance language, enterprise demo routing, and a sharper 'neural operating system for creative teams' narrative in one place so Sprint Week follow-up has a credible destination.",
  },
  detailedFindings: [
    {
      categoryKey: "websitePositioning",
      categoryName: "Website Positioning Clarity",
      score: 3,
      scoreMeaning: "Functional — the product value is understandable, but the enterprise buyer still has to infer too much.",
      observations: [
        "Homepage hero: The current messaging is polished and emotionally resonant for individual users, especially around ADHD-friendly organization and calm.",
        "ICP mismatch: A Canadian VP of Design or Knowledge Manager does not immediately see a team workflow product built for cross-functional execution, governance, or knowledge continuity.",
        "Buyer framing: The site currently over-indexes on personal planners and self-management use cases, which risks positioning xTiles as shadow IT instead of an enterprise platform.",
      ],
      recommendation:
        "Keep the consumer story, but add a dedicated B2B path that reframes xTiles as a flexible workspace for neurodiverse creative and product teams. Lead with team outcomes, not personal calm.",
      impacts: ["competitiveDifferentiation", "conversionInfrastructure"],
    },
    {
      categoryKey: "trustSocialProof",
      categoryName: "Trust & Social Proof",
      score: 2,
      scoreMeaning: "Weak — there are useful signals, but not the kind of proof a risk-averse Canadian buyer needs to justify adoption.",
      observations: [
        "Proof mix: Existing testimonials and influencer credibility help with prosumer trust, but they do not substitute for enterprise logos, ROI case studies, or buyer-grade references.",
        "Review volume: High ratings on review platforms are undermined by very low volume, which makes the trust signal feel thin compared with incumbents.",
        "Homepage credibility: There is no robust enterprise trust layer featuring named customers, quantified before/after results, or a clear proof-pack for procurement conversations.",
      ],
      recommendation:
        "Recruit two to three Canadian pilot customers into a tightly managed Vanguard program and convert those pilots into named B2B case studies with logos, metrics, and quotes.",
      impacts: ["canadianReadiness", "conversionInfrastructure"],
    },
    {
      categoryKey: "canadianReadiness",
      categoryName: "Canadian / NA Market Readiness",
      score: 1,
      scoreMeaning: "Critical — this is the biggest credibility blocker in the current public experience.",
      observations: [
        "Pricing page: Pricing appears in USD only, which tells Canadian buyers the market is an afterthought and adds immediate procurement friction.",
        "Compliance visibility: The public footprint does not clearly map existing security and privacy practices to PIPEDA or Quebec privacy expectations.",
        "Localization signals: There is no obvious Canada-facing trust surface such as localized contact details, Canada-ready procurement language, or a CETA eligibility story.",
      ],
      recommendation:
        "Build a Canada compliance and localization hub immediately. Add CAD pricing, explicit PIPEDA-oriented language, and a clear explanation of why xTiles is a viable procurement path for Canadian buyers.",
      impacts: ["trustSocialProof", "conversionInfrastructure", "aiSearchVisibility"],
    },
    {
      categoryKey: "linkedinPresence",
      categoryName: "Founder & Company LinkedIn",
      score: 1,
      scoreMeaning: "Critical — the current public identity creates avoidable due-diligence friction.",
      observations: [
        "Identity mismatch: The audit flags a disconnect between the people representing xTiles in market-entry conversations and the executive identity visible in the public brand footprint.",
        "Buyer diligence: A Canadian buyer will almost always verify presenters and founders on LinkedIn right after an introduction, especially for an international vendor.",
        "Company page tone: The company page behaves more like a product broadcast feed than an enterprise thought-leadership surface for regional credibility.",
      ],
      recommendation:
        "Reconcile the public identity fast. Update representative profiles so their relationship to xTiles is explicit, and publish Canada-oriented thought leadership that validates authority in-market.",
      impacts: ["trustSocialProof", "canadianReadiness"],
    },
    {
      categoryKey: "contentThoughtLeadership",
      categoryName: "Content & Thought Leadership",
      score: 4,
      scoreMeaning: "Strong — xTiles already has real editorial depth and a point of view worth amplifying.",
      observations: [
        "Editorial quality: The blog is active, detailed, and methodologically strong across productivity, note-taking systems, and knowledge organization.",
        "Distinctive angle: The neurodiversity and ADHD content gives xTiles a meaningful narrative moat that many generic productivity brands do not have.",
        "Missing translation: The strongest content still skews toward the individual contributor; the enterprise story for team architecture and workflow design is not yet prominent enough.",
      ],
      recommendation:
        "Turn the existing authority into a B2B narrative. Publish a flagship piece on neuro-inclusive team architecture and use it as a cornerstone for enterprise outreach, LinkedIn, and demo follow-up.",
      impacts: ["aiSearchVisibility", "competitiveDifferentiation"],
    },
    {
      categoryKey: "aiSearchVisibility",
      categoryName: "AI Search Visibility",
      score: 2,
      scoreMeaning: "Weak — the product is findable by brand, but it does not yet own the right problem-space language in generative search.",
      observations: [
        "Category presence: In problem-led AI queries, xTiles appears inconsistently and is often outranked by better-indexed alternatives in visual workspace and ADHD-planning categories.",
        "Narrative control: Large language models tend to summarize xTiles accurately on features, but the public internet does not reinforce the desired enterprise narrative strongly enough.",
        "Localized discoverability: The audit found little evidence that xTiles is being surfaced for Canadian team or agency-specific discovery patterns.",
      ],
      recommendation:
        "Run a focused GEO push around Canadian and enterprise phrasing. Seed the 'neural operating system' narrative into higher-authority reviews, PR, communities, and landing pages that LLMs are likely to synthesize.",
      impacts: ["canadianReadiness", "contentThoughtLeadership"],
    },
    {
      categoryKey: "conversionInfrastructure",
      categoryName: "Conversion Infrastructure",
      score: 3,
      scoreMeaning: "Functional — the self-serve path is strong, but the enterprise path is underbuilt.",
      observations: [
        "PLG strength: The self-serve experience is low-friction and demonstrates product value quickly, which is excellent for bottom-up adoption.",
        "Enterprise routing gap: A buyer looking to roll out xTiles across a team does not see a mature enterprise demo flow, qualification layer, or migration brief.",
        "Buyer assurance: The current path does not clearly answer high-stakes questions about rollout, onboarding, security, access controls, or larger-team implementation.",
      ],
      recommendation:
        "Keep the product-led entry path, but add a distinct enterprise route with a proper qualification form, security brief, migration story, and meeting flow for decision-makers.",
      impacts: ["trustSocialProof", "canadianReadiness"],
    },
    {
      categoryKey: "competitiveDifferentiation",
      categoryName: "Competitive Differentiation",
      score: 4,
      scoreMeaning: "Strong — the product philosophy is clear and defensible against rigid incumbents.",
      observations: [
        "Competitive story: xTiles already explains why rigid task tools and database-heavy systems create friction for many users.",
        "Product philosophy: The visual canvas plus structured content model gives you a strong basis for a category story that feels more humane and cognitively ergonomic.",
        "Next step: The differentiation is compelling, but it should be upgraded from 'better than Notion / Trello for some users' to a sharper enterprise architecture argument.",
      ],
      recommendation:
        "Own the 'neural operating system' language across comparison pages, enterprise landing pages, and core brand copy so the difference feels strategic, not merely stylistic.",
      impacts: ["websitePositioning", "contentThoughtLeadership"],
    },
  ],
  quickWins: [
    {
      title: "Launch a Canadian B2B landing page",
      description:
        "Create a single Canada-facing page that reframes xTiles for creative and product teams, shows CAD pricing, references privacy compliance, and routes buyers into an enterprise conversation instead of a self-serve consumer flow.",
      effort: "This Week",
      impactCategories: ["canadianReadiness", "conversionInfrastructure", "websitePositioning"],
    },
    {
      title: "Publish an enterprise trust page with proof and compliance",
      description:
        "Bundle customer proof, review platform links, security FAQs, procurement language, and a short privacy explainer into a single buyer-ready surface that can support follow-up after Sprint Week meetings.",
      effort: "This Week",
      impactCategories: ["trustSocialProof", "canadianReadiness"],
    },
    {
      title: "Reconcile LinkedIn identity across founders and regional representatives",
      description:
        "Update personal profiles, company page messaging, and founder-facing thought leadership so buyers can immediately understand who leads xTiles globally and who represents the company in North America.",
      effort: "This Week",
      impactCategories: ["linkedinPresence", "trustSocialProof", "canadianReadiness"],
    },
    {
      title: "Stand up an enterprise demo and migration funnel",
      description:
        "Add a visible enterprise CTA that routes decision-makers into a structured form, gives them a migration / security brief, and offers a consultative meeting path designed for team deployment rather than personal onboarding.",
      effort: "This Month",
      impactCategories: ["conversionInfrastructure", "trustSocialProof"],
    },
    {
      title: "Turn the neurodiversity story into a GEO and thought-leadership wedge",
      description:
        "Publish a flagship piece on neuro-inclusive team architecture, then distribute it through LinkedIn, PR, and higher-authority review / community surfaces so AI systems and human buyers see the same enterprise narrative.",
      effort: "This Quarter",
      impactCategories: ["contentThoughtLeadership", "aiSearchVisibility", "competitiveDifferentiation"],
    },
  ],
  benchmarking: {
    ready: false,
    cohortSize: 11,
    note:
      "Official anonymized cohort rank, category averages, program average, and cluster assignment were not included in the attached xTiles audit. The UI below is intentionally scaffolded so you can drop those values into AUDIT_DATA.benchmarking later without redesigning the section.",
  },
}

const weightOrder = {
  High: 0,
  "Medium-High": 1,
  Medium: 2,
}

function getProgramColor(program) {
  return program === "Horizon" ? TOKENS.horizon : TOKENS.pivot
}

function getScoreTone(score) {
  if (score >= 4) return { color: TOKENS.teal, label: "Strong" }
  if (score >= 3) return { color: TOKENS.gold, label: "Functional" }
  return { color: TOKENS.coral, label: score === 1 ? "Critical" : "Weak" }
}

function scoreMeaning(score) {
  if (score === 5) return "Leading — exceeds buyer expectations and creates meaningful pull."
  if (score === 4) return "Strong — clearly helping the brand and supporting buyer confidence."
  if (score === 3) return "Functional — adequate, but not yet a differentiated enterprise advantage."
  if (score === 2) return "Weak — visible gaps create friction for a cautious buyer."
  return "Critical — severe friction or missing infrastructure."
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return

    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(media.matches)
    update()

    if (media.addEventListener) {
      media.addEventListener("change", update)
      return () => media.removeEventListener("change", update)
    }

    media.addListener(update)
    return () => media.removeListener(update)
  }, [])

  return reduced
}

function useInView(options = {}) {
  const { threshold = 0.2, triggerOnce = true } = options
  const [node, setNode] = useState(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (triggerOnce) observer.unobserve(entry.target)
        } else if (!triggerOnce) {
          setInView(false)
        }
      },
      { threshold }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [node, threshold, triggerOnce])

  return [setNode, inView]
}

function splitEvidence(text) {
  const index = text.indexOf(":")
  if (index === -1) return { anchor: "", body: text }
  return {
    anchor: text.slice(0, index + 1),
    body: text.slice(index + 1).trim(),
  }
}

function buildActionPlanText(data) {
  const lines = [
    `${data.company.name} — Action Plan`,
    `${data.company.auditDate}`,
    "",
  ]

  data.quickWins.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.title} (${item.effort})`)
    lines.push(item.description)
    lines.push("")
  })

  return lines.join("\n")
}

function useCountUp(target, inView, reducedMotion) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reducedMotion) {
      setValue(target)
      return
    }

    let frame
    const start = performance.now()
    const duration = 1500

    const easeOutBack = (t) => {
      const c1 = 1.70158
      const c3 = c1 + 1
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
    }

    const tick = (now) => {
      const elapsed = now - start
      const progress = clamp(elapsed / duration, 0, 1)
      const next = Math.round(target * easeOutBack(progress))
      setValue(progress === 1 ? target : next)

      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, inView, reducedMotion])

  return value
}

function SectionBlock({ id, className = "", registerRef, children }) {
  const [setNode, inView] = useInView({ threshold: 0.18, triggerOnce: true })

  const handleRef = (node) => {
    setNode(node)
    if (registerRef) registerRef(node)
  }

  return (
    <section id={id} ref={handleRef} className={`section ${inView ? "visible" : ""} ${className}`}>
      {children}
    </section>
  )
}

function ScoreBar({ score, max = 5, showNumber = true, average = null, compact = false }) {
  const width = `${(score / max) * 100}%`
  const tone = getScoreTone(score)

  return (
    <div className={`score-bar-wrap ${compact ? "compact" : ""}`}>
      <div className="score-bar">
        <div className="score-bar-fill" style={{ width, background: tone.color }} />
        {typeof average === "number" ? (
          <div
            className="score-bar-diamond"
            style={{ left: `${(average / max) * 100}%` }}
            title={`Cohort average ${average.toFixed(1)} / ${max}`}
          />
        ) : null}
      </div>
      {showNumber ? <span className="mono score-number">{score.toFixed(1).replace(".0", "")}</span> : null}
    </div>
  )
}

function FloatingNav({ activeSection, onNavigate, show }) {
  if (!show) return null

  return (
    <div className="floating-nav" aria-label="Section navigation">
      {SECTION_DEFS.map((section) => (
        <button
          key={section.id}
          className={`nav-dot ${activeSection === section.id ? "active" : ""}`}
          title={section.label}
          onClick={() => onNavigate(section.id)}
          aria-label={section.label}
        />
      ))}
    </div>
  )
}

function BackToTop({ show, onClick }) {
  return (
    <button className={`back-to-top ${show ? "show" : ""}`} onClick={onClick} aria-label="Back to top">
      ↑
    </button>
  )
}

function TitleCard({ data, activeSection }) {
  const [setNode, inView] = useInView({ threshold: 0.55, triggerOnce: true })
  const reducedMotion = useReducedMotion()
  const displayTotal = useCountUp(data.total, inView, reducedMotion)
  const progressWidth = `${(data.total / data.maxTotal) * 100}%`
  const programColor = getProgramColor(data.company.program)

  return (
    <div ref={setNode} className="title-card">
      <div className="eyebrow-row">
        <span className="eyebrow">Interactive Marketing Audit</span>
        <span className="program-badge" style={{ borderColor: programColor, color: programColor }}>
          {data.company.program}
        </span>
      </div>

      <h1 className="hero-name">{data.company.name}</h1>

      <div className="hero-meta">
        <span>
          {data.company.countryFlag} {data.company.country}
        </span>
        <span>•</span>
        <a href={data.company.website} target="_blank" rel="noreferrer">
          {data.company.website.replace(/^https?:\/\//, "")}
        </a>
      </div>

      <div className="hero-score-wrap">
        <div className="hero-score mono">{displayTotal} / {data.maxTotal}</div>
        <div className="hero-verdict">{data.executiveSummary.verdict}</div>
      </div>

      <div className="hero-progress">
        <div
          className={`hero-progress-fill ${inView ? "animate" : ""}`}
          style={{ width: reducedMotion ? progressWidth : inView ? progressWidth : "0%" }}
        />
      </div>

      <div className="hero-footer">
        <span>Prepared for TBDC Sprint Week 2026</span>
        <span>Audit date: {data.company.auditDate}</span>
      </div>
    </div>
  )
}

function RadarChart({
  data,
  showBenchmark,
  hoverKey,
  setHoverKey,
  onSelectCategory,
  highlightedKeys = [],
  compact = false,
  showLabels = true,
}) {
  const size = compact ? 180 : 360
  const center = size / 2
  const radius = compact ? 58 : 118
  const categories = CATEGORY_META
  const averages = data.benchmarking?.categoryAverages || null

  const angleForIndex = (index) => (-Math.PI / 2) + (index / categories.length) * Math.PI * 2

  const pointFor = (value, index) => {
    const angle = angleForIndex(index)
    const scaled = (value / 5) * radius
    return {
      x: center + Math.cos(angle) * scaled,
      y: center + Math.sin(angle) * scaled,
    }
  }

  const companyPoints = categories.map((item, index) => pointFor(data.scores[item.key], index))
  const companyPolygon = companyPoints.map((point) => `${point.x},${point.y}`).join(" ")

  const averagePoints =
    averages &&
    categories.every((item) => typeof averages[item.key] === "number")
      ? categories.map((item, index) => pointFor(averages[item.key], index))
      : null

  const averagePolygon = averagePoints ? averagePoints.map((point) => `${point.x},${point.y}`).join(" ") : ""

  const tooltipCategory = hoverKey ? categories.find((item) => item.key === hoverKey) : null
  const tooltipScore = tooltipCategory ? data.scores[tooltipCategory.key] : null
  const tooltipAverage =
    tooltipCategory && averages && typeof averages[tooltipCategory.key] === "number"
      ? averages[tooltipCategory.key]
      : null

  return (
    <div className={`radar-visual ${compact ? "compact" : ""}`}>
      <svg viewBox={`0 0 ${size} ${size}`} className="radar-svg" aria-label="Audit radar chart">
        <defs>
          <linearGradient id={compact ? "companyGradientSmall" : "companyGradient"} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={TOKENS.teal} stopOpacity="0.55" />
            <stop offset="100%" stopColor={TOKENS.gold} stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {[1, 2, 3, 4, 5].map((level) => {
          const points = categories
            .map((_, index) => {
              const angle = angleForIndex(index)
              const scaled = (level / 5) * radius
              return `${center + Math.cos(angle) * scaled},${center + Math.sin(angle) * scaled}`
            })
            .join(" ")

          return <polygon key={level} points={points} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        })}

        {categories.map((category, index) => {
          const angle = angleForIndex(index)
          const lineX = center + Math.cos(angle) * radius
          const lineY = center + Math.sin(angle) * radius
          const labelX = center + Math.cos(angle) * (radius + (compact ? 14 : 28))
          const labelY = center + Math.sin(angle) * (radius + (compact ? 14 : 28))
          const active = hoverKey === category.key || highlightedKeys.includes(category.key)

          return (
            <g
              key={category.key}
              className="radar-axis-group"
              onMouseEnter={() => setHoverKey(category.key)}
              onMouseLeave={() => setHoverKey(null)}
              onClick={() => onSelectCategory(category.key)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") onSelectCategory(category.key)
              }}
            >
              <line
                x1={center}
                y1={center}
                x2={lineX}
                y2={lineY}
                stroke={active ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)"}
                strokeWidth={active ? 2 : 1}
              />
              {showLabels ? (
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor={labelX >= center ? "start" : "end"}
                  dominantBaseline="middle"
                  className={`radar-label ${active ? "active" : ""}`}
                >
                  {category.shortLabel}
                </text>
              ) : null}
            </g>
          )
        })}

        {averagePoints && showBenchmark ? (
          <polygon
            points={averagePolygon}
            fill="none"
            stroke="rgba(255,255,255,0.7)"
            strokeDasharray="6 5"
            strokeWidth="1.5"
          />
        ) : null}

        <polygon
          points={companyPolygon}
          fill={`url(#${compact ? "companyGradientSmall" : "companyGradient"})`}
          stroke={TOKENS.gold}
          strokeWidth="2"
        />

        {companyPoints.map((point, index) => {
          const category = categories[index]
          const active = hoverKey === category.key || highlightedKeys.includes(category.key)
          const score = data.scores[category.key]

          return (
            <g
              key={`${category.key}-point`}
              onMouseEnter={() => setHoverKey(category.key)}
              onMouseLeave={() => setHoverKey(null)}
              onClick={() => onSelectCategory(category.key)}
            >
              <circle
                cx={point.x}
                cy={point.y}
                r={active ? 5.5 : 4}
                fill={getScoreTone(score).color}
                stroke="rgba(11,17,32,0.9)"
                strokeWidth="1.5"
              />
            </g>
          )
        })}
      </svg>

      {!compact ? (
        <div className={`radar-tooltip ${tooltipCategory ? "show" : ""}`}>
          {tooltipCategory ? (
            <>
              <div className="tooltip-title">{tooltipCategory.label}</div>
              <div className="tooltip-row">
                <span>Your score</span>
                <strong className="mono">{tooltipScore} / 5</strong>
              </div>
              <div className="tooltip-row">
                <span>Assessment</span>
                <strong>{scoreMeaning(tooltipScore)}</strong>
              </div>
              <div className="tooltip-row">
                <span>Cohort average</span>
                <strong className="mono">
                  {typeof tooltipAverage === "number" ? tooltipAverage.toFixed(1) : "Pending data"}
                </strong>
              </div>
            </>
          ) : (
            <div className="tooltip-empty">Hover an axis to inspect the score context.</div>
          )}
        </div>
      ) : null}
    </div>
  )
}

function RadarSection({ data, onSelectCategory, miniRadarKeys }) {
  const [hoverKey, setHoverKey] = useState(null)
  const [showBenchmark, setShowBenchmark] = useState(true)
  const averages = data.benchmarking?.categoryAverages || null
  const hasBenchmark = CATEGORY_META.some((item) => typeof averages?.[item.key] === "number")

  return (
    <div className="section-shell">
      <div className="section-header">
        <div>
          <p className="section-kicker">Section 2</p>
          <h2 className="section-title">The shape of the audit</h2>
        </div>
        <div className="section-subtitle">
          Use the radar to see where xTiles already feels differentiated and where the Canadian enterprise story still breaks down.
        </div>
      </div>

      <div className="toggle-row">
        <button
          className={`soft-toggle ${showBenchmark ? "active" : ""}`}
          disabled={!hasBenchmark}
          onClick={() => setShowBenchmark((current) => !current)}
        >
          {hasBenchmark ? (showBenchmark ? "Hide cohort benchmark" : "Show cohort benchmark") : "Cohort benchmark pending"}
        </button>
        {!hasBenchmark ? <span className="micro-note">The attached xTiles audit did not include category-average benchmark data.</span> : null}
      </div>

      <div className="radar-desktop">
        <div className="radar-layout">
          <RadarChart
            data={data}
            showBenchmark={showBenchmark}
            hoverKey={hoverKey}
            setHoverKey={setHoverKey}
            onSelectCategory={onSelectCategory}
            highlightedKeys={miniRadarKeys}
          />

          <div className="legend-list">
            {CATEGORY_META.map((item) => {
              const score = data.scores[item.key]
              const avg = averages?.[item.key]
              const delta = typeof avg === "number" ? score - avg : null
              const tone = getScoreTone(score)

              return (
                <button
                  key={item.key}
                  className={`legend-row ${hoverKey === item.key ? "active" : ""}`}
                  onMouseEnter={() => setHoverKey(item.key)}
                  onMouseLeave={() => setHoverKey(null)}
                  onClick={() => onSelectCategory(item.key)}
                >
                  <div className="legend-left">
                    <span className="legend-dot" style={{ background: tone.color }} />
                    <div>
                      <div className="legend-label">{item.label}</div>
                      <div className="legend-weight">{item.weight}</div>
                    </div>
                  </div>
                  <div className="legend-right">
                    <span className="mono legend-score">{score}</span>
                    <span
                      className={`mono legend-delta ${
                        delta == null ? "pending" : delta >= 0 ? "positive" : "negative"
                      }`}
                    >
                      {delta == null ? "—" : `${delta >= 0 ? "+" : ""}${delta.toFixed(1)}`}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="radar-mobile">
        <div className="mobile-score-list">
          {CATEGORY_META.map((item) => {
            const score = data.scores[item.key]
            const avg = averages?.[item.key]
            const delta = typeof avg === "number" ? score - avg : null
            return (
              <button key={item.key} className="mobile-score-row" onClick={() => onSelectCategory(item.key)}>
                <div className="mobile-score-top">
                  <span>{item.label}</span>
                  <span className="mono">{score} / 5</span>
                </div>
                <ScoreBar score={score} showNumber={false} average={avg} compact />
                <div className="mobile-score-bottom">
                  <span>{item.weight}</span>
                  <span className={`mono ${delta == null ? "pending" : delta >= 0 ? "positive" : "negative"}`}>
                    {delta == null ? "Cohort avg pending" : `${delta >= 0 ? "+" : ""}${delta.toFixed(1)} vs cohort`}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function SummaryCard({ type, title, body, accent, category }) {
  return (
    <div className="summary-card" style={{ borderLeftColor: accent }}>
      <div className="summary-icon" style={{ color: accent }}>
        {type === "strength" ? "✦" : type === "gap" ? "⚠" : "⚡"}
      </div>
      <div className="summary-label">{title}</div>
      <p className="summary-body">{body}</p>
      <div className="summary-footer">Driven by: {category}</div>
    </div>
  )
}

function ExecutiveSummary({ data }) {
  return (
    <div className="section-shell">
      <div className="section-header">
        <div>
          <p className="section-kicker">Section 3</p>
          <h2 className="section-title">Three things that matter</h2>
        </div>
        <div className="section-subtitle">
          This is the founder-facing version of the audit: the strongest advantage, the biggest credibility blocker, and the one move most likely to change the next 30 days.
        </div>
      </div>

      <div className="summary-grid">
        <SummaryCard
          type="strength"
          title="Top strength"
          body={data.executiveSummary.topStrength}
          accent={TOKENS.teal}
          category="Content & Differentiation"
        />
        <SummaryCard
          type="gap"
          title="Critical gap"
          body={data.executiveSummary.criticalGap}
          accent={TOKENS.coral}
          category="Canada readiness & trust"
        />
        <SummaryCard
          type="quickwin"
          title="Quick win"
          body={data.executiveSummary.quickWin}
          accent={TOKENS.gold}
          category="Positioning & conversion"
        />
      </div>
    </div>
  )
}

function DeepDive({ data, onHighlightCategory, findingsSectionRef }) {
  const defaultExpanded = useMemo(() => {
    return [...data.detailedFindings]
      .sort((a, b) => a.score - b.score || weightOrder[CATEGORY_META.find((item) => item.key === a.categoryKey)?.weight || "Medium"] - weightOrder[CATEGORY_META.find((item) => item.key === b.categoryKey)?.weight || "Medium"])
      .slice(0, 2)
      .map((item) => item.categoryKey)
  }, [data.detailedFindings])

  const [sortMode, setSortMode] = useState("score")
  const [expandedKeys, setExpandedKeys] = useState(defaultExpanded)

  useEffect(() => {
    setExpandedKeys(defaultExpanded)
  }, [defaultExpanded])

  const sortedFindings = useMemo(() => {
    const items = [...data.detailedFindings]
    if (sortMode === "weight") {
      return items.sort((a, b) => {
        const weightA = weightOrder[CATEGORY_META.find((item) => item.key === a.categoryKey)?.weight || "Medium"]
        const weightB = weightOrder[CATEGORY_META.find((item) => item.key === b.categoryKey)?.weight || "Medium"]
        if (weightA !== weightB) return weightA - weightB
        return a.score - b.score
      })
    }
    return items.sort((a, b) => a.score - b.score)
  }, [data.detailedFindings, sortMode])

  const allExpanded = expandedKeys.length === data.detailedFindings.length

  const togglePanel = (key) => {
    setExpandedKeys((current) => {
      if (current.includes(key)) return current.filter((item) => item !== key)
      onHighlightCategory(key)
      return [...current, key]
    })
  }

  const expandAll = () => {
    setExpandedKeys(data.detailedFindings.map((item) => item.categoryKey))
  }

  const collapseAll = () => {
    setExpandedKeys([])
  }

  return (
    <div className="section-shell" ref={findingsSectionRef}>
      <div className="section-header">
        <div>
          <p className="section-kicker">Section 4</p>
          <h2 className="section-title">Category-by-category findings</h2>
        </div>
        <div className="section-subtitle">
          The two weakest categories open first so the highest-friction issues surface immediately. Everything here is already transformed into founder-facing language.
        </div>
      </div>

      <div className="controls-row">
        <button className="soft-toggle active" onClick={allExpanded ? collapseAll : expandAll}>
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>

        <div className="sort-control">
          <label htmlFor="sortMode">Sort</label>
          <select id="sortMode" value={sortMode} onChange={(event) => setSortMode(event.target.value)}>
            <option value="score">Sort by score</option>
            <option value="weight">Sort by weight</option>
          </select>
        </div>
      </div>

      <div className="accordion-list">
        {sortedFindings.map((finding, index) => {
          const isOpen = expandedKeys.includes(finding.categoryKey)
          const meta = CATEGORY_META.find((item) => item.key === finding.categoryKey)
          const tone = getScoreTone(finding.score)
          const avg = data.benchmarking?.categoryAverages?.[finding.categoryKey] ?? null
          const delta = typeof avg === "number" ? finding.score - avg : null

          return (
            <article key={finding.categoryKey} className={`accordion-card ${isOpen ? "open" : ""}`}>
              <button
                className="accordion-head"
                onClick={() => togglePanel(finding.categoryKey)}
                aria-expanded={isOpen}
                aria-controls={`panel-${finding.categoryKey}`}
              >
                <div className="accordion-title-block">
                  <div className="accordion-index mono">{String(index + 1).padStart(2, "0")}</div>
                  <div>
                    <div className="accordion-title">{finding.categoryName}</div>
                    <div className="accordion-meta-row">
                      <span className="weight-pill">{meta?.weight || "Medium"}</span>
                      <span className="accordion-tone" style={{ color: tone.color }}>
                        {getScoreTone(finding.score).label}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="accordion-head-right">
                  <ScoreBar score={finding.score} average={avg} compact />
                  <span className={`chevron ${isOpen ? "open" : ""}`}>⌄</span>
                </div>
              </button>

              <div id={`panel-${finding.categoryKey}`} className="accordion-panel">
                <div className="score-context-strip">
                  <div className="context-heading">
                    <strong>{getScoreTone(finding.score).label}</strong>
                    <span>{finding.scoreMeaning || scoreMeaning(finding.score)}</span>
                  </div>
                  <div className="context-bar-wrap">
                    <div className="context-scale">
                      {[1, 2, 3, 4, 5].map((tick) => (
                        <span key={tick}>{tick}</span>
                      ))}
                    </div>
                    <div className="context-bar">
                      <div
                        className="context-bar-fill"
                        style={{ width: `${(finding.score / 5) * 100}%`, background: tone.color }}
                      />
                      {typeof avg === "number" ? (
                        <div className="context-diamond" style={{ left: `${(avg / 5) * 100}%` }} />
                      ) : null}
                    </div>
                  </div>
                  <div className="context-footer">
                    <span>{finding.scoreMeaning || scoreMeaning(finding.score)}</span>
                    <span className={`mono ${delta == null ? "pending" : delta >= 0 ? "positive" : "negative"}`}>
                      {delta == null ? "Cohort average pending" : `${delta >= 0 ? "+" : ""}${delta.toFixed(1)} vs cohort`}
                    </span>
                  </div>
                </div>

                <div className="finding-block">
                  <h3 className="subheading">Observations</h3>
                  <ul className="observations">
                    {finding.observations.map((item) => {
                      const split = splitEvidence(item)
                      return (
                        <li key={item}>
                          {split.anchor ? <strong>{split.anchor}</strong> : null} {split.body}
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <div className="recommendation-block">
                  <div className="recommendation-label">Recommendation</div>
                  <p>{finding.recommendation}</p>
                  <div className="impact-tags">
                    {finding.impacts.map((impact) => {
                      const impactMeta = CATEGORY_META.find((item) => item.key === impact)
                      return (
                        <span key={impact} className="impact-pill">
                          Improves {impactMeta?.shortLabel || impact}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function BenchmarkingSection({ data }) {
  if (!data.benchmarking.ready) {
    return (
      <div className="section-shell">
        <div className="section-header">
          <div>
            <p className="section-kicker">Section 5</p>
            <h2 className="section-title">Cohort benchmarking scaffold</h2>
          </div>
          <div className="section-subtitle">
            This section is intentionally wired but not fabricated. The attached xTiles source audit did not include the anonymized cohort dataset required to render the peer comparison chart honestly.
          </div>
        </div>

        <div className="benchmark-empty">
          <div className="benchmark-empty-card">
            <div className="benchmark-empty-top">
              <div>
                <div className="benchmark-empty-label">Current report status</div>
                <div className="benchmark-empty-title">Ready for official benchmark injection</div>
              </div>
              <span className="status-pill">Pending cohort data</span>
            </div>

            <p className="benchmark-empty-copy">{data.benchmarking.note}</p>

            <div className="benchmark-total-preview">
              <div className="preview-row">
                <span>{data.company.name}</span>
                <span className="mono">{data.total} / {data.maxTotal}</span>
              </div>
              <div className="benchmark-scale">
                <div className="benchmark-scale-fill" style={{ width: `${(data.total / data.maxTotal) * 100}%` }} />
              </div>
            </div>

            <div className="benchmark-checklist">
              <div className="check-item">Add `cohortAverageTotal` and `programAverageTotal`</div>
              <div className="check-item">Add `categoryAverages` for all 8 categories</div>
              <div className="check-item">Add anonymized `peers` array and current `rank`</div>
              <div className="check-item">Add `cluster` copy once the overview document is available</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="section-shell">
      <div className="section-header">
        <div>
          <p className="section-kicker">Section 5</p>
          <h2 className="section-title">Cohort benchmarking</h2>
        </div>
        <div className="section-subtitle">Populate this block when anonymized cohort data is available.</div>
      </div>
    </div>
  )
}

function MiniRadar({ data, highlightedKeys = [], onClick }) {
  const [hoverKey, setHoverKey] = useState(null)

  return (
    <button className="mini-radar-shell" onClick={onClick} aria-label="Return to radar section">
      <div className="mini-radar-label">Shape</div>
      <RadarChart
        data={data}
        showBenchmark={false}
        hoverKey={hoverKey}
        setHoverKey={setHoverKey}
        onSelectCategory={() => onClick()}
        highlightedKeys={highlightedKeys}
        compact
        showLabels={false}
      />
    </button>
  )
}

function ActionPlan({ data, highlightedKeys, setHighlightedKeys }) {
  const [copied, setCopied] = useState(false)

  const copyActionPlan = async () => {
    try {
      const text = buildActionPlanText(data)
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch (error) {
      console.error("Copy failed", error)
    }
  }

  return (
    <div className="section-shell">
      <div className="section-header">
        <div>
          <p className="section-kicker">Section 6</p>
          <h2 className="section-title">Your action plan</h2>
        </div>
        <div className="section-subtitle">
          The recommendations below are already converted from audit language into direct execution steps. Keep them short, concrete, and sequenced by practical impact.
        </div>
      </div>

      <div className="action-plan-layout">
        <div className="timeline">
          {data.quickWins.map((item, index) => (
            <div
              key={item.title}
              className="action-item"
              onMouseEnter={() => setHighlightedKeys(item.impactCategories)}
              onMouseLeave={() => setHighlightedKeys([])}
            >
              <div className="timeline-node mono">{index + 1}</div>
              <div className="action-card">
                <div className="action-top">
                  <h3>{item.title}</h3>
                  <span className={`effort-pill ${item.effort.toLowerCase().replace(/\s+/g, "-")}`}>{item.effort}</span>
                </div>
                <p>{item.description}</p>
                <div className="impact-dot-row">
                  {item.impactCategories.map((key) => {
                    const meta = CATEGORY_META.find((entry) => entry.key === key)
                    const color = getScoreTone(data.scores[key] || 3).color
                    return (
                      <span
                        key={key}
                        className={`impact-dot ${highlightedKeys.includes(key) ? "active" : ""}`}
                        style={{ borderColor: color }}
                        title={meta?.label || key}
                      >
                        {meta?.shortLabel || key}
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="action-aside">
          <div className="inset-card">
            <div className="inset-title">Impact map</div>
            <div className="inset-copy">Hover any action to see which parts of the score shape it is meant to move.</div>
            <div className="inset-radar">
              <RadarChart
                data={data}
                showBenchmark={false}
                hoverKey={null}
                setHoverKey={() => {}}
                onSelectCategory={() => {}}
                highlightedKeys={highlightedKeys}
                compact
                showLabels={false}
              />
            </div>
          </div>

          <button className="copy-button" onClick={copyActionPlan}>
            {copied ? "Copied action plan" : "Copy action plan"}
          </button>
        </div>
      </div>
    </div>
  )
}

function FooterSection({ data }) {
  return (
    <div className="section-shell footer-shell">
      <div className="footer-mark">
        <div className="footer-brand">TBDC • Sprint Week 2026</div>
        <div className="footer-meta">
          This audit was prepared by TBDC&apos;s marketing team as part of Sprint Week 2026 in Toronto.
        </div>
      </div>

      <div className="cta-block">
        <div className="cta-eyebrow">Next step</div>
        <h2>Your 1:1 marketing session is where this becomes a 90-day plan.</h2>
        <p>
          Come prepared with the highest-friction buyer question you want solved first. For xTiles, that usually means trust, Canada readiness, or how to translate neurodiversity into enterprise value.
        </p>
        <div className="cta-note" style={{ borderColor: getProgramColor(data.company.program) }}>
          As a {data.company.program} company, xTiles should explicitly use its international status and CETA-related procurement story to reduce Canadian buyer hesitation.
        </div>
        <div className="footer-actions">
          <a href={`${import.meta.env.BASE_URL}xTiles_Marketing_Audit_Report.pdf`} download className="copy-button secondary" style={{ textDecoration: 'none', textAlign: 'center' }}>
            Download as PDF
          </a>
          <a href={data.company.website} target="_blank" rel="noreferrer" className="footer-link">
            Visit website
          </a>
        </div>
      </div>

      <div className="methodology">
        Scored across eight categories on a 1–5 rubric using public digital presence analysis, AI-search visibility review, and market-entry criteria from the attached audit materials. Total possible score: {data.maxTotal}.
      </div>
    </div>
  )
}

const styles = `
:root {
  color-scheme: dark;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: ${TOKENS.bg};
  color: ${TOKENS.text};
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

a {
  color: inherit;
}

button,
select {
  font: inherit;
}

.audit-app {
  position: relative;
  min-height: 100vh;
  background:
    radial-gradient(circle at top left, rgba(46,196,182,0.07), transparent 26%),
    radial-gradient(circle at top right, rgba(212,168,67,0.08), transparent 28%),
    ${TOKENS.bg};
  overflow-x: hidden;
}

.audit-app::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.08;
  background-image: radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: linear-gradient(to bottom, rgba(0,0,0,0.7), transparent 85%);
}

.audit-app::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.018;
  background-image:
    linear-gradient(0deg, rgba(255,255,255,0.8), rgba(255,255,255,0.8)),
    linear-gradient(90deg, rgba(255,255,255,0.8), rgba(255,255,255,0.8));
  background-size: 3px 3px, 4px 4px;
  mix-blend-mode: soft-light;
}

.page-shell {
  width: min(1280px, calc(100vw - 48px));
  margin: 0 auto;
  padding: 24px 0 72px;
}

.section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 48px 0;
}

.section-shell {
  width: 100%;
  padding: 42px clamp(22px, 3vw, 36px);
  border: 1px solid ${TOKENS.border};
  border-radius: 28px;
  background: linear-gradient(180deg, rgba(19,27,46,0.98), rgba(12,18,32,0.98));
  backdrop-filter: blur(16px);
  position: relative;
  overflow: hidden;
}

.section-shell::before {
  content: "";
  position: absolute;
  inset: 0;
  border-top: 1px solid rgba(255,255,255,0.08);
  pointer-events: none;
}

.section > .section-shell,
.title-card,
.summary-card,
.accordion-card,
.benchmark-empty-card,
.action-card,
.inset-card,
.cta-block {
  box-shadow: 0 0 0 1px rgba(255,255,255,0.015);
}

.section-kicker,
.eyebrow,
.summary-label,
.recommendation-label,
.benchmark-empty-label,
.cta-eyebrow,
.mini-radar-label {
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-size: 0.74rem;
  color: ${TOKENS.muted};
}

.section-header {
  display: grid;
  grid-template-columns: 1fr minmax(280px, 420px);
  gap: 28px;
  align-items: end;
  margin-bottom: 32px;
}

.section-title,
.hero-name,
.cta-block h2 {
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.03em;
  margin: 0;
}

.section-title {
  font-size: clamp(2.2rem, 4vw, 3.5rem);
}

.section-subtitle,
.hero-verdict,
.summary-body,
.finding-block p,
.recommendation-block p,
.action-card p,
.benchmark-empty-copy,
.cta-block p,
.footer-meta,
.methodology {
  color: ${TOKENS.muted};
  line-height: 1.62;
}

.title-card {
  width: 100%;
  min-height: calc(100vh - 96px);
  padding: clamp(28px, 4vw, 56px);
  border-radius: 32px;
  background:
    radial-gradient(circle at 50% 30%, rgba(212,168,67,0.14), transparent 26%),
    linear-gradient(180deg, rgba(19,27,46,0.98), rgba(11,17,32,0.98));
  border: 1px solid ${TOKENS.border};
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.eyebrow-row,
.hero-meta,
.hero-footer,
.toggle-row,
.controls-row,
.action-top,
.footer-actions,
.benchmark-empty-top,
.preview-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.hero-name {
  font-size: clamp(4rem, 9vw, 6.2rem);
  margin-top: 18px;
}

.hero-meta {
  justify-content: flex-start;
  color: ${TOKENS.muted};
  margin-top: 18px;
  flex-wrap: wrap;
}

.hero-score-wrap {
  margin-top: clamp(32px, 8vh, 72px);
}

.hero-score {
  font-size: clamp(3.6rem, 10vw, 7rem);
  color: ${TOKENS.gold};
  line-height: 0.95;
}

.hero-verdict {
  max-width: 820px;
  margin-top: 14px;
  font-size: clamp(1.05rem, 2vw, 1.32rem);
}

.hero-progress {
  margin-top: 28px;
  width: 100%;
  height: 12px;
  border-radius: 999px;
  background: rgba(255,255,255,0.06);
  overflow: hidden;
}

.hero-progress-fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, ${TOKENS.coral} 0%, ${TOKENS.gold} 50%, ${TOKENS.teal} 100%);
  transition: width 1200ms ease;
}

.hero-footer {
  margin-top: auto;
  padding-top: 36px;
  color: ${TOKENS.muted};
  flex-wrap: wrap;
}

.program-badge,
.weight-pill,
.status-pill,
.effort-pill,
.impact-pill,
.soft-toggle,
.copy-button,
.footer-link,
.impact-dot {
  border-radius: 999px;
  border: 1px solid ${TOKENS.border};
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.program-badge,
.weight-pill,
.status-pill,
.effort-pill,
.impact-pill {
  padding: 8px 12px;
  font-size: 0.78rem;
  line-height: 1;
  background: rgba(255,255,255,0.03);
}

.soft-toggle,
.copy-button,
.footer-link {
  background: rgba(255,255,255,0.04);
  color: ${TOKENS.text};
  padding: 11px 16px;
  cursor: pointer;
  transition: background 180ms ease, transform 180ms ease, border-color 180ms ease;
}

.soft-toggle:hover,
.copy-button:hover,
.footer-link:hover,
.legend-row:hover,
.summary-card:hover,
.accordion-head:hover,
.action-card:hover,
.mobile-score-row:hover {
  background: ${TOKENS.surfaceHover};
}

.soft-toggle.active {
  border-color: rgba(212,168,67,0.35);
  box-shadow: 0 0 0 1px rgba(212,168,67,0.12) inset;
}

.micro-note {
  color: ${TOKENS.muted};
  font-size: 0.9rem;
}

.radar-layout {
  display: grid;
  grid-template-columns: minmax(380px, 1.2fr) minmax(280px, 0.9fr);
  gap: 28px;
  align-items: start;
}

.radar-visual {
  display: grid;
  gap: 18px;
}

.radar-svg {
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
  display: block;
}

.radar-label {
  fill: ${TOKENS.muted};
  font-size: 13px;
  transition: fill 180ms ease;
}

.radar-label.active {
  fill: ${TOKENS.text};
}

.radar-tooltip {
  min-height: 118px;
  border: 1px solid ${TOKENS.border};
  border-radius: 18px;
  padding: 16px;
  background: rgba(255,255,255,0.02);
  opacity: 0.92;
}

.tooltip-title {
  font-weight: 600;
  margin-bottom: 10px;
}

.tooltip-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: ${TOKENS.muted};
  margin-top: 8px;
}

.tooltip-row strong {
  color: ${TOKENS.text};
  font-weight: 600;
}

.tooltip-empty {
  color: ${TOKENS.muted};
}

.legend-list {
  display: grid;
  gap: 10px;
}

.legend-row,
.mobile-score-row,
.accordion-head {
  width: 100%;
  border: 1px solid ${TOKENS.border};
  background: rgba(255,255,255,0.03);
  color: ${TOKENS.text};
  border-radius: 18px;
  cursor: pointer;
  transition: background 180ms ease, transform 180ms ease, border-color 180ms ease;
}

.legend-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  text-align: left;
  padding: 14px 16px;
}

.legend-row.active {
  border-color: rgba(212,168,67,0.28);
}

.legend-left,
.accordion-title-block {
  display: flex;
  align-items: center;
  gap: 14px;
}

.legend-dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
}

.legend-label {
  font-weight: 600;
}

.legend-weight,
.summary-footer,
.mobile-score-bottom,
.methodology {
  font-size: 0.9rem;
  color: ${TOKENS.muted};
}

.legend-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.mono,
.hero-score,
.score-number,
.legend-score,
.legend-delta,
.accordion-index,
.timeline-node,
.preview-row .mono,
.context-footer .mono,
.mobile-score-top .mono {
  font-family: "JetBrains Mono", "SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, monospace;
}

.positive {
  color: ${TOKENS.teal};
}

.negative {
  color: ${TOKENS.coral};
}

.pending {
  color: ${TOKENS.muted};
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.summary-card {
  border: 1px solid ${TOKENS.border};
  border-left-width: 4px;
  background: rgba(255,255,255,0.03);
  border-radius: 22px;
  padding: 24px;
  transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
}

.summary-card:hover {
  transform: translateY(-2px);
}

.summary-icon {
  font-size: 1.2rem;
}

.summary-label {
  margin-top: 12px;
}

.summary-body {
  margin: 14px 0 18px;
}

.controls-row {
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.sort-control {
  display: flex;
  align-items: center;
  gap: 10px;
  color: ${TOKENS.muted};
}

.sort-control select {
  border-radius: 12px;
  border: 1px solid ${TOKENS.border};
  background: rgba(255,255,255,0.04);
  color: ${TOKENS.text};
  padding: 10px 12px;
}

.accordion-list {
  display: grid;
  gap: 12px;
}

.accordion-card {
  border: 1px solid ${TOKENS.border};
  background: rgba(255,255,255,0.03);
  border-radius: 22px;
  overflow: hidden;
}

.accordion-card.open {
  border-color: rgba(212,168,67,0.24);
}

.accordion-head {
  padding: 18px 20px;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  border: none;
  border-radius: 0;
}

.accordion-title {
  font-size: 1.08rem;
  font-weight: 600;
}

.accordion-index {
  font-size: 1rem;
  color: ${TOKENS.gold};
}

.accordion-meta-row,
.impact-tags,
.impact-dot-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.accordion-head-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.chevron {
  font-size: 1.35rem;
  color: ${TOKENS.muted};
  transition: transform 180ms ease;
}

.chevron.open {
  transform: rotate(180deg);
}

.accordion-panel {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 320ms ease, opacity 220ms ease, padding 220ms ease;
  padding: 0 20px;
}

.accordion-card.open .accordion-panel {
  max-height: 1200px;
  opacity: 1;
  padding: 0 20px 20px;
}

.score-context-strip,
.recommendation-block,
.inset-card,
.benchmark-empty-card,
.cta-block {
  border: 1px solid ${TOKENS.border};
  border-radius: 20px;
  background: rgba(255,255,255,0.03);
}

.score-context-strip {
  padding: 18px;
  margin-bottom: 18px;
}

.context-heading,
.context-footer,
.mobile-score-top,
.mobile-score-bottom,
.benchmark-checklist,
.footer-mark {
  display: grid;
  gap: 8px;
}

.context-scale {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  font-size: 0.78rem;
  color: ${TOKENS.muted};
  margin-bottom: 8px;
}

.context-bar,
.score-bar {
  width: 100%;
  position: relative;
  background: rgba(255,255,255,0.07);
  border-radius: 999px;
  height: 10px;
}

.context-bar {
  height: 12px;
}

.context-bar-fill,
.score-bar-fill,
.benchmark-scale-fill {
  height: 100%;
  border-radius: inherit;
  transition: width 520ms ease;
}

.context-diamond,
.score-bar-diamond {
  width: 11px;
  height: 11px;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%) rotate(45deg);
  border: 1.5px solid rgba(255,255,255,0.9);
  background: ${TOKENS.bg};
}

.score-bar-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 168px;
}

.score-bar-wrap.compact {
  min-width: 140px;
}

.score-number {
  min-width: 18px;
  text-align: right;
}

.finding-block {
  margin-bottom: 18px;
}

.subheading {
  margin: 0 0 12px;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${TOKENS.muted};
}

.observations {
  margin: 0;
  padding-left: 18px;
  color: ${TOKENS.muted};
  line-height: 1.65;
}

.observations li + li {
  margin-top: 10px;
}

.recommendation-block {
  padding: 18px;
  border-left: 4px solid ${TOKENS.teal};
  background: linear-gradient(180deg, rgba(26,37,64,0.9), rgba(19,27,46,0.88));
}

.recommendation-block p {
  color: ${TOKENS.text};
  margin-top: 10px;
  margin-bottom: 14px;
}

.impact-pill {
  background: rgba(46,196,182,0.08);
  border-color: rgba(46,196,182,0.16);
  color: ${TOKENS.text};
}

.benchmark-empty {
  display: grid;
}

.benchmark-empty-card {
  padding: 24px;
}

.benchmark-empty-title {
  font-size: 1.32rem;
  font-weight: 650;
}

.benchmark-total-preview {
  margin-top: 20px;
  padding: 18px;
  border-radius: 18px;
  background: rgba(255,255,255,0.025);
  border: 1px solid rgba(255,255,255,0.05);
}

.benchmark-scale {
  height: 12px;
  border-radius: 999px;
  background: rgba(255,255,255,0.07);
  overflow: hidden;
  margin-top: 12px;
}

.benchmark-scale-fill {
  background: linear-gradient(90deg, ${TOKENS.coral} 0%, ${TOKENS.gold} 50%, ${TOKENS.teal} 100%);
}

.benchmark-checklist {
  margin-top: 18px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.check-item {
  padding: 14px 16px;
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.02);
  color: ${TOKENS.muted};
}

.action-plan-layout {
  display: grid;
  grid-template-columns: 1.2fr minmax(260px, 340px);
  gap: 24px;
  align-items: start;
}

.timeline {
  position: relative;
  padding-left: 26px;
  display: grid;
  gap: 16px;
}

.timeline::before {
  content: "";
  position: absolute;
  left: 17px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: linear-gradient(180deg, rgba(212,168,67,0.4), rgba(212,168,67,0.08));
}

.action-item {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 16px;
  align-items: start;
}

.timeline-node {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: ${TOKENS.gold};
  color: ${TOKENS.bg};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  margin-top: 16px;
  position: relative;
  z-index: 1;
}

.action-card {
  padding: 20px;
  border: 1px solid ${TOKENS.border};
  background: rgba(255,255,255,0.03);
  border-radius: 22px;
  transition: background 180ms ease, transform 180ms ease;
}

.action-card:hover {
  transform: translateY(-2px);
}

.action-card h3 {
  margin: 0;
  font-size: 1.08rem;
}

.effort-pill.this-week {
  background: rgba(212,168,67,0.14);
}

.effort-pill.this-month {
  background: rgba(59,130,246,0.10);
}

.effort-pill.this-quarter {
  background: rgba(255,255,255,0.05);
}

.impact-dot {
  padding: 8px 12px;
  font-size: 0.78rem;
  color: ${TOKENS.text};
  background: rgba(255,255,255,0.03);
}

.impact-dot.active {
  box-shadow: 0 0 0 1px rgba(255,255,255,0.04) inset, 0 0 24px rgba(212,168,67,0.08);
}

.action-aside {
  display: grid;
  gap: 16px;
  position: sticky;
  top: 24px;
}

.inset-card {
  padding: 18px;
}

.inset-title {
  font-size: 1rem;
  font-weight: 650;
}

.inset-copy {
  margin-top: 8px;
  color: ${TOKENS.muted};
  line-height: 1.55;
}

.inset-radar {
  margin-top: 18px;
}

.copy-button.secondary {
  background: rgba(255,255,255,0.02);
}

.footer-shell {
  min-height: auto;
}

.footer-brand {
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.82rem;
  color: ${TOKENS.gold};
}

.cta-block {
  margin-top: 18px;
  padding: 28px;
}

.cta-block h2 {
  font-size: clamp(2rem, 4.2vw, 3.3rem);
  margin-top: 8px;
}

.cta-note {
  margin-top: 20px;
  padding: 16px 18px;
  border-left: 4px solid ${TOKENS.gold};
  background: rgba(255,255,255,0.03);
  border-radius: 18px;
  color: ${TOKENS.text};
}

.footer-link {
  text-decoration: none;
}

.methodology {
  margin-top: 20px;
  max-width: 920px;
}

.floating-nav {
  position: fixed;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 999px;
  background: rgba(11,17,32,0.68);
  backdrop-filter: blur(14px);
}

.nav-dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.34);
  background: transparent;
  cursor: pointer;
  transition: background 180ms ease, transform 180ms ease, border-color 180ms ease;
}

.nav-dot.active {
  background: ${TOKENS.gold};
  border-color: ${TOKENS.gold};
  transform: scale(1.14);
}

.back-to-top {
  position: fixed;
  right: 20px;
  bottom: 20px;
  width: 46px;
  height: 46px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(11,17,32,0.8);
  color: ${TOKENS.text};
  backdrop-filter: blur(14px);
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition: opacity 180ms ease, transform 180ms ease;
  z-index: 48;
}

.back-to-top.show {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

.mini-radar-shell {
  position: fixed;
  left: 20px;
  bottom: 20px;
  z-index: 48;
  border: 1px solid rgba(255,255,255,0.08);
  background: rgba(11,17,32,0.82);
  color: ${TOKENS.text};
  border-radius: 22px;
  padding: 12px 14px;
  cursor: pointer;
  backdrop-filter: blur(14px);
  display: grid;
  gap: 8px;
}

.radar-visual.compact .radar-svg {
  max-width: 150px;
}

.mobile-score-list,
.radar-mobile {
  display: none;
}

.visible .summary-card,
.visible .legend-row,
.visible .action-item,
.visible .accordion-card {
  animation: riseIn 500ms ease both;
}

.summary-card:nth-child(2),
.legend-row:nth-child(2),
.action-item:nth-child(2) {
  animation-delay: 120ms;
}

.summary-card:nth-child(3),
.legend-row:nth-child(3),
.action-item:nth-child(3) {
  animation-delay: 240ms;
}

.legend-row:nth-child(4),
.action-item:nth-child(4) {
  animation-delay: 360ms;
}

.legend-row:nth-child(5),
.action-item:nth-child(5) {
  animation-delay: 420ms;
}

@keyframes riseIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1199px) {
  .page-shell {
    width: min(1100px, calc(100vw - 32px));
  }

  .section-header {
    grid-template-columns: 1fr;
  }

  .radar-layout,
  .action-plan-layout {
    grid-template-columns: 1fr;
  }

  .action-aside {
    position: static;
  }

  .summary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .benchmark-checklist {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .page-shell {
    width: calc(100vw - 20px);
    padding-bottom: 96px;
  }

  .section {
    min-height: auto;
    padding: 18px 0;
  }

  .section-shell,
  .title-card {
    padding: 22px 18px;
    border-radius: 22px;
  }

  .hero-name {
    font-size: 3.2rem;
  }

  .hero-score {
    font-size: 3.3rem;
  }

  .summary-grid {
    grid-template-columns: 1fr;
  }

  .radar-desktop,
  .floating-nav,
  .mini-radar-shell {
    display: none !important;
  }

  .radar-mobile,
  .mobile-score-list {
    display: block;
  }

  .mobile-score-list {
    display: grid;
    gap: 12px;
  }

  .mobile-score-row {
    text-align: left;
    padding: 14px;
  }

  .mobile-score-top {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 10px;
  }

  .mobile-score-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 10px;
  }

  .accordion-head,
  .accordion-title-block,
  .accordion-head-right,
  .hero-footer,
  .toggle-row,
  .controls-row,
  .action-top,
  .footer-actions,
  .benchmark-empty-top,
  .preview-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .score-bar-wrap,
  .score-bar-wrap.compact {
    min-width: 100%;
    width: 100%;
  }

  .back-to-top {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
    scroll-behavior: auto !important;
  }
}

@media print {
  :root {
    color-scheme: light;
  }

  body {
    background: white !important;
    color: #111827 !important;
  }

  .audit-app::before,
  .audit-app::after,
  .floating-nav,
  .back-to-top,
  .mini-radar-shell,
  .soft-toggle,
  .copy-button,
  .footer-link {
    display: none !important;
  }

  .page-shell {
    width: 100%;
    padding: 0;
  }

  .section,
  .title-card {
    min-height: auto !important;
    padding: 0 !important;
  }

  .section-shell,
  .title-card,
  .summary-card,
  .accordion-card,
  .benchmark-empty-card,
  .action-card,
  .inset-card,
  .cta-block {
    background: white !important;
    color: #111827 !important;
    border: 1px solid #d1d5db !important;
    box-shadow: none !important;
  }

  .section-subtitle,
  .hero-verdict,
  .summary-body,
  .observations,
  .methodology,
  .footer-meta,
  .benchmark-empty-copy,
  .action-card p {
    color: #4b5563 !important;
  }

  .accordion-panel {
    max-height: none !important;
    opacity: 1 !important;
    overflow: visible !important;
    padding: 0 20px 20px !important;
  }

  .radar-mobile {
    display: none !important;
  }

  .radar-desktop {
    display: block !important;
  }
}
`

export default function App() {
  const data = AUDIT_DATA
  const sectionRefs = useRef({})
  const findingsAnchorRef = useRef(null)
  const [activeSection, setActiveSection] = useState("title")
  const [showFloatingNav, setShowFloatingNav] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [miniRadarKeys, setMiniRadarKeys] = useState([])

  const registerSectionRef = (id) => (node) => {
    if (node) sectionRefs.current[id] = node
  }

  useEffect(() => {
    if (typeof window === "undefined") return

    const update = () => {
      const midpoint = window.scrollY + window.innerHeight * 0.42
      let current = "title"

      SECTION_DEFS.forEach((section) => {
        const node = sectionRefs.current[section.id]
        if (node && midpoint >= node.offsetTop) current = section.id
      })

      setActiveSection(current)
      setShowFloatingNav(window.scrollY > window.innerHeight * 0.35)
      setShowBackToTop(window.scrollY > window.innerHeight * 0.8)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)

    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  const navigateToSection = (id) => {
    const node = sectionRefs.current[id]
    if (node) node.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const handleSelectCategory = (key) => {
    setMiniRadarKeys([key])
    const node = sectionRefs.current.findings
    if (node) node.scrollIntoView({ behavior: "smooth", block: "start" })
    if (findingsAnchorRef.current) {
      const panel = findingsAnchorRef.current.querySelector(`#panel-${key}`)
      if (panel) {
        window.setTimeout(() => {
          const card = panel.closest(".accordion-card")
          card?.scrollIntoView({ behavior: "smooth", block: "center" })
        }, 340)
      }
    }
  }

  const showMiniRadar = !["title", "radar"].includes(activeSection)

  return (
    <div className="audit-app">
      <style>{styles}</style>

      <FloatingNav activeSection={activeSection} onNavigate={navigateToSection} show={showFloatingNav} />
      <BackToTop show={showBackToTop} onClick={() => navigateToSection("title")} />
      {showMiniRadar ? <MiniRadar data={data} highlightedKeys={miniRadarKeys} onClick={() => navigateToSection("radar")} /> : null}

      <main className="page-shell">
        <SectionBlock id="title" registerRef={registerSectionRef("title")}>
          <TitleCard data={data} activeSection={activeSection} />
        </SectionBlock>

        <SectionBlock id="radar" registerRef={registerSectionRef("radar")}>
          <RadarSection data={data} onSelectCategory={handleSelectCategory} miniRadarKeys={miniRadarKeys} />
        </SectionBlock>

        <SectionBlock id="summary" registerRef={registerSectionRef("summary")}>
          <ExecutiveSummary data={data} />
        </SectionBlock>

        <SectionBlock id="findings" registerRef={registerSectionRef("findings")}>
          <DeepDive data={data} onHighlightCategory={(key) => setMiniRadarKeys([key])} findingsSectionRef={findingsAnchorRef} />
        </SectionBlock>

        <SectionBlock id="benchmarking" registerRef={registerSectionRef("benchmarking")}>
          <BenchmarkingSection data={data} />
        </SectionBlock>

        <SectionBlock id="actions" registerRef={registerSectionRef("actions")}>
          <ActionPlan data={data} highlightedKeys={miniRadarKeys} setHighlightedKeys={setMiniRadarKeys} />
        </SectionBlock>

        <SectionBlock id="footer" registerRef={registerSectionRef("footer")} className="footer-section">
          <FooterSection data={data} />
        </SectionBlock>
      </main>
    </div>
  )
}
