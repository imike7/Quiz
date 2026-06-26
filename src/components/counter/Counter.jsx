import { useCallback, useEffect, useState } from 'react';
import { useQuiz } from '@/context';
import { useKeyPress } from '@/hooks';
import { Button, Input } from '@/components';
import { VARIANTS } from '@/constants';
import styles from './counter.module.css';

export const Counter = ({ disabled = false, isStarting, isStartDisabled, inputId }) => {
  const { amountOfQuestions, setAmountOfQuestions, questions, setIsStartDisabled } = useQuiz();
  const [lastValidValue, setLastValidValue] = useState(1);
  const [isFocused, setIsFocused] = useState(false);

  const effectiveValue = amountOfQuestions === '' ? lastValidValue : amountOfQuestions;

  const isMinLimit = effectiveValue <= 1;
  const isMaxLimit = effectiveValue >= questions.length;
  const isEmpty = amountOfQuestions === '';

  const isMinDisabled = isStarting || (isEmpty && !isFocused) || isMinLimit;
  const isMaxDisabled = isStarting || (isEmpty && !isFocused) || isMaxLimit;

  const incrementCounter = useCallback(() => {
    if (isMaxDisabled) return;
    const baseValue = amountOfQuestions === '' ? lastValidValue : amountOfQuestions;
    const newValue = Math.min(baseValue + 1, questions.length);
    setAmountOfQuestions(newValue);
    setLastValidValue(newValue);
  }, [isMaxDisabled, amountOfQuestions, lastValidValue, setAmountOfQuestions, questions.length]);

  const decrementCounter = useCallback(() => {
    if (isMinDisabled) return;
    const baseValue = amountOfQuestions === '' ? lastValidValue : amountOfQuestions;
    const newValue = Math.max(baseValue - 1, 1);
    setAmountOfQuestions(newValue);
    setLastValidValue(newValue);
  }, [isMinDisabled, amountOfQuestions, lastValidValue, setAmountOfQuestions]);

  useKeyPress({
    keys: '-',
    onPress: decrementCounter,
    enabled: !isStarting && !isStartDisabled,
  });

  useKeyPress({
    keys: ['+', '='],
    onPress: incrementCounter,
    enabled: !isStarting && !isStartDisabled,
  });

  const handleInputChange = (event) => {
    if (disabled) return;

    const rawValue = event.target.value.replace(/\D/g, '');

    if (rawValue === '') {
      setAmountOfQuestions('');
      return;
    }

    const numberValue = parseInt(rawValue, 10);
    let validatedValue = Math.max(1, Math.min(numberValue, questions.length));
    setAmountOfQuestions(validatedValue);
    setLastValidValue(validatedValue);
  };

  const handleFocus = () => {
    if (disabled) return;
    setIsFocused(true);
    const currentValid = amountOfQuestions || 1;
    setLastValidValue(currentValid);
    setAmountOfQuestions('');
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!amountOfQuestions || amountOfQuestions === '') {
      setAmountOfQuestions(lastValidValue);
    }
  };

  const displayValue = isFocused && !disabled && amountOfQuestions === '' ? '' : amountOfQuestions;

  const maxValue = questions.length;

  useEffect(() => {
    setIsStartDisabled(isEmpty);
  }, [isEmpty, setIsStartDisabled]);

  return (
    <div
      className={styles.counter}
      aria-valuemin="1"
      aria-valuemax={maxValue}
      aria-label="Количество вопросов"
    >
      <Button
        className={styles.button}
        variant={VARIANTS.IMAGE}
        iconName="minus"
        text="Убавить"
        isLabelHidden
        ariaLabel="Уменьшить количество вопросов"
        onClick={decrementCounter}
        isDisabled={isMinDisabled}
        size={60}
      />
      <Input
        id={inputId}
        disabled={disabled}
        onChange={handleInputChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        value={displayValue}
        min={1}
        max={maxValue}
      />
      <Button
        className={styles.button}
        variant={VARIANTS.IMAGE}
        iconName="plus"
        text="Прибавить"
        isLabelHidden
        ariaLabel="Увеличить количество вопросов"
        onClick={incrementCounter}
        isDisabled={isMaxDisabled}
        size={60}
      />
    </div>
  );
};
