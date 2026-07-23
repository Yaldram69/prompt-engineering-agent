export const frameworkCatalog = [
  {
    name: 'RTF',
    structure: 'Role, Task, Format',
    purpose: 'Best for direct writing tasks that need a concise and clear instruction.',
    bestUseCases: ['Email writing', 'Simple content drafting', 'Short professional responses'],
    strengths: ['Simple and efficient', 'Very low token overhead', 'Easy to apply'],
    limitations: ['Less rich for complex strategic tasks'],
    whenToUse: 'Use when the task is clear, direct, and does not need deep context or multi-step reasoning.',
    whenNotToUse: 'Do not use when the task requires layered context, audience nuance, or detailed structure.',
    template: ['Role', 'Task', 'Context', 'Format', 'Constraints']
  },
  {
    name: 'CO-STAR',
    structure: 'Context, Objective, Style, Tone, Audience, Response',
    purpose: 'Best for marketing, content, and communication tasks that need audience and tone awareness.',
    bestUseCases: ['Marketing campaigns', 'Content creation', 'Social media plans'],
    strengths: ['Strong audience and tone alignment', 'Good for content quality', 'Structured and readable'],
    limitations: ['Can be slightly heavier than needed for very simple requests'],
    whenToUse: 'Use when the output must fit a specific audience and style.',
    whenNotToUse: 'Do not use when the request is very simple or already self-explanatory.',
    template: ['Context', 'Objective', 'Style', 'Tone', 'Audience', 'Response']
  },
  {
    name: 'RISEN',
    structure: 'Role, Instructions, Steps, End Goal, Narrowing',
    purpose: 'Best for analytical, comparison, and decision-support tasks that require structured reasoning.',
    bestUseCases: ['Comparisons', 'Decision-making', 'Reasoning-heavy analysis'],
    strengths: ['Encourages disciplined reasoning', 'Good for high-quality recommendations', 'Balances depth and clarity'],
    limitations: ['More detailed than needed for basic tasks'],
    whenToUse: 'Use when the task needs clear logic, evaluation criteria, or multiple decision steps.',
    whenNotToUse: 'Do not use for straightforward writing or simple transformation tasks.',
    template: ['Role', 'Instructions', 'Steps', 'End Goal', 'Narrowing']
  },
  {
    name: 'CARE',
    structure: 'Context, Action, Result, Example',
    purpose: 'Best for tasks that need practical guidance and examples.',
    bestUseCases: ['Instructional prompts', 'Guidance requests', 'Problem-solving'],
    strengths: ['Practical', 'Good for examples and outcomes', 'Easy to understand'],
    limitations: ['Less strong for highly creative or strategic tasks'],
    whenToUse: 'Use when the user needs a clear action plan with an example or expected result.',
    whenNotToUse: 'Do not use for very short tasks that only need a direct answer.',
    template: ['Context', 'Action', 'Result', 'Example']
  },
  {
    name: 'TAG',
    structure: 'Task, Action, Goal',
    purpose: 'Best for simple, direct tasks that need a compact prompt without much overhead.',
    bestUseCases: ['Quick writing', 'Simple generation tasks', 'Short planning prompts'],
    strengths: ['Very lightweight', 'Excellent token efficiency', 'Easy to implement'],
    limitations: ['Too minimal for complex or nuanced tasks'],
    whenToUse: 'Use when the request is clear and compact.',
    whenNotToUse: 'Do not use when the output needs deeper context or audience framing.',
    template: ['Task', 'Action', 'Goal']
  },
  {
    name: 'CRISPE',
    structure: 'Capacity, Role, Insight, Statement, Personality, Execution',
    purpose: 'Best for complex planning, strategy, and execution-oriented tasks.',
    bestUseCases: ['Business strategy', 'Project planning', 'Execution-focused prompts'],
    strengths: ['Excellent for structured planning', 'Strong for strategy and execution', 'Highly detailed'],
    limitations: ['Can be overkill for simple tasks'],
    whenToUse: 'Use when the task requires clear planning, direction, and deliverables.',
    whenNotToUse: 'Do not use for short or basic requests.',
    template: ['Capacity', 'Role', 'Insight', 'Statement', 'Personality', 'Execution']
  },
  {
    name: 'No Framework Required',
    structure: 'Minimal refinement',
    purpose: 'Best when the original request is already clear and does not benefit from a formal prompt structure.',
    bestUseCases: ['Translation', 'Simple rewrites', 'Short factual requests'],
    strengths: ['Minimal overhead', 'Very efficient', 'Keeps the request natural'],
    limitations: ['Not suitable for complex or layered tasks'],
    whenToUse: 'Use when the original request is already sufficient and adding structure would be unnecessary.',
    whenNotToUse: 'Do not use when the task needs more structure, context, or deliverables.',
    template: ['Original Request', 'Refined Instruction']
  }
];

function normalizeText(value) {
  return (value || '').trim();
}

