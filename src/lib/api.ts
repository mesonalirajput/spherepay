export const API_BASE_URL = "https://api.spherepay.co/v1";

export const getHeaders = (token: string | null) => ({
  Accept: "application/json",
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});
