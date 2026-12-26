export type Community = {
  id: string;
  slug: string;
  name: string;
  description: string;
  district: string;
  knownFor: string;
  theme: string;
  coverUrl: string | null;
  createdAt: string;
};

/** Always call the API with a path that starts with /api. Never write http://localhost here. */
async function get<T>(path: string): Promise<T> {
  const response = await fetch(`/api${path}`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`GET ${path} returned ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export function getCommunities() {
  return get<Community[]>("/communities");
}

export type ServiceStatus = "checking" | "up" | "down" | "unknown";

export type Health = { backend: ServiceStatus; database: ServiceStatus };

/**
 * Asks the backend how it is. The backend answers 503 when it runs but its database does not.
 * With no answer from the backend, nobody can tell how the database is.
 */
export async function getHealth(): Promise<Health> {
  try {
    const response = await fetch("/api/health", { signal: AbortSignal.timeout(5000) });
    const { status } = (await response.json()) as { status: string };
    if (status === "ok") return { backend: "up", database: "up" };
    if (status === "database unavailable") return { backend: "up", database: "down" };
  } catch (error) {
    console.error(error);
  }
  return { backend: "down", database: "unknown" };
}
