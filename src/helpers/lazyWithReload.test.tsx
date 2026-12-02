// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Suspense, type ReactElement } from "react";
import { lazyWithReload } from "@helpers/lazyWithReload";
import { ErrorBoundary } from "@components/ErrorBoundary";
import { ThemeProvider } from "@contexts/ThemeContext";

const reload = vi.fn();

beforeEach(() => {
  sessionStorage.clear();
  reload.mockReset();
  Object.defineProperty(window, "location", { value: { ...window.location, reload }, writable: true });
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function renderLazy(load: () => Promise<() => ReactElement>) {
  const Page = lazyWithReload(load);
  return render(
    <ThemeProvider>
      <ErrorBoundary>
        <Suspense fallback={<p>carregando</p>}>
          <Page />
        </Suspense>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

describe("lazyWithReload", () => {
  it("renders the page when the chunk loads", async () => {
    renderLazy(() => Promise.resolve(() => <p>Página</p>));
    expect(await screen.findByText("Página")).toBeTruthy();
    expect(reload).not.toHaveBeenCalled();
  });

  it("reloads once when a chunk is missing after a deploy", async () => {
    renderLazy(() => Promise.reject(new Error("Failed to fetch dynamically imported module")));
    await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1));
    expect(sessionStorage.getItem("calculadora-deleite:chunk-reload")).toBe("1");
  });

  it("shows a recoverable message instead of reloading again", async () => {
    sessionStorage.setItem("calculadora-deleite:chunk-reload", "1");
    renderLazy(() => Promise.reject(new Error("Failed to fetch dynamically imported module")));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Recarregar" })).toBeTruthy();
    expect(reload).not.toHaveBeenCalled();
  });
});
