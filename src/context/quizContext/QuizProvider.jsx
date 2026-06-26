import { useCallback, useMemo, useState } from 'react';
import { QuizContext } from '@/context';
import {
  useQuizAnswers,
  useQuizData,
  useQuizFilter,
  useQuizNavigation,
  useQuizOptions,
} from '@/hooks';

export const QuizProvider = ({ children }) => {
  const [quizSessionId, setQuizSessionId] = useState(0);
  const [isStartDisabled, setIsStartDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const { questions, countries } = useQuizData();

  const { currentPage, currentQuestionIndex, goToWelcome, goToQuiz, goToResults, nextQuestion } =
    useQuizNavigation();

  const { amountOfQuestions, setAmountOfQuestions, applyFilter, resetFilter, filteredQuestions } =
    useQuizFilter(questions);

  const { answers, stats, handleAnswer, resetAnswers } = useQuizAnswers(filteredQuestions);

  const currentQuestion = filteredQuestions[currentQuestionIndex];

  const { options } = useQuizOptions(
    currentQuestion,
    countries,
    quizSessionId,
    currentQuestionIndex,
    filteredQuestions,
    answers
  );

  const handleStartQuiz = useCallback(() => {
    if (filteredQuestions.length <= questions.length) {
      applyFilter();
      goToQuiz();
      resetAnswers();
      setQuizSessionId((prev) => prev + 1);
    }
  }, [filteredQuestions.length, questions.length, applyFilter, goToQuiz, resetAnswers]);

  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      nextQuestion(filteredQuestions.length);
    } else {
      goToResults();
    }
  }, [currentQuestionIndex, nextQuestion, filteredQuestions.length, goToResults]);

  const handleClosePage = useCallback(() => {
    setIsLoading(false);
    resetAnswers();
    resetFilter();
    goToWelcome();
    setQuizSessionId((prev) => prev + 1);
  }, [goToWelcome, resetFilter, resetAnswers]);

  const value = useMemo(
    () => ({
      currentPage,
      currentQuestion,
      currentQuestionIndex,
      questions,
      filteredQuestions,
      answers,
      amountOfQuestions,
      options,
      setAmountOfQuestions,
      ...stats,
      isStartDisabled,
      setIsStartDisabled,
      isLoading,
      setIsLoading,
      handleStartQuiz,
      handleClosePage,
      handleAnswer,
      handleNextQuestion,
    }),
    [
      currentPage,
      currentQuestion,
      currentQuestionIndex,
      questions,
      filteredQuestions,
      answers,
      options,
      setAmountOfQuestions,
      amountOfQuestions,
      isStartDisabled,
      isLoading,
      stats,
      handleStartQuiz,
      handleClosePage,
      handleAnswer,
      handleNextQuestion,
    ]
  );

  return <QuizContext value={value}>{children}</QuizContext>;
};
