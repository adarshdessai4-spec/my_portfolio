import {
  PROFILE,
  CASE_STUDIES,
  PROJECTS,
  EXPERIENCE,
  CERTS,
  TOOLING_PILLARS,
  ARCHITECTURE_PLAYBOOKS,
  SOLUTION_PATTERNS,
} from '../components/portfolio-data';

type KnowledgeSegment = {
  id: string;
  title: string;
  summary: string;
  href: string;
  keywords: string[];
  suggestions: string[];
  tokens: Set<string>;
};

export type ConciergeReference = {
  label: string;
  href: string;
};

export type ConciergeResult = {
  reply: string;
  references: ConciergeReference[];
  suggestions: string[];
};

const QUICK_SUGGESTIONS = [
  'Show me how you guardrail GenAI systems.',
  'What’s your approach to observability?',
  'Give me a RAG architecture overview.',
  'How do you scope OCR automation?',
] as const;

const tokenize = (input: string) =>
  input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

const enrichKeywords = (keywords: string[]): string[] => {
  const mapped: Record<string, string[]> = {
    rag: ['retrieval', 'knowledge', 'search'],
    observability: ['monitoring', 'metrics', 'telemetry', 'eval'],
    ocr: ['document', 'forms', 'extraction'],
    agents: ['workflow', 'assistant', 'automation'],
    safety: ['guardrail', 'compliance', 'security'],
  };

  const extras = keywords
    .flatMap((key) => mapped[key.toLowerCase()] ?? [])
    .filter(Boolean);

  return Array.from(new Set([...keywords, ...extras]));
};

const buildSegments = (): KnowledgeSegment[] => {
  const segments: KnowledgeSegment[] = [
    {
      id: 'profile',
      title: `${PROFILE.name} — Profile`,
      summary: `${PROFILE.title}. ${PROFILE.blurb}`,
      href: '#top',
      keywords: ['profile', 'background', 'experience', 'about'],
      suggestions: [
        'What sets your architecture philosophy apart?',
        'Tell me about your delivery style.',
      ],
      tokens: new Set<string>(),
    },
    ...PROFILE.philosophy.map((item, index) => ({
      id: `philosophy-${index}`,
      title: item.title,
      summary: item.summary,
      href: '#philosophy',
      keywords: ['philosophy', 'approach', 'principles'],
      suggestions: ['How do you ensure fast iteration with governance in place?'],
      tokens: new Set<string>(),
    })),
    ...CASE_STUDIES.map((caseStudy) => ({
      id: `case-${caseStudy.title}`,
      title: caseStudy.title,
      summary: `${caseStudy.summary} Highlights: ${caseStudy.highlights.join('; ')} Stack: ${caseStudy.stack.join(', ')}`,
      href: '#projects',
      keywords: ['case study', 'project', ...caseStudy.stack, ...caseStudy.highlights],
      suggestions: ['Walk me through the rollout playbook.', 'What metrics did you track?'],
      tokens: new Set<string>(),
    })),
    ...PROJECTS.map((project) => ({
      id: `product-${project.name}`,
      title: project.name,
      summary: `${project.desc} Stack: ${project.stack.join(', ')}`,
      href: '#builds',
      keywords: ['product', 'build', ...project.stack],
      suggestions: ['How is this different from other builds?'],
      tokens: new Set<string>(),
    })),
    ...EXPERIENCE.map((exp) => ({
      id: `experience-${exp.org}`,
      title: `${exp.role} — ${exp.org}`,
      summary: `${exp.time}. Highlights: ${exp.bullets.join('; ')}`,
      href: '#experience',
      keywords: ['experience', 'role', 'history', ...exp.bullets],
      suggestions: ['What responsibilities did you own there?'],
      tokens: new Set<string>(),
    })),
    ...TOOLING_PILLARS.map((pillar) => ({
      id: `tooling-${pillar.title}`,
      title: pillar.title,
      summary: pillar.bullets.join('; '),
      href: '#tooling',
      keywords: ['tooling', 'ops', 'observability', ...pillar.bullets],
      suggestions: ['How do you keep GenAI systems production ready?'],
      tokens: new Set<string>(),
    })),
    ...ARCHITECTURE_PLAYBOOKS.map((playbook) => ({
      id: `playbook-${playbook.id}`,
      title: playbook.title,
      summary: `${playbook.summary} Highlights: ${playbook.highlights.join('; ')}`,
      href: '#playbooks',
      keywords: ['architecture', 'playbook', ...playbook.highlights],
      suggestions: ['What are the guardrails and safety checks?'],
      tokens: new Set<string>(),
    })),
    ...SOLUTION_PATTERNS.map((pattern) => ({
      id: `solution-${pattern.id}`,
      title: pattern.title,
      summary: `${pattern.prompt} Timeline: ~${pattern.baseWeeks} weeks. Stack: ${pattern.stack.join(', ')}. Differentiators: ${pattern.differentiators.join('; ')}`,
      href: '#estimator',
      keywords: ['estimate', 'timeline', 'stack', ...pattern.stack],
      suggestions: ['Can you adapt this for a regulated industry?'],
      tokens: new Set<string>(),
    })),
    {
      id: 'certifications',
      title: 'Certifications & Learning',
      summary: `Recent learning focus: ${CERTS.join(', ')}`,
      href: '#learning',
      keywords: ['certifications', 'learning', 'upskilling'],
      suggestions: ['How are you staying current with GenAI advances?'],
      tokens: new Set<string>(),
    },
  ];

  return segments.map((segment) => {
    const segmentKeywords = enrichKeywords(segment.keywords);
    const tokens = new Set(tokenize(`${segment.title} ${segment.summary} ${segmentKeywords.join(' ')}`));
    return { ...segment, keywords: segmentKeywords, tokens };
  });
};

