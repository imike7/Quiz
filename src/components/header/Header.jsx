import { useQuiz } from '@/context';
import { Logo, Button } from '@/components';
import { PAGES, VARIANTS } from '@/constants';
import styles from './header.module.css';

export const Header = () => {
  const { currentPage, handleClosePage } = useQuiz();

  return (
    <header className={styles.header}>
      <Logo />
      {currentPage === PAGES.QUIZ && (
        <Button
          variant={VARIANTS.IMAGE}
          iconName="close"
          onClick={handleClosePage}
          className={styles.icon}
          ariaLabel="закрыть"
          title="Закрыть"
          size={40}
        />
      )}
    </header>
  );
};