function classifyTask(input) {
  const text = normalizeText(input).toLowerCase();
  const taskSignals = [
    { name: 'email', patterns: [/\bemail\b/, /\bmessage\b/, /\bletter\b/, /\bfollow up\b/, /\bmeeting\b/] },
    { name: 'marketing', patterns: [/marketing|campaign|social media|content|post|advert|brand|linkedin|promotion/i] },
    { name: 'analysis', patterns: [/analyz|analysis|research|investigate|evaluate|assess|study/i] },
    { name: 'comparison', patterns: [/compare|versus|vs\.|difference|recommend|better|choose/i] },
    { name: 'planning', patterns: [/plan|strategy|roadmap|business plan|launch|goal|objective/i] },
    { name: 'coding', patterns: [/code|program|script|api|debug|implement|function/i] },
    { name: 'summarization', patterns: [/summarize|summary|outline|condense|brief/i] },
    { name: 'translation', patterns: [/translate|translation|german|french|spanish|language/i] },
    { name: 'creative', patterns: [/story|brainstorm|idea|creative|poem|novel|script/i] }
  ];

  for (const signal of taskSignals) {
    if (signal.patterns.some((pattern) => pattern.test(text))) {
      return signal.name;
    }
  }

  return 'writing';
}

function inferComplexity(input) {
  const words = normalizeText(input).split(/\s+/).filter(Boolean).length;
  const hasMultipleConstraints = /(and|also|plus|while|but|however|for|target|audience|constraint|requirements)/i.test(input);

  if (words > 35 || hasMultipleConstraints) {
    return 'high';
  }

  if (words > 18) {
    return 'medium';
  }

  return 'low';
}

function shouldUseNoFramework(input) {
  const text = normalizeText(input);
  if (!text) {
    return false;
  }

  const simplePatterns = [
    /\btranslate\b/i,
    /\bparaphrase\b/i,
    /\brewrite\b/i,
    /\bfix grammar\b/i,
    /\bwhat is\b/i,
    /\bdefine\b/i,
    /\bgood morning\b/i,
    /\bhello\b/i,
    /\bthanks\b/i
  ];

  const isSimple = simplePatterns.some((pattern) => pattern.test(text)) || (text.length < 40 && !/(create|write|analyze|compare|plan|strategy|email|campaign|business|code|research|present|interview|proposal|marketing|sales|develop)/i.test(text));

  return isSimple;
}

function inferRole(task) {
  switch (task) {
    case 'email':
      return 'professional communication assistant';
    case 'marketing':
      return 'senior marketing strategist';
    case 'analysis':
    case 'comparison':
      return 'business analyst';
    case 'planning':
      return 'strategy consultant';
    case 'coding':
      return 'software engineering mentor';
    case 'summarization':
      return 'content summarizer';
    case 'creative':
      return 'creative writer';
    case 'translation':
      return 'language specialist';
    default:
      return 'helpful AI assistant';
  }
}

function inferAudience(input) {
  const text = normalizeText(input);
  if (/senior management/i.test(text)) {
    return 'senior management';
  }
  if (/young professionals/i.test(text)) {
    return 'young professionals';
  }
  if (/customer/i.test(text) || /client/i.test(text)) {
    return 'customer or client';
  }
  if (/team/i.test(text)) {
    return 'the team';
  }
  return 'the intended audience';
}

function inferTone(input) {
  const text = normalizeText(input).toLowerCase();
  if (/formal|professional|polite|respectful/i.test(text)) {
    return 'formal and professional';
  }
  if (/friendly|warm|casual/i.test(text)) {
    return 'friendly and approachable';
  }
  return 'clear and professional';
}

function inferFormat(task) {
  switch (task) {
    case 'email':
      return 'Use a concise email structure with subject, greeting, body, and closing';
    case 'marketing':
      return 'Use headings, bullet points, and a practical campaign structure';
    case 'comparison':
      return 'Use a comparison table or side-by-side evaluation';
    case 'planning':
      return 'Use a structured plan with milestones, actions, and deliverables';
    case 'coding':
      return 'Use clear implementation steps and code-oriented guidance';
    default:
      return 'Use a clear and well-organized structure';
  }
}

function inferConstraints(input) {
  const text = normalizeText(input);
  const constraints = [];

  if (/social media/i.test(text)) {
    constraints.push('Prioritize social media as the main channel');
  }
  if (/kuala lumpur/i.test(text)) {
    constraints.push('Focus on the Kuala Lumpur context');
  }
  if (/young professionals/i.test(text)) {
    constraints.push('Target young professionals');
  }
  if (/professional/i.test(text)) {
    constraints.push('Keep the tone professional');
  }

  return constraints.length ? constraints.join(' | ') : 'Stay concise, practical, and aligned with the request';
}

function buildObjective(input) {
  const text = normalizeText(input);
  return text.length > 140 ? `Complete the following task: ${text}` : `Perform the requested task: ${text}`;
}

