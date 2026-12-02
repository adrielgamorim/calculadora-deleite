import { lazy, type ComponentType } from "react";

const RELOAD_FLAG = "calculadora-deleite:chunk-reload";

/**
 * React.lazy that survives deploys: when a page chunk no longer exists (old hashed file
 * removed by a new release), reload the page once to fetch the new version. If it still
 * fails, the error reaches the ErrorBoundary.
 */
export function lazyWithReload<P extends object>(load: () => Promise<ComponentType<P>>) {
  return lazy(async () => {
    try {
      const component = await load();
      try { sessionStorage.removeItem(RELOAD_FLAG); } catch { /* storage unavailable */ }
      return { default: component };
    } catch (err) {
      let alreadyReloaded = true;
      try {
        alreadyReloaded = sessionStorage.getItem(RELOAD_FLAG) === "1";
        if (!alreadyReloaded) sessionStorage.setItem(RELOAD_FLAG, "1");
      } catch { /* storage unavailable: don't risk a reload loop */ }
      if (!alreadyReloaded) {
        window.location.reload();
        return new Promise<never>(() => {}); // wait for the reload
      }
      throw err;
    }
  });
}
