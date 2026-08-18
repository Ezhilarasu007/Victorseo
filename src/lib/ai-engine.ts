export interface GeneratedTitle {
  title: string;
  ctrScore: number;
  charCount: number;
  powerWord: string;
  angle: string;
}

export interface GeneratedKeyword {
  keyword: string;
  category: "High Volume" | "Long-Tail Search" | "Low Competition";
  searchVolume: number; // Index 1-100
  competition: "Low" | "Medium" | "High";
}

export interface ThumbnailBrief {
  visualConcept: string;
  textOverlay: string;
  colorPalette: string[];
  focalPoint: string;
  clickRating: number;
  tips: string[];
}

export interface CalendarDayPlan {
  day: string;
  title: string;
  contentType: "Long-form Video" | "YouTube Shorts" | "Community Post";
  focusKeyword: string;
  publishingTime: string;
}

/**
 * Generate 10 high-CTR YouTube titles dynamically.
 */
export function generateTitles(topic: string, keyword: string = "", tone: string = "High CTR"): GeneratedTitle[] {
  const seed = topic.trim() || "YouTube Creator Strategy";
  const mainKw = keyword.trim() || seed.split(" ")[0] || "SEO";

  const templates = [
    { format: `How to Master ${seed} (Step-by-Step Guide)`, angle: "Educational / How-To", power: "Step-by-Step" },
    { format: `The Secret to ${seed} Nobody Talks About`, angle: "Curiosity Hook", power: "Secret" },
    { format: `5 ${seed} Mistakes That Are Ruining Your Channel`, angle: "Warning / Fear of Missing Out", power: "Mistakes" },
    { format: `I Tried ${seed} for 30 Days (Real Results)`, angle: "Case Study / Personal Proof", power: "Real Results" },
    { format: `Why 90% of Creators Fail at ${seed}`, angle: "Contrarian Challenge", power: "Fail" },
    { format: `The Ultimate ${seed} Playbook for 2026`, angle: "Authority Resource", power: "Ultimate" },
    { format: `How I Scaled My Channel with ${mainKw} (Fast Track)`, angle: "Growth Proof", power: "Fast Track" },
    { format: `Stop Doing ${seed} Wrong! (Do This Instead)`, angle: "Actionable Fix", power: "Do This Instead" },
    { format: `The Only ${mainKw} Strategy You Need This Year`, angle: "Definitive Guide", power: "Only Strategy" },
    { format: `From 0 to 10K Subscribers with ${seed}`, angle: "Milestone Story", power: "0 to 10K" },
  ];

  return templates.map((t, idx) => {
    const title = t.format;
    const baseCtr = 82 + ((idx * 3 + seed.length) % 17);
    return {
      title,
      ctrScore: Math.min(99, baseCtr),
      charCount: title.length,
      powerWord: t.power,
      angle: t.angle,
    };
  });
}

/**
 * Generate a complete, SEO-formatted YouTube description with timestamps and tags.
 */
export function generateDescription(
  title: string,
  keyPoints: string = "",
  ctaLink: string = "",
  customHashtags: string = ""
): string {
  const cleanTitle = title.trim() || "YouTube SEO & Channel Growth Blueprint";
  const pointsList = keyPoints
    ? keyPoints.split("\n").filter(Boolean).map((p) => `- ${p.trim()}`)
    : [
        "- Proven search intent matching techniques",
        "- How to structure high-retention video intros",
        "- Actionable metadata optimization checklist",
        "- Sustainable growth without artificial tactics",
      ];

  const tags = customHashtags
    ? customHashtags
    : `#YouTubeSEO #${cleanTitle.split(" ")[0] || "Creator"} #YouTubeGrowth #ContentStrategy`;

  return `In this video: ${cleanTitle}

We break down the step-by-step framework to maximize your YouTube search rankings, click-through rates, and retention.

📌 TOPICS COVERED:
${pointsList.join("\n")}

⏰ TIMESTAMPS:
00:00 - Introduction & Key Hook
01:30 - Core Strategy Breakdown
04:45 - Step-by-Step Execution
08:15 - Common Mistakes & Fixes
11:00 - Final Action Plan & Summary

🔗 RESOURCES & LINKS:
${ctaLink ? ctaLink : "Visit VictorSEO: https://www.victorseo.ai"}

💡 Enjoyed this video? Subscribe to the channel and turn on notifications for weekly YouTube growth tips!

${tags}`;
}

/**
 * Generate keyword research output with category tags and volume ratings.
 */
