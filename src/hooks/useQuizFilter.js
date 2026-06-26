import { useCallback, useState } from 'react';
import { shuffleArray } from '@/utils';

export const useQuizFilter = (allQuestions) => {
  const [amountOfQuestions, setAmountOfQuestions] = useState(18);
  const [filteredQuestions, setFilteredQuestions] = useState([]);

  const applyFilter = useCallback(() => {
    const shuffled = shuffleArray([...allQuestions]);
    const limited = shuffled.slice(0, amountOfQuestions);
    setFilteredQuestions(limited);
  }, [allQuestions, amountOfQuestions]);

  const resetFilter = useCallback(() => {
    setFilteredQuestions([]);
    setAmountOfQuestions(18);
  }, []);

  return {
    filteredQuestions,
    amountOfQuestions,
    setAmountOfQuestions,
    applyFilter,
    resetFilter,
  };
};
