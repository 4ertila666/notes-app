export const stripHtml = (html) => {
  if (!html) return '';
  
  let text = html.replace(/<[^>]+>/g, ' ');
  
  text = text
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
  
  text = text.replace(/\s+/g, ' ').trim();
  
  return text;
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  
  const cleanText = stripHtml(text);
  
  if (cleanText.length <= maxLength) return cleanText;
  
  return cleanText.substring(0, maxLength) + '...';
};