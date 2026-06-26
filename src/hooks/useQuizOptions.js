import { useMemo } from 'react';
import { shuffleArray } from '@/utils';

export const useQuizOptions = (
  currentQuestion,
  allCountries,
  sessionId,
  currentQuestionIndex,
  filteredQuestions,
  answers
) => {
  const previousCorrectAnswers = useMemo(() => {
    if (!filteredQuestions.length || currentQuestionIndex === 0) {
      return [];
    }

    const previous = [];
    for (let i = 0; i < currentQuestionIndex; i++) {
      const question = filteredQuestions[i];
      if (answers[i] && answers[i] === question.correctAnswer) {
        previous.push(question.correctAnswer);
      }
    }
    return previous;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredQuestions, currentQuestionIndex]);

  const options = useMemo(() => {
    if (!currentQuestion || !allCountries.length) {
      return [];
    }

    const correctAnswer = currentQuestion.correctAnswer;
    const availableCountries = allCountries.filter(
      (country) => country !== correctAnswer && !previousCorrectAnswers.includes(country)
    );

    const shuffledWrong = shuffleArray(availableCountries);
    const randomWrong = shuffledWrong.slice(0, 3);

    const allOptions = [correctAnswer, ...randomWrong];

    // Оставил это специально для удобства проверки
    /*
    console.log(correctAnswer);
    console.log(previousCorrectAnswers);
    console.log(availableCountries);
*/

    return shuffleArray(allOptions);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- sessionId нужен для инвалидации кэша при старте новой сессии
  }, [currentQuestion, allCountries, previousCorrectAnswers, sessionId]);

  return { options };
};
