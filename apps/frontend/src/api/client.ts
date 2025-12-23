import type { Post, CreatePostInput, UpdatePostInput } from "@hackernews/shared";

/**
 * Type-safe API client
 * Uses shared types from @hackernews/shared to prevent drift
 */
const API_BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: response.statusText }));
    throw new ApiError(response.status, error.error || "Request failed");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const api = {
  health: () => fetchJson<{ status: string; timestamp: string }>(`${API_BASE}/health`),

  getPosts: () => fetchJson<Post[]>(`${API_BASE}/posts`),

  getPost: (id: string) => fetchJson<Post>(`${API_BASE}/posts/${id}`),

  createPost: (input: CreatePostInput) =>
    fetchJson<Post>(`${API_BASE}/posts`, {
      method: "POST",
      body: JSON.stringify(input),
    }),

  updatePost: (id: string, updates: UpdatePostInput) =>
    fetchJson<Post>(`${API_BASE}/posts/${id}`, {
      method: "PATCH",
      body: JSON.stringify(updates),
    }),

  deletePost: (id: string) =>
    fetchJson<void>(`${API_BASE}/posts/${id}`, {
      method: "DELETE",
    }),
};
