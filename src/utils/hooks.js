import { useEffect } from "react";

/**
 *
 * @param effect  {function}
 * @param timeout {int}
 * @param deps    {array}
 */
export const useEffectSetTimeout = (effect, timeout, deps = []) => {
    useEffect(() => {
        const timeoutId = setTimeout(effect, timeout);
        return () => clearTimeout(timeoutId);
    }, deps);
};

