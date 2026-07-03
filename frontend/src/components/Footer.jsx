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

            <div
                className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-[10%] md:flex-row md:py-12">

                <Link
                    aria-label="Link to dashboard"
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
                            aria-label={`Direct to not found page`}
                            key={link.name}
                            to={link.path}
                            className="text-lg font-medium text-muted-foreground transition-colors hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm px-1 py-0.5"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
                <a href="https://www.w3.org/WAI/WCAG2A-Conformance"
                   title="Explanation of WCAG 2 Level A Conformance">
                    <img height="31" width="88"
                         src="https://www.w3.org/WAI/WCAG21/wcag2.1A-v"
                         alt="Level A conformance,
            W3C Web Content Accessibility Guidelines 2.1"/>
                </a>
            </div>
        </footer>
    );
}