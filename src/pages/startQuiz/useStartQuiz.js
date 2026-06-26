import { useCallback, useState } from 'react';
import { useQuiz } from '@/context';
import { useKeyPress } from '@/hooks';

export const useStartQuiz = () => {
  const {
    filteredQuestions,
    options,
    currentQuestionIndex,
    answers,
    isLoading,
    setIsLoading,
    handleAnswer,
    handleNextQuestion,
    handleClosePage,
  } = useQuiz();

  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = filteredQuestions[currentQuestionIndex];
  const currentQuestionNumber = currentQuestionIndex + 1;
  const selectedAnswer = answers[currentQuestionIndex];
  const result = `${currentQuestionNumber} / ${filteredQuestions.length}`;
  const isAnswerSelected = selectedAnswer !== undefined;
  const isLastQuestion = currentQuestionNumber === filteredQuestions.length;

  const handleSubmit = useCallback(() => {
    if (isAnswerSelected && !isAnswered && !isLoading) {
      setIsLoading(true);

      setTimeout(() => {
        setIsAnswered(true);
        setIsLoading(false);
      }, 2000);
    }
  }, [isAnswerSelected, isAnswered, setIsLoading, isLoading]);

  const handleNext = useCallback(() => {
    setIsAnswered(false);
    handleNextQuestion();
  }, [handleNextQuestion]);

  const handleKeyPress = useCallback(
    (event) => {
      if (event.repeat) return;
      if (!isAnswerSelected) return;
      if (isAnswered) {
        handleNext();
      } else {
        handleSubmit();
      }
    },
    [isAnswerSelected, isAnswered, handleNext, handleSubmit]
  );

  useKeyPress({
    keys: ['Escape', 'escape'],
    onPress: handleClosePage,
  });

  useKeyPress({
    keys: ['Enter', 'enter'],
    onPress: handleKeyPress,
    enabled: isAnswerSelected && !isLoading,
    stopPropagation: false,
  });

  const handleOptionClick = (selectedValue) => {
    if (!isAnswered && !isLoading) {
      handleAnswer(currentQuestionIndex, selectedValue);
    }
  };

  const buttonText = !isAnswered ? 'Ответить' : isLastQuestion ? 'Результат' : 'Дальше';

  return {
    options,
    currentQuestion,
    selectedAnswer,
    handleOptionClick,
    handleNext,
    handleSubmit,
    isAnswerSelected,
    buttonText,
    result,
    isAnswered,
  };
};
