import type { KoreanWord, QuizQuestion } from './types';

// Simple CSV parser
function parseCSV(text: string): KoreanWord[] {
  const lines = text.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  
  return lines.slice(1).map((line) => {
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

  if (filteredWords.length < 5) {
    console.error("Not enough words for a full quiz.");
    return [];
  }
  
  const shuffledQuizWords = shuffleArray(filteredWords).slice(0, 40);
  const wordPoolForOptions = week === 'all' ? allWords : allWords.filter(w => w.week === weekNumber);


  const questions: QuizQuestion[] = [];

  const createQuestion = (word: KoreanWord, type: 'korean-to-japanese' | 'japanese-to-korean') => {
    const options = [word];
    const tempPool = shuffleArray(wordPoolForOptions);
    for(const randomWord of tempPool) {
      if (options.length >= 5) break;
      if (!options.some(opt => opt.number === randomWord.number)) {
        options.push(randomWord);
      }
    }
    // Fallback if not enough options are found (e.g. very small word list)
    while (options.length < 5) {
        const randomWord = wordPoolForOptions[Math.floor(Math.random() * wordPoolForOptions.length)];
        if (!options.some(opt => opt.number === randomWord.number)) {
            options.push(randomWord);
        } else {
            // If we are really unlucky and keep picking same words, just push any word to avoid infinite loop
            options.push({...randomWord, number: randomWord.number - Math.random() });
        }
    }

    return {
      questionWord: word,
      type,
      options: shuffleArray(options),
      correctAnswer: word
    };
  }

  // 20 Korean to Japanese questions
  shuffledQuizWords.slice(0, 20).forEach(word => {
    questions.push(createQuestion(word, 'korean-to-japanese'));
  });

  // 20 Japanese to Korean questions
  shuffledQuizWords.slice(20, 40).forEach(word => {
    questions.push(createQuestion(word, 'japanese-to-korean'));
  });
  
  return shuffleArray(questions);
}
