import { useState, useEffect, useRef, useCallback } from 'react';

export function useDeferredState<T>(
  initialValue: T,
  delay: number = 300
): [T, T, (value: T, immediate?: boolean) => void, boolean] {
  const [immediateValue, setImmediateValue] = useState<T>(initialValue);
  const [deferredValue, setDeferredValue] = useState<T>(initialValue);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isDeferredRef = useRef(false);

  const updateValue = useCallback(
    (value: T, immediate: boolean = false) => {
      setImmediateValue(value);
      isDeferredRef.current = !immediate;

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      if (immediate) {
        setDeferredValue(value);
        isDeferredRef.current = false;
      } else {
        timeoutRef.current = setTimeout(() => {
          setDeferredValue(value);
          isDeferredRef.current = false;
        }, delay);
      }
    },
    [delay]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const isDeferred = isDeferredRef.current;

  return [immediateValue, deferredValue, updateValue, isDeferred];
}
