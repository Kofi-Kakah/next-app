import Link from "next/dist/client/link";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1>Hello from the home page</h1>
      <Link href="/abc">Go to ABC</Link>
    </div>
  );
}
