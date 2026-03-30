export const problemDetails = {
  "Why can't first time used car buyers verify car histories, conditions and future maintenance costs?": {
    problemBreakdown: "Purchasing a used car is highly frictional due to information asymmetry. Buyers lack transparent vehicle history, true condition reports, and predictive maintenance costs, leading to financial anxiety.",
    whyItMatters: "Used car sales dwarf new car sales globally. Resolving trust deficits unlocks massive market liquidity and prevents millions of tons of waste.",
    targetUsers: {
      primary: "First-time vehicle buyers with limited mechanical knowledge.",
      secondary: "Used car dealerships looking to build trust.",
      personas: "The 'Anxious Student', The 'Budget-Conscious Parent'."
    },
    solutions: ["Blockchain-verified maintenance ledgers.", "AI-driven OBD2 diagnostic consumer reports.", "Standardized mechanic-as-a-service pre-purchase inspections."],
    productIdea: "A consumer app connecting a cheap Bluetooth OBD2 scanner to AI analysis, instantly generating a 'Car Health Score' and 5-year predicted cost ledger.",
    features: {
      mustHave: ["VIN history integration", "Plain-English diagnostic translations", "Predicted cost calculator"],
      niceToHave: ["AR mechanic visualizer", "Direct negotiation proxy"]
    },
    userFlow: ["Enter VIN / Connect Scanner", "Run 60-second analysis", "View standard Health Report", "See actionable price negotiation points"],
    market: {
      size: "$1.5 Trillion (Global Used Car Market)",
      demand: "Extremely High (Pain point severity: 9/10)",
      monetization: "Per-report microtransactions, B2B API licensing.",
      users: "40M+ annual transactions in the US alone."
    },
    business: {
      goals: "Establish the de-facto trust metric for used vehicles.",
      kpis: "Report generation volume, user negotiation success rate.",
      constraints: "Access to proprietary OEM data, hardware distribution."
    },
    gtm: "Target peer-to-peer marketplaces with a free basic checker, upselling the AI mechanic report."
  },
  "default": {
    problemBreakdown: "This problem statement highlights significant friction, lack of transparency, or inefficiency in a high-value user journey. Existing solutions are either too expensive, deeply fragmented, or entirely non-existent.",
    whyItMatters: "Minimizing this friction unlocks massive economic value and drastically reduces cognitive load for the end user. The cost of the status quo is high.",
    targetUsers: {
      primary: "Everyday consumers or SMBs experiencing this painful friction point.",
      secondary: "Enterprise stakeholders dependent on this value chain.",
      personas: "The 'Frustrated Professional', The 'Resource-Constrained Individual'."
    },
    solutions: ["A centralized platform aggregating verified data.", "An AI-powered concierge to automate the heavy lifting.", "A niche marketplace connecting supply directly to demand."],
    productIdea: "An end-to-end SaaS application that abstracts the complexity of this entire domain into a simple, automated 3-step interface.",
    features: {
      mustHave: ["Core workflow automation", "Data verification engine", "Secure transaction layer"],
      niceToHave: ["Social proof mechanics", "Advanced analytics dashboard"]
    },
    userFlow: ["Onboarding via simple OAuth", "Input structured constraints", "System generates optimized path", "User executes with one click"],
    market: {
      size: "Multi-Billion TAM with highly scalable YoY growth.",
      demand: "Urgent/High Priority",
      monetization: "Freemium SaaS model with premium B2B enterprise tiers.",
      users: "Millions of users impacted daily globally."
    },
    business: {
      goals: "Capture 10% market share within 18 months, achieve high retention.",
      kpis: "CAC, LTV, Monthly Active Users, Net Promoter Score.",
      constraints: "Regulatory hurdles, behavioral change requirements."
    },
    gtm: "Content-led SEO strategy, robust affiliate partnerships, and viral loop mechanisms baked into the core product sharing features."
  }
};
