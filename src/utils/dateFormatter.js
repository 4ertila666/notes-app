export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const formatRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
  
  if (diffInHours < 1) {
    return 'только что';
  } else if (diffInHours < 24) {
    return `${diffInHours} ч назад`;
  } else if (diffInHours < 168) {
    return `${Math.floor(diffInHours / 24)} д назад`;
  } else {
    return formatDate(dateString);
  }
};