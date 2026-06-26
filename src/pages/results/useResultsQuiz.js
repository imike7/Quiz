import { useQuiz } from '@/context';
import { useKeyPress } from '@/hooks';
import { formatPlural } from '@/utils';
import { useCallback } from 'react';

export const useResultsQuiz = () => {
  const { correctCount, wrongCount, handleClosePage, filteredQuestions } = useQuiz();

  const totalQuestions = filteredQuestions?.length ?? 0;

  const isAllCorrect = correctCount === totalQuestions;
  const isAllWrong = wrongCount === totalQuestions;

  const correctWordForm = formatPlural(`${correctCount} вопрос`);
  const wrongWordForm = formatPlural(`${wrongCount} ошибка`);

  const handleKeyPress = useCallback(
    (event) => {
      if (event.repeat) return;
      handleClosePage();
    },
    [handleClosePage]
  );

  useKeyPress({
    keys: ['Enter', 'enter'],
    onPress: handleKeyPress,
  });

  return {
    isAllCorrect,
    isAllWrong,
    correctWordForm,
    wrongWordForm,
    handleClosePage,
  };
};
