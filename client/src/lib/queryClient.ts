import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

// Attach the Clerk session token so the backend can authenticate the request.
async function getAuthHeaders(): Promise<Record<string, string>> {
  try {
    const token = await (window as any).Clerk?.session?.getToken();
    if (token) {
      return { Authorization: `Bearer ${token}` };
    }
  } catch (error) {
    console.error("Failed to get Clerk token:", error);
  }
  return {};
}

export async function apiRequest(
  url: string,
  options?: {
    method?: string;
    body?: string;
    headers?: Record<string, string>;
  }
): Promise<Response> {
  const { method = 'GET', body, headers = {} } = options || {};

  const authHeaders = await getAuthHeaders();

  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders,
      ...headers,
    },
    body,
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return res;
}

// Helper function for GET requests that returns JSON directly
export async function apiGet(url: string): Promise<any> {
  const authHeaders = await getAuthHeaders();

  const res = await fetch(url, {
    method: "GET",
    headers: { ...authHeaders },
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return await res.json();
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const authHeaders = await getAuthHeaders();

    const res = await fetch(queryKey[0] as string, {
      headers: { ...authHeaders },
      credentials: "include",
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
