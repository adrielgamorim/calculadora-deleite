// @vitest-environment jsdom
import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import type { User } from "firebase/auth";

vi.mock("@requests/requests", () => ({ getDocumentById: vi.fn() }));

import { getDocumentById } from "@requests/requests";
import { useAuthorization } from "@auth/useAuthorization";

let client: QueryClient;
function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

const user = (email: string | null) => ({ email }) as User;

beforeEach(() => {
  vi.mocked(getDocumentById).mockReset();
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
});

describe("useAuthorization", () => {
  it("authorizes when allowedUsers/{lowercase email} exists", async () => {
    vi.mocked(getDocumentById).mockResolvedValue({ id: "dona@example.com" });
    const { result } = renderHook(() => useAuthorization(user("Dona@Example.com")), { wrapper });
    await waitFor(() => expect(result.current.isChecking).toBe(false));
    expect(result.current.isAuthorized).toBe(true);
    expect(getDocumentById).toHaveBeenCalledWith("/allowedUsers/", "dona@example.com");
  });

  it("denies when the entry does not exist", async () => {
    vi.mocked(getDocumentById).mockResolvedValue(null);
    const { result } = renderHook(() => useAuthorization(user("x@example.com")), { wrapper });
    await waitFor(() => expect(result.current.isChecking).toBe(false));
    expect(result.current.isAuthorized).toBe(false);
  });

  it("denies when the rules reject the read", async () => {
    vi.mocked(getDocumentById).mockImplementation(() => Promise.reject(Object.assign(new Error("denied"), { code: "permission-denied" })));
    const { result } = renderHook(() => useAuthorization(user("x@example.com")), { wrapper });
    await waitFor(() => expect(result.current.isChecking).toBe(false));
    expect(result.current.error).toBeNull();
    expect(result.current.isAuthorized).toBe(false);
  });

  it("does not query without a signed-in user", () => {
    const { result } = renderHook(() => useAuthorization(null), { wrapper });
    expect(result.current).toMatchObject({ isAuthorized: false, isChecking: false });
    expect(getDocumentById).not.toHaveBeenCalled();
  });
});
