import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element is within the viewport (plus an optional margin).
 * Returns the ref to attach, the live visibility flag and a sticky flag that
 * stays true once the element has been visible at least once. The sticky flag
 * is used to mount heavy content (WebGL canvases) lazily; the live flag is used
 * to pause rendering while the content is off screen.
 */
export const useInViewport = (rootMargin = "200px") => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setHasBeenVisible(true);
      },
      { rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, isVisible, hasBeenVisible };
};
