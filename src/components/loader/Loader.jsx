import { classNames } from '@/utils';
import styles from './loader.module.css';

export const Loader = () => {
  return (
    <div className={styles.container}>
      <div className={styles.loader}>
        <div className={classNames(styles.dot, styles.dot1)}></div>
        <div className={classNames(styles.dot, styles.dot2)}></div>
        <div className={classNames(styles.dot, styles.dot3)}></div>
      </div>
    </div>
  );
};
