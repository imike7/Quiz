import { useCallback } from 'react';
import { useWelcomeQuiz } from '@/hooks';
import { Counter, Button } from '@/components';
import { VARIANTS } from '@/constants';
import styles from './welcome.module.css';

export const Welcome = () => {
  const {
    isStarting,
    isMinDisabled,
    isMaxDisabled,
    onStart,
    incrementCounter,
    decrementCounter,
    isStartDisabled,
  } = useWelcomeQuiz();

  const counterInputId = 'questions-counter';

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (isStartDisabled || isStarting) return;
      onStart();
    },
    [isStartDisabled, isStarting, onStart]
  );

  return (
    <section className={styles.wrapper}>
      <div className={styles.title}>
        <h2>Добро пожаловать</h2>
        <p className={styles.description}>на&nbsp;викторину по&nbsp;странам и&nbsp;столицам!</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className={styles.main}>
          <label htmlFor={counterInputId}>Выбери количество вопросов:</label>
          <Counter
            inputId={counterInputId}
            disabled={isStarting}
            isMinDisabled={isMinDisabled}
            isMaxDisabled={isMaxDisabled}
            onDecrement={decrementCounter}
            onIncrement={incrementCounter}
            isStarting={isStarting}
            isStartDisabled={isStartDisabled}
          />
        </div>
        <Button type="submit" variant={VARIANTS.TEXT} text="Начать" isDisabled={isStartDisabled}>
          Начать
        </Button>
      </form>
      <div className={styles.absoluteImageContainer}>
        <img src="/assets/question.png" className={styles.image} width={135} height={146} alt="" />
      </div>
    </section>
  );
};
