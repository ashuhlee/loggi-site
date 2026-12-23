type SpokenWord = {
  word: string;
  syllables: [emphasis: number, seconds: number][];
};

// The transcript and meter follow the same beats, including both syllables of latte.
export const speech: SpokenWord[] = [
  { word: 'Two', syllables: [[0.75, 0.24]] },
  { word: 'eggs', syllables: [[1, 0.30]] },
  { word: 'on', syllables: [[0.42, 0.16]] },
  { word: 'toast', syllables: [[0.92, 0.48]] },
  { word: 'and', syllables: [[0.45, 0.15]] },
  { word: 'an', syllables: [[0.38, 0.17]] },
  { word: 'oat', syllables: [[0.95, 0.29]] },
  { word: 'latte', syllables: [[0.85, 0.23], [0.58, 0.40]] },
  { word: 'with', syllables: [[0.50, 0.18]] },
  { word: 'whipped', syllables: [[0.90, 0.24]] },
  { word: 'cream', syllables: [[0.78, 0.35]] },
];