const SEGMENTS = buildSegments();

const scoreSegment = (queryTokens: string[], segment: KnowledgeSegment) => {
  let score = 0;
  for (const token of queryTokens) {
    if (segment.tokens.has(token)) {
      score += 2;
    } else if (segment.keywords.some((keyword) => keyword.toLowerCase() === token)) {
      score += 3;
    }
  }
  return score;
};

const classifyIntent = (latestMessage: string) => {
  const message = latestMessage.toLowerCase();
  if (message.includes('rag')) return 'rag';
  if (message.includes('agent')) return 'agents';
  if (message.includes('ocr') || message.includes('document')) return 'ocr';
  if (message.includes('observability') || message.includes('monitoring')) return 'observability';
  if (message.includes('safety') || message.includes('guard')) return 'safety';
  if (message.includes('experience') || message.includes('background')) return 'profile';
  return 'general';
};

export const listQuickSuggestions = () => [...QUICK_SUGGESTIONS];

const buildIntentTone = (intent: string) => {
  switch (intent) {
    case 'rag':
      return {
        intro:
          "You're asking about enterprise RAG patterns—here’s how I keep them fast, accurate, and safe:",
        outro:
          'Need more? Ask for retrieval tuning, eval loop design, or rollout sequencing details.',
      };
    case 'agents':
      return {
        intro:
          'Guardrailed agents work when orchestration, policies, and fallbacks align. This is my go-to blueprint:',
        outro:
          'Happy to dive into tool routing, Temporal workflows, or governance hooks if you want specifics.',
      };
    case 'ocr':
      return {
        intro:
          'Document intelligence requires OCR, layout parsing, and human QA to mesh. Here’s the fabric I deploy:',
        outro:
          'We can go deeper on reviewer UX, validation rules, or dashboards—just ask.',
      };
    case 'observability':
      return {
        intro:
          'Observability/EvalOps keeps GenAI trustworthy. These are the telemetry loops I ship by default:',
        outro:
          'Want to see Langfuse dashboards, golden sets, or alerting thresholds? Happy to expand.',
      };
    case 'safety':
      return {
        intro:
          'Safety and compliance run through every layer. These guardrails land on day zero:',
        outro:
          'Ask about the red-team harness, policy gates, or audit trails if you need more depth.',
      };
    case 'profile':
      return {
        intro: "Here’s the quick take on my background and operating style:",
        outro:
          'Need references, engagement models, or org fit details? Ping me and I’ll expand.',
      };
    default:
      return {
        intro:
          'Pulled together the pieces that map to what you just asked—straight from this portfolio:',
        outro:
          'If you want to pivot, try asking about RAG, agents, observability, or delivery approach.',
      };
  }
};

const assembleReply = (
  intent: string,
  latestContent: string,
  segments: { segment: KnowledgeSegment; score: number }[],
  previousMessages: { role: string; content: string }[],
) => {
  const tone = buildIntentTone(intent);
  const priorUserTurns = previousMessages.filter((msg) => msg.role === 'user');
  const followUpHint =
    priorUserTurns.length > 1 ? 'Thanks for the follow-up—building on our earlier chat:' : undefined;

  const openers = [
    followUpHint,
    tone.intro,
    `You asked: “${latestContent.trim()}”`,
  ].filter(Boolean);

  const details = segments.map(({ segment }) => {
    const concise = segment.summary.length > 220 ? `${segment.summary.slice(0, 217)}…` : segment.summary;
    return `• ${segment.title} — ${concise}`;
  });

  const closer = tone.outro;

  return [...openers, '', ...details, '', closer].join('\n').trim();
};

