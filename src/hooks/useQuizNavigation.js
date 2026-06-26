import { useCallback, useState } from 'react';
import { PAGES } from '@/constants';

export const useQuizNavigation = () => {
  const [currentPage, setCurrentPage] = useState(PAGES.WELCOME);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const goToWelcome = useCallback(() => {
    setCurrentPage(PAGES.WELCOME);
    setCurrentQuestionIndex(0);
  }, []);

  const goToQuiz = useCallback(() => {
    setCurrentPage(PAGES.QUIZ);
    setCurrentQuestionIndex(0);
  }, []);

  const goToResults = useCallback(() => {
    setCurrentPage(PAGES.RESULTS);
  }, []);

  const nextQuestion = useCallback((totalQuestions) => {
    setCurrentQuestionIndex((prev) => {
      if (prev < totalQuestions - 1) return prev + 1;
      return prev;
    });
  }, []);

  return {
    currentPage,
    currentQuestionIndex,
    goToWelcome,
    goToQuiz,
    goToResults,
    nextQuestion,
  };
};
