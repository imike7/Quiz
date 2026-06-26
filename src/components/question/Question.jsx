import styles from './question.module.css';

export const Question = ({ question }) => {
  return (
    <figure className={styles.header}>
      <img className={styles.img} src={question.flag} alt="flag" />
      <figcaption className={styles.text}>{question.question}</figcaption>
    </figure>
  );
};
