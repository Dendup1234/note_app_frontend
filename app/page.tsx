export default async function Home() {
  const res = await fetch("http://localhost:5000/api/profile", {
    cache: "no-store",
    credentials: "include", // Next forwards cookies in RSC only when same-origin.
                            // For cross-origin, prefer a route handler proxy (below) or use client fetch.
  });

  if (!res.ok) {
    // Not authenticated
    return <a href="/login">Go to login</a>;
  }

  const data = await res.json();
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}