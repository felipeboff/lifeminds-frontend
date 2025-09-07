import axios from "axios";

export function setupAPIClient(token?: string) {
  const authorization = token
    ? { headers: { Authorization: `Bearer ${token}` } }
    : {};

  const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    ...authorization,
  });

  return api;
}

export const api = setupAPIClient();