export function generateKeywords(seedTopic: string): {
  keywords: GeneratedKeyword[];
  tagsString: string;
} {
  const seed = seedTopic.trim() || "YouTube SEO";
  const word = seed.split(" ")[0] || "YouTube";

  const list: GeneratedKeyword[] = [
    { keyword: `${seed} tutorial`, category: "High Volume", searchVolume: 92, competition: "Medium" },
    { keyword: `${seed} for beginners`, category: "High Volume", searchVolume: 88, competition: "Low" },
    { keyword: `how to get views with ${seed}`, category: "Long-Tail Search", searchVolume: 79, competition: "Low" },
    { keyword: `best ${word} optimization strategy 2026`, category: "Long-Tail Search", searchVolume: 84, competition: "Low" },
    { keyword: `${seed} watch hours hack`, category: "High Volume", searchVolume: 95, competition: "High" },
    { keyword: `organic ${seed} growth`, category: "Low Competition", searchVolume: 71, competition: "Low" },
    { keyword: `${word} channel audit checklist`, category: "Low Competition", searchVolume: 68, competition: "Low" },
    { keyword: `${seed} algorithm secrets`, category: "High Volume", searchVolume: 90, competition: "Medium" },
    { keyword: `viral ${seed} tips`, category: "Long-Tail Search", searchVolume: 76, competition: "Low" },
  ];

  const tagsString = list.map((item) => item.keyword).join(", ");

  return { keywords: list, tagsString };
}

/**
 * Generate thumbnail brief & text overlay concept.
 */
export function generateThumbnailBrief(title: string, emotion: string = "Curiosity"): ThumbnailBrief {
  const cleanTitle = title.trim() || "YouTube Growth Blueprint";
  const words = cleanTitle.split(" ");
  const shortOverlay = words.slice(0, 3).join(" ").toUpperCase() || "DO THIS NOW";

  return {
    visualConcept: `High-contrast close-up subject with an expressive ${emotion.toLowerCase()} facial reaction on the right side. On the left side, display bright bold text overlay with an escalating growth graph or before/after metric box.`,
    textOverlay: shortOverlay,
    colorPalette: ["#00F0FF (Neon Cyan)", "#FF2A6D (Vibrant Pink/Red)", "#05D5E6 (Electric Blue)", "#0B0C10 (Dark Matte Background)"],
    focalPoint: "Expressive subject face + bold 3-word text overlay",
    clickRating: 94,
    tips: [
      "Keep text overlay under 4 words for instant mobile readability.",
      "Use high color contrast between text and background.",
      "Incorporate visual proof (e.g. arrow, percentage increase badge).",
    ],
  };
}

/**
 * Generate a 4-week publishing calendar plan.
 */
export function generateContentPlan(niche: string = "Tech & Creator Growth", frequency: string = "3x per week"): CalendarDayPlan[] {
  return [
    { day: "Week 1 - Mon", title: `Complete ${niche} Setup Guide for Beginners`, contentType: "Long-form Video", focusKeyword: `${niche} setup`, publishingTime: "6:00 PM EST" },
    { day: "Week 1 - Wed", title: `3 Quick ${niche} Hacks You Didn't Know`, contentType: "YouTube Shorts", focusKeyword: `${niche} hacks`, publishingTime: "4:00 PM EST" },
    { day: "Week 1 - Fri", title: `My Top 5 ${niche} Tools I Use Daily`, contentType: "Long-form Video", focusKeyword: `best ${niche} tools`, publishingTime: "5:00 PM EST" },
    { day: "Week 2 - Mon", title: `Why Most Creators Fail at ${niche} (And How to Fix It)`, contentType: "Long-form Video", focusKeyword: `${niche} mistakes`, publishingTime: "6:00 PM EST" },
    { day: "Week 2 - Wed", title: `The #1 Mistake to Avoid in ${niche}`, contentType: "YouTube Shorts", focusKeyword: `${niche} tips`, publishingTime: "4:00 PM EST" },
    { day: "Week 2 - Fri", title: `${niche} Case Study: From Zero to 10,000 Views`, contentType: "Long-form Video", focusKeyword: `${niche} case study`, publishingTime: "5:00 PM EST" },
    { day: "Week 3 - Mon", title: `Ultimate ${niche} Checklist for 2026`, contentType: "Long-form Video", focusKeyword: `${niche} checklist`, publishingTime: "6:00 PM EST" },
    { day: "Week 3 - Fri", title: `Q&A: Answering Your Biggest ${niche} Questions`, contentType: "Long-form Video", focusKeyword: `${niche} questions`, publishingTime: "5:00 PM EST" },
  ];
}
