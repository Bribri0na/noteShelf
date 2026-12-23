import Link from "next/link";
import Search from "./Search";


export default function Header(){
    return (
        <header className="header">
            <Link href="/" className="logo">
            Learning Notes
            </Link>
            <Search />
            <nav className="nav">
                <Link href="/create" className="btn">New note</Link>
                <Link href="/auth/login" className="btn">Log in</Link>
                <Link href="/auth/signup" className="btn btn-primary">Sign up</Link>
            </nav>
        </header>
    )
}