// Simple markdown parser for basic formatting
export const parseMarkdown = (text) => {
  if (!text) return [];
  
  // Split by lines to handle line breaks
  const lines = text.split('\n');
  
  return lines.map((line, lineIndex) => {
    // Parse bold text **text**
    const parts = [];
    let lastIndex = 0;
    
    // Find all **text** patterns
    const boldRegex = /\*\*(.*?)\*\*/g;
    let match;
    
    while ((match = boldRegex.exec(line)) !== null) {
      // Add text before the match
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          content: line.substring(lastIndex, match.index)
        });
      }
      
      // Add the bold text
      parts.push({
        type: 'bold',
        content: match[1]
      });
      
      lastIndex = match.index + match[0].length;
    }
    
    // Add remaining text
    if (lastIndex < line.length) {
      parts.push({
        type: 'text',
        content: line.substring(lastIndex)
      });
    }
    
    // If no bold found, return as plain text
    if (parts.length === 0) {
      parts.push({
        type: 'text',
        content: line
      });
    }
    
    return {
      lineIndex,
      parts: parts.length > 0 ? parts : [{ type: 'text', content: line }]
    };
  });
};

// Check if text contains Buy/Sell recommendation
export const getRecommendation = (text) => {
  if (!text) return null;
  
  const buyMatch = text.match(/\*\*RECOMMENDATION:\*\*\s*(BUY|buy|Buy)/i);
  const sellMatch = text.match(/\*\*RECOMMENDATION:\*\*\s*(SELL|sell|Sell)/i);
  
  if (buyMatch) return 'BUY';
  if (sellMatch) return 'SELL';
  
  // Fallback: check for BUY/SELL without the header
  if (text.match(/\bBUY\b/i)) return 'BUY';
  if (text.match(/\bSELL\b/i)) return 'SELL';
  
  return null;
};

