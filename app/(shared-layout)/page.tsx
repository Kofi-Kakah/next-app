import Link from "next/dist/client/link";

export default function Home() {
  return (
    <div>
      <h1>Hello from the home page</h1>
      <Link href="/abc">Go to ABC</Link>
    </div>
  );
}
