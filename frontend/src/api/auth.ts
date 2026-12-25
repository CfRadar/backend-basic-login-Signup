import { AuthResponse } from "../types/auth";

export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function signupUser(
  username: string,
  email: string,
  password: string
): Promise<{ ok: boolean; data: AuthResponse }> {
  const response = await fetch(API_URL + "/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username,
      email: email,
      password: password,
    }),
  });

  const data: AuthResponse = await response.json();
  return { ok: response.ok, data: data };
}

export async function loginUser(
  username: string,
  password: string
): Promise<{ ok: boolean; data: AuthResponse }> {
  const response = await fetch(API_URL + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: username, password: password }),
  });

  const data: AuthResponse = await response.json();
  return { ok: response.ok, data: data };
}

export async function fetchCurrentUser(
  token: string
): Promise<{ ok: boolean; data: AuthResponse }> {
  const response = await fetch(API_URL + "/me", {
    method: "GET",
    headers: { Authorization: "Bearer " + token },
  });

  const data: AuthResponse = await response.json();
  return { ok: response.ok, data: data };
}
export async function deleteAccount(
  token: string
): Promise<{ ok: boolean; data: { message: string } }> {
  const response = await fetch(API_URL + "/me", {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  const data = await response.json();
  return { ok: response.ok, data: data };
}
