import { useResultsQuiz } from '@/hooks';
import { Button } from '@/components';
import { VARIANTS } from '@/constants';
import styles from './results.module.css';

export const Results = () => {
  const { isAllCorrect, isAllWrong, correctWordForm, wrongWordForm, handleClosePage } =
    useResultsQuiz();

  const [correctNumber, correctWord] = correctWordForm.split(' ');
  const [wrongNumber, wrongWord] = wrongWordForm.split(' ');

  return (
    <section className={styles.results}>
      <div className={styles.absoluteImageContainer}>
        <img src="/assets/result.png" className={styles.image} width={196} height={196} alt="" />
      </div>
      <div className={styles.main}>
        <h2>Результат</h2>
        <div>
          {isAllCorrect && (
            <p>Ты&nbsp;ответил правильно на&nbsp;все&nbsp;вопросы. Так&nbsp;держать!</p>
          )}

          {isAllWrong && <p>Ты не ответил ни на один вопрос. Попробуй еще!</p>}

          {!isAllWrong && !isAllCorrect && (
            <>
              <p>
                Ты&nbsp;ответил правильно на&nbsp;
                <span className={styles.correct}>{correctNumber}</span>
                &nbsp;{correctWord} и&nbsp;сделал{' '}
                <span className={styles.wrong}>{wrongNumber}</span>
                &nbsp;{wrongWord}.
              </p>
            </>
          )}
        </div>
      </div>
      <Button variant={VARIANTS.TEXT} onClick={handleClosePage}>
        Попробовать еще
      </Button>
    </section>
  );
};
