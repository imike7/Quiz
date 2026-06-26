import { useEffect } from 'react';
import { useQuiz } from '@/context';

export const useAnswerKeyboard = (
  options,
  selectedValue,
  onOptionClick,
  isAnswered,
  getOptionRef
) => {
  const { isLoading } = useQuiz();

  useEffect(() => {
    if (!options?.length) return;

    const handleKeyDown = (e) => {
      if (isAnswered || isLoading) return;

      const index = options.findIndex((option) => option === selectedValue);
      let nextOption;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIndex = (index + 1) % options.length;
        nextOption = options[nextIndex];
        onOptionClick(nextOption);

        const nextElement = getOptionRef?.(nextOption);
        nextElement?.focus();
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIndex = (index - 1 + options.length) % options.length;
        nextOption = options[prevIndex];
        onOptionClick(nextOption);

        const prevElement = getOptionRef?.(nextOption);
        prevElement?.focus();
      }

      const numericKey = parseInt(e.key);
      if (numericKey >= 1 && numericKey <= 4) {
        const optionIndex = numericKey - 1;
        if (optionIndex < options.length) {
          e.preventDefault();
          nextOption = options[optionIndex];
          onOptionClick(nextOption);

          const optionElement = getOptionRef?.(nextOption);
          optionElement?.focus();
        }
      }

      if (e.key === 'Backspace') {
        e.preventDefault();
        onOptionClick(undefined);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [options, selectedValue, onOptionClick, isAnswered, isLoading, getOptionRef]);
};
