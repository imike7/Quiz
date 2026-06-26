import { useCallback, useRef } from 'react';
import { RadioButton } from '@/components';
import { useAnswerKeyboard } from '@/hooks';
import styles from './answer.module.css';

export const Answer = ({ options, selectedValue, isAnswered, onOptionClick, correctAnswer }) => {
  const optionRefs = useRef(new Map());

  const setOptionRef = useCallback((option, element) => {
    if (element) {
      optionRefs.current.set(option, element);
    }
  }, []);

  const getOptionRef = useCallback((option) => {
    return optionRefs.current.get(option);
  }, []);

  useAnswerKeyboard(options, selectedValue, onOptionClick, isAnswered, getOptionRef);

  return (
    <ol className={styles.list} role="radiogroup">
      {options.map((option, index) => (
        <li key={`${index}-${option}`} className={styles.item}>
          <RadioButton
            key={`${index}-${option}`}
            ref={(el) => setOptionRef(option, el)}
            id={`${index}-${option}`}
            name="answer"
            option={option}
            options={options}
            index={index}
            selectedValue={selectedValue}
            correctAnswer={correctAnswer}
            onOptionClick={onOptionClick}
            isAnswered={isAnswered}
          />
        </li>
      ))}
    </ol>
  );
};
