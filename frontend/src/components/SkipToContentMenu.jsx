import { Link } from 'react-router-dom';

export default function SkipToContentMenu() {
    return (
        <nav
            aria-label="Accessibility and Shortcuts Menu"
            className="absolute -translate-y-full focus-within:translate-y-0 left-4 z-[9999] bg-card border border-border p-5 rounded-md shadow-lg transition-transform duration-200"
            >
            <h2 id="skip-menu-heading" className="text-[24px] font-bold text-primary mb-3">
                Accessibility Shortcuts
            </h2>

            <ul aria-labelledby="skip-menu-heading" className="flex flex-col gap-3 text-sm">
                <li>
                    <a
                        href="#main-content"
                        className="inline-block font-semibold text-primary text-[18px] underline outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    >
                        Skip to main content
                    </a>
                </li>

                <hr className="my-1 border-border" aria-hidden="true" />

                <li className="flex justify-between gap-6 text-muted-foreground">
                    <Link to="/" className="text-[18px] hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">
                        Home Page
                    </Link>
                    <kbd className="font-mono bg-secondary px-1.5 py-0.5 rounded text-[18px] text-foreground">Alt + H</kbd>
                </li>

                <li className="flex justify-between gap-6 text-muted-foreground">
                    <Link to="/add-brew-log" className="text-[18px] hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">
                        Add New Brew Log
                    </Link>
                    <kbd className="font-mono bg-secondary px-1.5 py-0.5 rounded text-[18px] text-foreground">Alt + B</kbd>
                </li>

                <li className="flex justify-between gap-6 text-muted-foreground">
                    <Link to="/user" className="text-[18px] hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">
                        Profile Settings
                    </Link>
                    <kbd className="font-mono bg-secondary px-1.5 py-0.5 rounded text-[18px] text-foreground">Alt + P</kbd>
                </li>
            </ul>
        </nav>
    );
}