import { useEffect, useState } from 'react';

export const useQuizData = () => {
  const [questions, setQuestions] = useState([]);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch('/data/quiz_questions.json');
        if (!response.ok) {
          console.error('Ошибка загрузки вопросов');
        }
        const data = await response.json();

        setQuestions(data.questions);
        setCountries(data.countries);
      } catch (err) {
        console.error(err.message);
      }
    };

    loadQuestions();
  }, []);

  return { questions, countries };
};
