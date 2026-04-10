import Link from "next/link";
export function Navbar() {
    return (
    <nav className="w-full py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
        <Link href="/">
            <h1 className="text-3xl font-bold">
                 Next <span className="text-blue-500">Pro</span>  
            </h1>
        </Link>
              
            </div>

            <div className="flex items-center gap-2">
                <Link href="/" className="">Home</Link>
                <Link href="/blog" className="">Blog</Link>
                <Link href="/create" className="">Create</Link>
            </div>

            <div className="flex items-center gap-2">
               <Link href="/auth/signup" className="">Sign up</Link>
               <Link href="/auth/login" className="">Login</Link>
            </div>
        
        </nav>
    );
} 