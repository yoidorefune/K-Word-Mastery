import type { KoreanWord, QuizQuestion, QuestionType } from './types';

// Simple CSV parser
function parseCSV(text: string): KoreanWord[] {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  
  return lines.slice(1).map((line, index) => {
    const values = line.split(',');
    const entry: any = {};
    headers.forEach((header, i) => {
      let value = (values[i] || '').trim().replace(/^"|"$/g, '');
      if (header === 'number' || header === 'week') {
        entry[header] = parseInt(value, 10);
      } else {
        entry[header] = value;
      }
    });
    return entry as KoreanWord;
  });
}


export async function fetchWords(): Promise<KoreanWord[]> {
    const response = await fetch('/korean_words.csv');
    const text = await response.text();
    return parseCSV(text);
}

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function generateQuiz(allWords: KoreanWord[], week: string): QuizQuestion[] {
  const weekNumber = parseInt(week.replace('week', ''), 10);

  const filteredWords =
    week === 'all'
      ? allWords
      : allWords.filter((word) => word.week === weekNumber);

  if (filteredWords.length < 40) {
    console.error("Not enough words for a full quiz.");
    // In a real app, you might want to handle this more gracefully
    // For now, we'll proceed, but it might fail if there aren't at least 5 words.
  }
  
  const shuffledQuizWords = shuffleArray(filteredWords).slice(0, 40);

  const questions: QuizQuestion[] = [];

  // 20 Korean to Japanese questions
  const type1Words = shuffledQuizWords.slice(0, 20);
  type1Words.forEach(correctWord => {
    const options = [correctWord];
    while (options.length < 5) {
      const randomWord = filteredWords[Math.floor(Math.random() * filteredWords.length)];
      if (!options.some(opt => opt.number === randomWord.number)) {
        options.push(randomWord);
      }
    }
    questions.push({
      questionWord: correctWord,
      type: 'korean-to-japanese',
      options: shuffleArray(options),
      correctAnswer: correctWord
    });
  });

  // 20 Japanese to Korean questions
  const type2Words = shuffledQuizWords.slice(20, 40);
  type2Words.forEach(correctWord => {
    const options = [correctWord];
     while (options.length < 5) {
      const randomWord = filteredWords[Math.floor(Math.random() * filteredWords.length)];
      if (!options.some(opt => opt.number === randomWord.number)) {
        options.push(randomWord);
      }
    }
    questions.push({
      questionWord: correctWord,
      type: 'japanese-to-korean',
      options: shuffleArray(options),
      correctAnswer: correctWord
    });
  });
  
  return shuffleArray(questions);
}
