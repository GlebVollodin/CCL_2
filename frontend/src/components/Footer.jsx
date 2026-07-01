import { Link } from "react-router-dom";
import { Coffee } from "lucide-react";

export default function Footer() {
    const footerLinks = [
        { name: "Sources", path: "/sources" },
        { name: "Roasteries", path: "/roasteries" },
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Terms", path: "/terms" },
    ];

    return (
        <footer className="w-full border-t border-border bg-popover">

            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-[10%] md:flex-row md:py-12">

                <Link
                    to="/"
                    className="flex items-center space-x-2 outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                    <span id="authLogoFooter" className="text-xl tracking-tight text-primary font-sans">
            Ether Coffee
          </span>
                </Link>

                <nav className="flex flex-col items-center gap-4 md:flex-row md:gap-8">
                    {footerLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm px-1 py-0.5"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

            </div>
        </footer>
    );
}