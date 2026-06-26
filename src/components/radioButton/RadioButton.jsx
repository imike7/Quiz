import { useQuiz } from '@/context';
import { Icon } from '@/components';
import { classNames } from '@/utils';
import styles from './radioButton.module.css';

export const RadioButton = ({
  option,
  selectedValue,
  correctAnswer,
  onOptionClick,
  isAnswered,
  name,
  id,
  ref,
}) => {
  const { isLoading } = useQuiz();

  const isSelected = selectedValue === option;
  const isCorrectAnswer = option === correctAnswer;
  const isDisabled = isAnswered || isLoading;

  let statusClass;

  if (isAnswered) {
    if (isCorrectAnswer) {
      statusClass = styles.correct;
    } else if (isSelected && !isCorrectAnswer) {
      statusClass = styles.wrong;
    }
  }

  const handleClick = () => {
    if (!isAnswered && !isLoading) {
      onOptionClick(option);
    }
  };

  return (
    <label
      ref={ref}
      className={classNames(styles.button, statusClass, isSelected && styles.selected)}
      htmlFor={id}
      tabIndex={isDisabled ? -1 : 0}
      onFocus={handleClick}
    >
      <input
        className="visuallyHidden"
        type="radio"
        id={id}
        name={name}
        checked={isSelected}
        disabled={isDisabled}
        onChange={handleClick}
        tabIndex={-1}
        onFocus={(e) => e.target.blur()}
      />
      <span className={styles.container}>
        {option}
        {isAnswered && isCorrectAnswer && <Icon name="access" className={styles.icon} />}
        {isAnswered && isSelected && !isCorrectAnswer && (
          <Icon name="close" className={styles.icon} />
        )}
      </span>
    </label>
  );
};
