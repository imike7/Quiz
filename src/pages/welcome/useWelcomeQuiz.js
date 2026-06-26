import { useCallback, useState } from 'react';
import { useQuiz } from '@/context';
import { useKeyPress } from '@/hooks';
import { START_QUIZ_DELAY_MS } from '@/constants';

export const useWelcomeQuiz = () => {
  const { handleStartQuiz, isStartDisabled, setIsLoading } = useQuiz();
  const [isStarting, setIsStarting] = useState(false);

  const onStart = useCallback(async () => {
    if (isStarting) return;
    setIsStarting(true);
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, START_QUIZ_DELAY_MS));

    await handleStartQuiz();
    setIsStarting(false);
    setIsLoading(false);
  }, [handleStartQuiz, isStarting, setIsLoading]);

  const handleKeyPress = useCallback(
    (event) => {
      if (event.repeat) return;
      onStart();
    },
    [onStart]
  );

  useKeyPress({
    keys: 'Enter',
    onPress: handleKeyPress,
    enabled: !isStarting && !isStartDisabled,
  });

  return {
    isStarting,
    isStartDisabled,
    onStart,
  };
};
