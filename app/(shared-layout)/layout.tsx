import Navbar from "@/components/ui/web/navbar";

export default function SharedLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
        <Navbar />
        {children}
        </>
    )
}