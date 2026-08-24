import type {
  SummaryOptions,
  SummaryResult,
  ReadabilityMetrics,
  KeyPoint,
  ImprovementSuggestion
} from '../types';

// Stop words list for frequency filtering
const STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren\'t', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can', 'can\'t', 'cannot',
  'could', 'couldn\'t', 'did', 'didn\'t', 'do', 'does', 'doesn\'t', 'doing', 'don\'t', 'down', 'during', 'each',
  'few', 'for', 'from', 'further', 'had', 'hadn\'t', 'has', 'hasn\'t', 'have', 'haven\'t', 'having', 'he', 'he\'d',
  'he\'ll', 'he\'s', 'her', 'here', 'here\'s', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'how\'s', 'i',
  'i\'d', 'i\'ll', 'i\'m', 'i\'ve', 'if', 'in', 'into', 'is', 'isn\'t', 'it', 'it\'s', 'its', 'itself', 'let\'s',
  'me', 'more', 'most', 'mustn\'t', 'my', 'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once', 'only', 'or',
  'other', 'ought', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'shan\'t', 'she', 'she\'d', 'she\'ll',
  'she\'s', 'should', 'shouldn\'t', 'so', 'some', 'such', 'than', 'that', 'that\'s', 'the', 'their', 'theirs',
  'them', 'themselves', 'then', 'there', 'there\'s', 'these', 'they', 'they\'d', 'they\'ll', 'they\'re', 'they\'ve',
  'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'wasn\'t', 'we', 'we\'d',
  'we\'ll', 'we\'re', 'we\'ve', 'were', 'weren\'t', 'what', 'what\'s', 'when', 'when\'s', 'where', 'where\'s',
  'which', 'while', 'who', 'who\'s', 'whom', 'why', 'why\'s', 'with', 'won\'t', 'would', 'wouldn\'t', 'you',
  'you\'d', 'you\'ll', 'you\'re', 'you\'ve', 'your', 'yours', 'yourself', 'yourselves', 'this', 'that', 'page'
]);

/**
 * Main summary generation entry point
 */
export async function generateSmartSummary(
  text: string,
  options: SummaryOptions,
  pageCount?: number
): Promise<SummaryResult> {
  const startTime = performance.now();
  const cleanText = text.trim();

  // If user requested AI API and provided key
  if (options.useAiApi && options.apiKey) {
    try {
      const aiResult = await generateAiSummary(cleanText, options);
      if (aiResult) {
        const metrics = calculateMetrics(cleanText);
        const suggestions = generateImprovementSuggestions(cleanText, metrics);
        return {
          ...aiResult,
          metrics,
          suggestions,
          extractedText: cleanText,
          pageCount,
          wordCount: metrics.wordCount,
          extractedAt: new Date(),
          processingTimeMs: Math.round(performance.now() - startTime),
          isAiGenerated: true
        };
      }
    } catch (err) {
      console.warn('AI API summary failed, falling back to local NLP engine:', err);
    }
  }

  // Fallback / Default: Advanced Local NLP Extractive Summarizer
  const metrics = calculateMetrics(cleanText);
  const { summary, bulletPoints } = buildNlpSummary(cleanText, options.length, options.focusTone);
  const keyPoints = extractKeyPoints(cleanText);
  const suggestions = generateImprovementSuggestions(cleanText, metrics);

  const endTime = performance.now();

  return {
    summary,
    bulletPoints,
    keyPoints,
    metrics,
    suggestions,
    extractedText: cleanText,
    pageCount,
    wordCount: metrics.wordCount,
    extractedAt: new Date(),
    processingTimeMs: Math.round(endTime - startTime),
    isAiGenerated: false
  };
}

/**
 * Calculate readability index and document structure metrics
 */
