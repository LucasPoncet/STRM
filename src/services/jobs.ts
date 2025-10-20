export async function fetchJobs() {
  const res = await fetch(import.meta.env.VITE_API_URL + "/api/jobs/");
  return res.json();
}
