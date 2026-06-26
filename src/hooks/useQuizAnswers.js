import { useCallback, useMemo, useState } from 'react';

export const useQuizAnswers = (questions) => {
  const [answers, setAnswers] = useState({});

  const handleAnswer = useCallback((questionIndex, selectedAnswer) => {
    setAnswers((prev) => {
      if (selectedAnswer === undefined || selectedAnswer === null) {
        const newAnswers = { ...prev };
        delete newAnswers[questionIndex];
        return newAnswers;
      }

      return {
        ...prev,
        [questionIndex]: selectedAnswer,
      };
    });
  }, []);

  const resetAnswers = useCallback(() => {
    setAnswers({});
  }, []);

  const stats = useMemo(() => {
    const answeredCount = Object.keys(answers).length;

    let correctCount = 0;
    questions.forEach((question, index) => {
      if (answers[index] && answers[index] === question.correctAnswer) {
        correctCount++;
      }
    });

    const wrongCount = answeredCount - correctCount;

    return { answeredCount, correctCount, wrongCount };
  }, [answers, questions]);

  return {
    answers,
    stats,
    handleAnswer,
    resetAnswers,
  };
};