function calculateMetrics(text: string): ReadabilityMetrics {
  const words = text.match(/\b[a-zA-Z0-9']+\b/g) || [];
  const wordCount = words.length || 1;

  // Split into sentences avoiding abbreviations
  const rawSentences = text
    .replace(/(?:mr|mrs|ms|dr|prof|inc|ltd|co|etc|e\.g|i\.e)\./gi, '$1_DOT_')
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"'])/);
  const sentences = rawSentences.filter(s => s.trim().length > 5);
  const sentenceCount = sentences.length || 1;

  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  const paragraphCount = paragraphs.length || 1;

  const avgSentenceLength = Math.round((wordCount / sentenceCount) * 10) / 10;
  
  let totalCharacters = 0;
  let totalSyllables = 0;
  words.forEach(w => {
    totalCharacters += w.length;
    totalSyllables += countSyllables(w);
  });
  const avgWordLength = Math.round((totalCharacters / wordCount) * 10) / 10;

  // Flesch-Kincaid Reading Ease calculation
  const fkScore = Math.min(
    100,
    Math.max(
      0,
      Math.round(206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (totalSyllables / wordCount))
    )
  );

  let readingEase = 'Standard';
  let gradeLevel = 'High School';

  if (fkScore >= 80) {
    readingEase = 'Very Easy';
    gradeLevel = 'Elementary / 6th Grade';
  } else if (fkScore >= 70) {
    readingEase = 'Easy';
    gradeLevel = '7th Grade';
  } else if (fkScore >= 60) {
    readingEase = 'Standard';
    gradeLevel = '8th & 9th Grade';
  } else if (fkScore >= 50) {
    readingEase = 'Fairly Difficult';
    gradeLevel = '10th to 12th Grade';
  } else if (fkScore >= 30) {
    readingEase = 'Difficult';
    gradeLevel = 'College Level';
  } else {
    readingEase = 'Very Academic / Dense';
    gradeLevel = 'Post-Graduate';
  }

  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return {
    fleschKincaidScore: fkScore,
    readingEase,
    gradeLevel,
    avgSentenceLength,
    avgWordLength,
    readingTimeMinutes,
    wordCount,
    sentenceCount,
    paragraphCount
  };
}

/**
 * Count approximate syllables in a word
 */
function countSyllables(word: string): number {
  word = word.toLowerCase().trim();
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  word = word.replace(/^y/, '');
  const match = word.match(/[aeiouy]{1,2}/g);
  return match ? match.length : 1;
}

/**
 * Core NLP Extractive Summarization Engine
 */
function buildNlpSummary(
  text: string,
  length: 'short' | 'medium' | 'long',
  tone?: string
): { summary: string; bulletPoints: string[] } {
  const paragraphs = text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  
  const allSentences: { text: string; paragraphIdx: number; sentenceIdx: number; score: number }[] = [];

  const wordFreq: Record<string, number> = {};
  const words = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
  words.forEach(w => {
    if (!STOP_WORDS.has(w)) {
      wordFreq[w] = (wordFreq[w] || 0) + 1;
    }
  });

  let globalSentCount = 0;
  paragraphs.forEach((paragraph, pIdx) => {
    const pSentences = paragraph
      .replace(/(?:mr|mrs|ms|dr|prof|inc|ltd|co|etc|e\.g|i\.e)\./gi, '$1_DOT_')
      .split(/(?<=[.!?])\s+(?=[A-Z0-9"'])/);

    pSentences.forEach((rawSent, sIdx) => {
      const sentText = rawSent.replace(/_DOT_/g, '.').trim();
      if (sentText.length < 15) return;

      const sentWords = sentText.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
      let score = 0;

      sentWords.forEach(w => {
        if (wordFreq[w]) {
          score += wordFreq[w];
        }
      });

      if (sentWords.length > 0) {
        score = score / Math.sqrt(sentWords.length);
      }

      if (pIdx === 0 && sIdx === 0) score *= 2.0;
      else if (sIdx === 0) score *= 1.4;

      if (/\d+(?:\.\d+)?%?|\$\d+/.test(sentText)) {
        score *= 1.3;
      }

      if (/(?:conclud|result|recommend|finding|objective|summary|important|key|primary|demonstrat|show|increase|decrease|growth)/i.test(sentText)) {
        score *= 1.5;
      }

      allSentences.push({
        text: sentText,
        paragraphIdx: pIdx,
        sentenceIdx: globalSentCount++,
        score
      });
    });
  });

  const sortedSentences = [...allSentences].sort((a, b) => b.score - a.score);

  let targetCount = 3;
  if (length === 'short') targetCount = Math.min(3, Math.ceil(allSentences.length * 0.25));
  else if (length === 'medium') targetCount = Math.min(6, Math.ceil(allSentences.length * 0.4));
  else if (length === 'long') targetCount = Math.min(10, Math.ceil(allSentences.length * 0.6));

  targetCount = Math.max(2, targetCount);

  const selected = sortedSentences.slice(0, targetCount);
  selected.sort((a, b) => a.sentenceIdx - b.sentenceIdx);

  const bulletPoints = selected.map(s => s.text);
  let summary = '';

  if (length === 'short') {
    summary = `**Executive Summary:**\n\n` + selected.map(s => s.text).join(' ');
  } else if (length === 'medium') {
    const mainTakeaways = selected.slice(0, 3).map(s => s.text).join(' ');
    const detailedPoints = selected.slice(3).map(s => `• ${s.text}`).join('\n');
    
    summary = `**Executive Overview:**\n${mainTakeaways}\n\n**Core Highlights:**\n${detailedPoints || selected.map(s => `• ${s.text}`).join('\n')}`;
  } else {
    const lead = selected.slice(0, 2).map(s => s.text).join(' ');
    const middle = selected.slice(2, 6).map(s => `• ${s.text}`).join('\n');
    const conclusion = selected.slice(6).map(s => s.text).join(' ');

    summary = `**Executive Summary:**\n${lead}\n\n**Detailed Analysis & Key Findings:**\n${middle}\n\n${conclusion ? `**Concluding Insights:**\n${conclusion}` : ''}`;
  }

  if (tone === 'executive') {
    summary = summary.replace(/\bExecutive Summary\b/g, 'Strategic Brief');
  } else if (tone === 'technical') {
    summary = summary.replace(/\bExecutive Summary\b/g, 'Technical Summary');
  } else if (tone === 'simplified') {
    summary = summary.replace(/\bExecutive Summary\b/g, 'Key Takeaways');
  }

  return { summary, bulletPoints };
}

/**
 * Extract Categorized Key Points
 */
function extractKeyPoints(text: string): KeyPoint[] {
  const keyPoints: KeyPoint[] = [];
  const sentences = text.split(/(?<=[.!?])\s+/);

  sentences.forEach(s => {
    const trimmed = s.trim();
    if (/\b\d+(?:\.\d+)?%|\$\d+(?:,\d{3})*(?:\.\d+)?|\b\d{4}\b|\b\d+\s+(?:million|billion|users|percent|dollars|revenue|growth)\b/i.test(trimmed)) {
      if (trimmed.length > 20 && trimmed.length < 200 && keyPoints.length < 4) {
        keyPoints.push({
          category: 'metric',
          text: trimmed,
          confidence: 0.95
        });
      }
    }
  });

  sentences.forEach(s => {
    const trimmed = s.trim();
    if (/\b(?:must|should|recommend|action|need to|ensure|implement|require|plan to|next steps)\b/i.test(trimmed)) {
      if (trimmed.length > 20 && trimmed.length < 200 && keyPoints.filter(k => k.category === 'action_item').length < 4) {
        keyPoints.push({
          category: 'action_item',
          text: trimmed,
          confidence: 0.9
        });
      }
    }
  });

  const wordCounts: Record<string, number> = {};
  const capitalizedWords = text.match(/\b[A-Z][a-z]{3,}(?:\s+[A-Z][a-z]{3,})*\b/g) || [];
  capitalizedWords.forEach(phrase => {
    if (!STOP_WORDS.has(phrase.toLowerCase()) && phrase.length > 4) {
      wordCounts[phrase] = (wordCounts[phrase] || 0) + 1;
    }
  });

  const sortedPhrases = Object.entries(wordCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  sortedPhrases.forEach(([phrase, freq]) => {
    keyPoints.push({
      category: 'key_concept',
      text: `Key Concept: "${phrase}" (Mentioned ${freq} time${freq > 1 ? 's' : ''} in text)`,
      confidence: 0.85
    });
  });

  if (keyPoints.length < 3) {
    sentences.slice(0, 3).forEach(s => {
      if (s.trim().length > 30) {
        keyPoints.push({
          category: 'takeaway',
          text: s.trim(),
          confidence: 0.8
        });
      }
    });
  }

  return keyPoints;
}

/**
 * Generate actionable Document Improvement Suggestions
 */
function generateImprovementSuggestions(text: string, metrics: ReadabilityMetrics): ImprovementSuggestion[] {
  const suggestions: ImprovementSuggestion[] = [];

  if (metrics.avgSentenceLength > 24) {
    suggestions.push({
      id: 'sent-length',
      type: 'clarity',
      severity: 'high',
      title: 'Reduce Long & Complex Sentences',
      description: `Your average sentence length is ${metrics.avgSentenceLength} words. Aim for 15-20 words per sentence to improve readability and retention.`,
      example: 'Break complex compound sentences into two concise statements.'
    });
  }

  if (metrics.fleschKincaidScore < 45) {
    suggestions.push({
      id: 'readability-dense',
      type: 'conciseness',
      severity: 'medium',
      title: 'Simplify Dense Vocabulary',
      description: `The document scored ${metrics.fleschKincaidScore}/100 on Flesch Reading Ease (${metrics.gradeLevel}). Readers may find this text difficult to parse quickly.`,
      example: 'Replace multi-syllabic jargon with direct, plain language.'
    });
  }

  if (metrics.paragraphCount < 3 && metrics.wordCount > 250) {
    suggestions.push({
      id: 'format-blocks',
      type: 'formatting',
      severity: 'medium',
      title: 'Break Up Dense Blocks of Text',
      description: `The document contains long paragraphs (${Math.round(metrics.wordCount / metrics.paragraphCount)} words per block). Use bullet points and subheadings to improve scannability.`,
      example: 'Convert lists inside paragraphs into bulleted or numbered items.'
    });
  }

  const passiveMatches = text.match(/\b(?:is|was|were|are|been|being)\s+[a-z]+ed\b/gi) || [];
  if (passiveMatches.length > 4) {
    suggestions.push({
      id: 'passive-voice',
      type: 'tone',
      severity: 'low',
      title: 'Minimize Passive Voice',
      description: `Detected ${passiveMatches.length} instances of passive phrasing (e.g., "${passiveMatches[0]}"). Active voice makes documents more engaging and direct.`,
      example: 'Change "The report was reviewed by the team" to "The team reviewed the report."'
    });
  }

  const hasHeadings = /^#{1,4}\s+|^[A-Z0-9\s]{4,}:$/m.test(text);
  if (!hasHeadings && metrics.wordCount > 300) {
    suggestions.push({
      id: 'struct-headings',
      type: 'structure',
      severity: 'high',
      title: 'Add Descriptive Headings & Sections',
      description: 'The document lacks explicit section headers. Adding structural headings helps readers navigate key topic transitions.',
      example: 'Use headers like "1. Executive Overview", "2. Financial Results", "3. Next Steps".'
    });
  }

  return suggestions;
}

/**
 * Optional AI API Summarization
 */
async function generateAiSummary(
  text: string,
  options: SummaryOptions
): Promise<{ summary: string; bulletPoints: string[]; keyPoints: KeyPoint[] } | null> {
  const prompt = `You are an expert executive document analyst. Please analyze the following text and generate a structured summary.
Length requirement: ${options.length.toUpperCase()} summary.
Focus Tone: ${options.focusTone || 'balanced'}.

Text to analyze:
"""
${text.slice(0, 15000)}
"""

Please respond in JSON format with keys:
- "summary": (markdown string of summary)
- "bulletPoints": (array of strings of main takeaways)
- "keyPoints": array of objects with keys "category" ("takeaway"|"metric"|"action_item"|"key_concept") and "text" string.`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${options.apiKey}`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  });

  if (!response.ok) {
    throw new Error(`Gemini API returned status ${response.status}`);
  }

  const data = await response.json();
  const rawJson = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (rawJson) {
    const parsed = JSON.parse(rawJson);
    return {
      summary: parsed.summary || '',
      bulletPoints: parsed.bulletPoints || [],
      keyPoints: (parsed.keyPoints || []).map((k: any) => ({
        category: k.category || 'takeaway',
        text: k.text || '',
        confidence: 0.95
      }))
    };
  }

  return null;
}
