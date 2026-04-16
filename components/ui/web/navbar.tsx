import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
export default function Navbar() {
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
                <Link href="/" className={buttonVariants({ variant: "ghost" })}>
                    Home
                </Link>
                <Link href="/blog" className={buttonVariants({ variant: "ghost" })}>
                    Blog
                </Link>
                <Link href="/create" className={buttonVariants({ variant: "ghost" })}>
                    Create
                </Link>
            </div>

            <div className="flex items-center gap-2">
               <Link className={buttonVariants({ variant: "default" })} href="/auth/sign-up">Sign up</Link>
               <Link href="/auth/log-in" className={buttonVariants({ variant: "outline" })}>Login</Link>
               <ThemeToggle />
            </div>
        
        </nav>
    );
} 