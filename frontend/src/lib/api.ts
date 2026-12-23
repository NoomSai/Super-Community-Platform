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
async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`/api${path}`, { signal });
  if (!response.ok) {
    throw new Error(`GET ${path} returned ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export function getCommunities(signal?: AbortSignal) {
  return get<Community[]>("/communities", signal);
}
