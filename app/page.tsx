import Image from "next/image";

export default async function Home() {
   // Server-side fetch during render (works with the rewrite)
  const res = await fetch("http://localhost:3000/api/hello", { cache: "no-store" });
  const data = await res.json();
  return (
     <main style={{ padding: 24 }}>
      <h1>Next + Express</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
   
  );
}
