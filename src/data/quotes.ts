export interface DailyQuote {
  text: string;
  author: string;
}

export const DAILY_QUOTES: DailyQuote[] = [
  {
    text: 'Small daily improvements add up to remarkable results by exam day.',
    author: 'StudyHub Daily Reminder',
  },
  {
    text: 'Education is the most powerful weapon which you can use to change the world.',
    author: 'Nelson Mandela',
  },
  {
    text: 'Do not watch the clock; do what it does. Keep going.',
    author: 'Sam Levenson',
  },
  {
    text: 'The secret of getting ahead is getting started.',
    author: 'Mark Twain',
  },
  {
    text: 'Curiosity is the spark behind every great discovery in science and maths.',
    author: 'StudyHub Daily Reminder',
  },
  {
    text: 'Success is the sum of small efforts, repeated day in and day out.',
    author: 'Robert Collier',
  },
  {
    text: 'Understand the concept once and you can solve ten different questions.',
    author: 'StudyHub Daily Reminder',
  },
];

export function getQuoteOfTheDay(): DailyQuote {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return DAILY_QUOTES[Math.abs(dayOfYear) % DAILY_QUOTES.length];
}
