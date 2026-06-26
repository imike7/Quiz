import { useStartQuiz } from '@/hooks';
import { Answer, Button, Question } from '@/components';
import { VARIANTS } from '@/constants';
import styles from './startQuiz.module.css';

export const StartQuiz = () => {
  const {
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
  } = useStartQuiz();

  return (
    <section>
      <h2 className="visuallyHidden">Вопросы</h2>
      <Question question={currentQuestion} />
      <Answer
        options={options}
        name={`question-${currentQuestion.id}`}
        selectedValue={selectedAnswer}
        correctAnswer={currentQuestion.correctAnswer}
        isAnswered={isAnswered}
        onOptionClick={handleOptionClick}
      />
      <div className={styles.footer}>
        <Button
          variant={VARIANTS.TEXT}
          onClick={isAnswered ? handleNext : handleSubmit}
          isDisabled={!isAnswerSelected}
        >
          {buttonText}
        </Button>
        <div className={styles.position}>{result}</div>
      </div>
    </section>
  );
};
