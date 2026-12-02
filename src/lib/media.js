export function formatDuration(seconds) {
  if (typeof seconds === 'string') return seconds;
  if (!Number.isFinite(seconds)) return '';
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}
