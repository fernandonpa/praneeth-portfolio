import { useEffect, useState } from "react";

/**
 * Becomes true once the browser is idle (or after `timeout` ms), or as soon as
 * the user starts interacting. Used to postpone below-the-fold work so that the
 * navbar, hero text and 3D model get the network and main thread first.
 */
export const useIdleReady = (timeout = 1500) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return undefined;

    const markReady = () => setReady(true);
    const events = ["pointerdown", "keydown", "wheel", "touchstart", "hashchange"];
    events.forEach((name) =>
      window.addEventListener(name, markReady, { once: true, passive: true })
    );

    let idleId;
    let timerId;
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(markReady, { timeout });
    } else {
      timerId = window.setTimeout(markReady, timeout);
    }

    return () => {
      events.forEach((name) => window.removeEventListener(name, markReady));
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [ready, timeout]);

  return ready;
};
