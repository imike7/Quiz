import { use } from 'react';
import { QuizContext } from './QuizContext';

export const useQuiz = () => {
  const context = use(QuizContext);
  if (!context) {
    throw new Error('useQuiz должен использоваться внутри QuizProvider');
  }
  return context;
};
