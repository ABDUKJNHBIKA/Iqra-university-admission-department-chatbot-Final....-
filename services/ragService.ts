
import { KNOWLEDGE_BASE } from './knowledgeBase';

export const retrieveContext = (query: string): string => {
  const queryWords = query.toLowerCase().split(/\s+/);

  let bestMatch = {
    score: 0,
    text: "No specific information found. Please use general knowledge.",
  };

  KNOWLEDGE_BASE.forEach(chunk => {
    let score = 0;
    const chunkWords = chunk.toLowerCase().split(/\s+/);
    
    queryWords.forEach(word => {
      if (chunk.toLowerCase().includes(word)) {
        score++;
      }
    });

    // Bonus for more unique words matching
    const uniqueQueryWords = new Set(queryWords);
    let uniqueMatches = 0;
    uniqueQueryWords.forEach(word => {
        if(chunk.toLowerCase().includes(word)) {
            uniqueMatches++;
        }
    })
    score += uniqueMatches * 2;


    if (score > bestMatch.score) {
      bestMatch = { score, text: chunk };
    }
  });

  // Only return context if it's a reasonably good match
  if (bestMatch.score > 2) {
    return bestMatch.text;
  }
  
  return "I couldn't find specific information in my knowledge base about that. I'll answer based on my general knowledge.";
};
