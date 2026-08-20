// Toggle between the built-in mock data (localStorage) and the real
// Express + MongoDB backend in /backend. See .env.example.
export const USE_API = import.meta.env.VITE_USE_API === "true";
