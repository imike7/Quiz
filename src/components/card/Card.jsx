import { useQuiz } from '@/context';
import { Welcome, StartQuiz, Results } from '@/pages';
import { PAGES } from '@/constants';
import styles from './card.module.css';

const PAGES_COMPONENTS = {
  [PAGES.WELCOME]: Welcome,
  [PAGES.QUIZ]: StartQuiz,
  [PAGES.RESULTS]: Results,
};

export const Card = () => {
  const { currentPage } = useQuiz();
  const Component = PAGES_COMPONENTS[currentPage];

  return (
    <main className={styles.container}>
      <Component />
    </main>
  );
};
