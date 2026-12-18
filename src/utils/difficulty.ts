const DIFFICULTY_LABELS: Record<string, string> = {
  beginner: 'Iniciante',
  intermediate: 'Intermediário',
  advanced: 'Avançado',
};

export function formatDifficulty(value?: string): string {
  if (!value) return '';
  return DIFFICULTY_LABELS[value.toLowerCase()] ?? value;
}
