import { Card, Footer, Header } from '@/components';
import styles from './appLayout.module.css';

export const AppLayout = () => {
  return (
    <div className={styles.appLayout}>
      <h1 className="visuallyHidden">Quiz по странам и столицам</h1>
      <Header />
      <Card />
      <Footer />
    </div>
  );
};