function selectFramework(input, task) {
  const text = normalizeText(input);

  if (shouldUseNoFramework(text)) {
    return frameworkCatalog.find((framework) => framework.name === 'No Framework Required');
  }

  if (task === 'marketing' || /campaign|social media|content|promotion|brand/i.test(text)) {
    return frameworkCatalog.find((framework) => framework.name === 'CO-STAR');
  }

  if (task === 'comparison' || /compare|recommend|better|choose|pros|cons/i.test(text)) {
    return frameworkCatalog.find((framework) => framework.name === 'RISEN');
  }

  if (task === 'planning' || task === 'coding' || /strategy|plan|roadmap|project/i.test(text)) {
    return frameworkCatalog.find((framework) => framework.name === 'CRISPE');
  }

  if (task === 'email' || task === 'writing' || /write|draft|compose/i.test(text)) {
    return frameworkCatalog.find((framework) => framework.name === 'RTF');
  }

  if (task === 'analysis' || task === 'summarization' || /research|guide|explain/i.test(text)) {
    return frameworkCatalog.find((framework) => framework.name === 'CARE');
  }

  return frameworkCatalog.find((framework) => framework.name === 'TAG');
}

function buildOptimizedPrompt(input, framework, task) {
  const text = normalizeText(input);
  const role = inferRole(task);
  const objective = buildObjective(text);
  const context = `User request: ${text}`;
  const audience = inferAudience(text);
  const tone = inferTone(text);
  const format = inferFormat(task);
  const constraints = inferConstraints(text);

  if (framework.name === 'No Framework Required') {
    return `Please ${text.replace(/^please\s+/i, '')}. If useful, clarify the desired tone, audience, or output format before proceeding.`;
  }

  if (framework.name === 'RTF') {
    return [
      `Role: You are a ${role}.`,
      `Task: ${objective}.`,
      `Context: ${context}`,
      `Format: ${format}.`,
      `Constraints: ${constraints}.`
    ].join('\n');
  }

  if (framework.name === 'CO-STAR') {
    return [
      `Context: ${context}`,
      `Objective: ${objective}.`,
      `Style: Make the response clear, actionable, and tailored to the audience.`,
      `Tone: ${tone}.`,
      `Audience: ${audience}.`,
      `Response: ${format}.`
    ].join('\n');
  }

  if (framework.name === 'RISEN') {
    return [
      `Role: You are a ${role}.`,
      `Instructions: ${objective}.`,
      `Steps: Break the task into clear stages, evaluate the most important factors, and provide a reasoned conclusion.`,
      `End Goal: Deliver a well-reasoned recommendation or answer that is practical and concise.`,
      `Narrowing: Focus on the user\'s specific request and keep the response aligned with ${constraints}.`
    ].join('\n');
  }

  if (framework.name === 'CARE') {
    return [
      `Context: ${context}`,
      `Action: ${objective}.`,
      `Result: Produce a practical answer with clear guidance and useful detail.`,
      `Example: Include a concrete example or model response relevant to the request.`
    ].join('\n');
  }

  if (framework.name === 'TAG') {
    return [
      `Task: ${objective}.`,
      `Action: Deliver a concise and useful response that directly satisfies the request.`,
      `Goal: Keep the output clear, practical, and efficient.`
    ].join('\n');
  }

  return [
    `Capacity: You are a ${role}.`,
    `Role: ${objective}.`,
    `Insight: Consider the user context, constraints, and likely audience.`,
    `Statement: Provide a clear plan or strategy that is actionable and realistic.`,
    `Personality: Keep the tone ${tone}.`,
    `Execution: ${format}.`
  ].join('\n');
}

function explainSelection(framework, task, input) {
  const text = normalizeText(input);

  if (framework.name === 'No Framework Required') {
    return 'The request is already simple and self-contained, so a formal framework would add unnecessary complexity.';
  }

  if (framework.name === 'CO-STAR') {
    return 'This task needs clear audience, tone, style, and output structure, so CO-STAR is a strong fit.';
  }

  if (framework.name === 'RISEN') {
    return 'This request benefits from structured reasoning, evaluation, and a clear end result, so RISEN fits well.';
  }

  if (framework.name === 'CRISPE') {
    return 'This task needs a more deliberate plan and execution structure, so CRISPE is appropriate.';
  }

  if (framework.name === 'RTF') {
    return 'The request is direct and practical, so a lightweight role-task-format structure is enough.';
  }

  if (framework.name === 'CARE') {
    return 'This task needs practical guidance and a clear example-oriented response, so CARE fits well.';
  }

  return `This request is best handled with a compact framework because the task is ${task} and does not require heavy structure.`;
}

function generateRecommendation(input, overrideFrameworkName) {
  const task = classifyTask(input);
  const selectedFramework = overrideFrameworkName
    ? frameworkCatalog.find((framework) => framework.name === overrideFrameworkName) || selectFramework(input, task)
    : selectFramework(input, task);

  return {
    task,
    framework: selectedFramework.name,
    explanation: explainSelection(selectedFramework, task, input),
    optimizedPrompt: buildOptimizedPrompt(input, selectedFramework, task)
  };
}

export { classifyTask, inferComplexity, generateRecommendation };
