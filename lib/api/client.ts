import axios from "axios";

// Not yet in active use — every feature service currently reads from
// `lib/mock/*` with a simulated delay. Once the FastAPI backend is reachable,
// swap a service's function body to call `apiClient` instead; call sites
// (React Query hooks) do not need to change.
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api",
  timeout: 15_000,
});
