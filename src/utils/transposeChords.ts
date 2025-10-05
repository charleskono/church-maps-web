const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export function transposeChord(chord: string, semitones: number): string {
  if (!chord || semitones === 0) return chord;

  const chordRegex = /^([A-G][#b]?)(.*)/;
  const match = chord.match(chordRegex);
  
  if (!match) return chord;

  const [, root, suffix] = match;
  
  let noteIndex = NOTES.indexOf(root);
  if (noteIndex === -1) {
    noteIndex = NOTES_FLAT.indexOf(root);
    if (noteIndex === -1) return chord;
  }

  const newIndex = (noteIndex + semitones + 12) % 12;
  const newRoot = NOTES[newIndex];
  
  return newRoot + suffix;
}

export function transposeLyrics(lyrics: string, fromKey: string, toKey: string): string {
  const fromIndex = NOTES.indexOf(fromKey) !== -1 ? NOTES.indexOf(fromKey) : NOTES_FLAT.indexOf(fromKey);
  const toIndex = NOTES.indexOf(toKey) !== -1 ? NOTES.indexOf(toKey) : NOTES_FLAT.indexOf(toKey);
  
  if (fromIndex === -1 || toIndex === -1) return lyrics;
  
  const semitones = toIndex - fromIndex;
  
  const chordPattern = /\b([A-G][#b]?(?:m|maj|dim|aug|sus|add)?[0-9]*(?:\/[A-G][#b]?)?)(?=\s|$)/g;
  
  return lyrics.replace(chordPattern, (match) => {
    return transposeChord(match, semitones);
  });
}
