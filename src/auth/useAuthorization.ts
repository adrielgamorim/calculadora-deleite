import { useQuery } from "@tanstack/react-query";
import type { User } from "firebase/auth";
import { Endpoints } from "@data/Endpoints";
import { getDocumentById } from "@requests/requests";

/**
 * Whether the signed-in user may use the app: an entry must exist in /allowedUsers/{email}.
 * The Firestore rules enforce the same check, so this only decides what the UI shows.
 */
export function useAuthorization(user: User | null) {
  const email = user?.email?.toLowerCase() ?? null;

  const query = useQuery({
    queryKey: ["allowedUsers", email],
    queryFn: async () => {
      try {
        return (await getDocumentById(Endpoints.allowedUsers, email!)) !== null;
      } catch (err) {
        // The rules deny the read (e.g. unverified e-mail): not authorized
        if ((err as { code?: string }).code === "permission-denied") return false;
        throw err;
      }
    },
    enabled: email !== null,
    staleTime: Infinity,
    retry: false,
  });

  return {
    isAuthorized: query.data === true,
    isChecking: email !== null && query.isPending,
    /** Could not check (e.g. offline on the first visit) */
    error: query.error,
  };
}
