import { useEffect, useCallback } from 'react';

export const useKeyPress = ({
  keys,
  onPress,
  enabled = true,
  preventDefault = true,
  stopPropagation = false,
}) => {
  const handleKeyDown = useCallback(
    (event) => {
      if (!enabled) return;

      const pressedKey = event.key;
      const keysArray = Array.isArray(keys) ? keys : [keys];

      if (keysArray.includes(pressedKey)) {
        if (preventDefault) {
          event.preventDefault();
        }
        if (stopPropagation) {
          event.stopPropagation();
        }
        onPress(event);
      }
    },
    [keys, onPress, enabled, preventDefault, stopPropagation]
  );

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown, enabled]);
};