const attemptDirectAnswer = (query: string): ConciergeResult | null => {
  const normalized = query.toLowerCase();
  const suggestions = Array.from(
    new Set<string>([
      'Give me a RAG architecture overview.',
      'How do you guardrail GenAI systems?',
      'What’s your approach to observability?',
      'How do you scope OCR automation?',
    ]),
  ).slice(0, 5);

  if (/(email|mail|contact|reach|connect)/.test(normalized)) {
    return {
      reply: `You can reach me directly at ${PROFILE.email} and I typically respond within one business day. If you prefer async notes, the contact section links to a Calendly for deeper dives.`,
      references: [{ label: 'Contact', href: '#contact' }],
      suggestions,
    };
  }

  if (/(website|site|portfolio link|url)/.test(normalized)) {
    return {
      reply: `My primary site is ${PROFILE.website}. It hosts additional case studies, writing, and ways to engage.`,
      references: [
        { label: 'Contact', href: '#contact' },
        { label: 'Products & Builds', href: '#builds' },
      ],
      suggestions,
    };
  }

  if (/(married|relationship|family|age|salary|religion|politics|personal|kids|children)/.test(normalized)) {
    return {
      reply: "I stay focused on professional topics across GenAI architecture, delivery, and safety. Let's keep the conversation there.",
      references: [
        { label: 'AI Architecture Philosophy', href: '#philosophy' },
        { label: 'Tooling & Ops Backbone', href: '#tooling' },
      ],
      suggestions,
    };
  }

  if (/(name|who are you|introduce|introduction|about you)/.test(normalized)) {
    return {
      reply: `I'm ${PROFILE.name}, an ${PROFILE.title}. ${PROFILE.blurb}`,
      references: [
        { label: 'Profile', href: '#top' },
        { label: 'AI Architecture Philosophy', href: '#philosophy' },
      ],
      suggestions,
    };
  }

  if (/(where|based|location)/.test(normalized)) {
    return {
      reply: `I'm currently based in ${PROFILE.location}. Remote and hybrid collaborations fit my operating model.`,
      references: [{ label: 'Contact', href: '#contact' }],
      suggestions,
    };
  }

  if (/(experience|background|history|career)/.test(normalized)) {
    const highlight = EXPERIENCE.map((exp) => `${exp.role} @ ${exp.org} (${exp.time})`).join('; ');
    return {
      reply: `Career snapshot: ${highlight}. Happy to unpack responsibilities or outcomes from any of these roles.`,
      references: [{ label: 'Experience', href: '#experience' }],
      suggestions,
    };
  }

  if (/(stack|tools|ops|platform)/.test(normalized)) {
    const stackHighlights = TOOLING_PILLARS.map((pillar) => pillar.title).join(', ');
    return {
      reply: `My delivery toolkit covers ${stackHighlights}. The Tooling & Ops Backbone section breaks down observability, deployment, and safety practices in detail.`,
      references: [{ label: 'Tooling & Ops Backbone', href: '#tooling' }],
      suggestions,
    };
  }

  if (/(certifications|learning|courses)/.test(normalized)) {
    return {
      reply: `Active learning focus: ${CERTS.join(', ')}. I refresh these as platform capabilities evolve.`,
      references: [{ label: 'Certifications & Learning', href: '#learning' }],
      suggestions,
    };
  }

  return null;
};

export function handleConciergeQuery(messages: { role: string; content: string }[]): ConciergeResult {
  const latest = [...messages].reverse().find((msg) => msg.role === 'user');
  if (!latest) {
    return {
      reply:
        "I'm here to talk about GenAI architecture, delivery, and safety. Ask me about RAG, agents, OCR, observability, or anything else you spotted.",
      references: [],
      suggestions: listQuickSuggestions(),
    };
  }

  const intent = classifyIntent(latest.content);
  const queryTokens = tokenize(latest.content);

  const directAnswer = attemptDirectAnswer(latest.content);
  if (directAnswer) {
    return directAnswer;
  }

  const scored = SEGMENTS.map((segment) => ({
    segment,
    score: scoreSegment(queryTokens, segment),
  }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const fallbackSegments =
    scored.length > 0
      ? scored
      : SEGMENTS.filter((segment) => segment.id.startsWith('playbook')).slice(0, 2).map((segment) => ({
          segment,
          score: 1,
        }));

  const references: ConciergeReference[] = fallbackSegments.map(({ segment }) => ({
    label: segment.title,
    href: segment.href,
  }));

  const suggestionPool = new Set<string>(listQuickSuggestions());
  fallbackSegments.forEach(({ segment }) => {
    segment.suggestions.forEach((suggestion) => suggestionPool.add(suggestion));
  });

  const reply = assembleReply(intent, latest.content, fallbackSegments, messages);

  return {
    reply,
    references,
    suggestions: Array.from(suggestionPool).slice(0, 5),
  };
}
