import { BASE_URL } from "../config.js";

export async function authRequest(action, formData) {
  const unavailable = "MEDCONNECT account service is temporarily unavailable. Please try again later.";
  const response = await fetch(`${BASE_URL}/auth/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  }).catch(() => {
    throw new Error(unavailable);
  });

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(typeof result?.message === "string" ? result.message : unavailable);
  }
  if (!result || (action === "login" && (!result.token || !result.data || !result.role))) {
    throw new Error(unavailable);
  }
  return result;
}
