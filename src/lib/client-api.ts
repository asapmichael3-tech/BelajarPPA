export type ApiEnvelope<T> = {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    issues?: unknown;
  };
};

export async function apiRequest<T>(url: string, init?: RequestInit) {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers
    }
  });
  const result = (await response.json()) as ApiEnvelope<T>;

  if (!response.ok || !result.success) {
    throw new Error(result.error?.message || "Request failed");
  }

  return result.data as T;
}
