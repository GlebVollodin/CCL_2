import {
    Link,
    useNavigate,
    useLocation
} from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
    Avatar,
    AvatarFallback,
    AvatarImage
} from "@/components/ui/avatar";

import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Menu,
    Coffee,
    User,
    LogOut
} from "lucide-react";

export default function TopNavBar() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const isActive = (path) => location.pathname === path;

    const navLinks = [
        { name: "Dashboard", path: "/" },
        { name: "Add Brew log", path: "/add-brew-log" }
    ];

    const userSettingPage = {name: "Profile", path: "/user"};

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm">
            <div className="mx-auto flex h-16 items-center justify-between max-sm:px-5 sm:px-10 lg:px-24">

                <Link to="/" aria-label="logo" className="flex items-center space-x-2 outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">
                    <Coffee className="h-11 w-11 text-primary" />
                    <span id={"authLogo"} className="text-xl tracking-tight text-primary font-sans">
                        Ether Coffee
                    </span>
                </Link>

                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            aria-current="page"
                            aria-label={`${link.name} page`}
                            key={link.path}
                            to={link.path}
                            className={`text-lg text-primary-text font-medium transition-colors hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm px-1 py-0.5 ${
                                isActive(link.path)
                                    ? "text-primary font-semibold border-b-2 border-ring"
                                    : "text-muted-fobreground"
                            }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center space-x-4">
                    <div className="hidden md:block">
                        <DropdownMenu>
                            <DropdownMenuTrigger className="cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                <Avatar className="h-9 w-9 border border-border">
                                    <AvatarImage src="" alt="User avatar" />
                                    <AvatarFallback className="bg-secondary/40 text-sm font-semibold text-primary">
                                        EC
                                    </AvatarFallback>
                                </Avatar>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56 border-border bg-card">
                                <DropdownMenuLabel className="text-muted-foreground text-xs font-normal">
                                    My Account
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator className="bg-border" />
                                <DropdownMenuItem asChild className="cursor-pointer focus:bg-secondary/50">
                                    <Link aria-current="page" aria-label={`${userSettingPage.name} page`}
                                          to="/user" className="flex items-center w-full">
                                        <User className="mr-2 h-4 w-4" /> Profile Settings
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="bg-border" />
                                <DropdownMenuItem
                                    onClick={handleLogout}
                                    className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive"
                                >
                                    <LogOut className="mr-2 h-4 w-4" /> Log out
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    <div className="md:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" className="h-9 w-9 border-border">
                                    <Menu className="h-5 w-5 text-primary" />
                                    <span className="sr-only">Toggle menu</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-[300px] border-l border-border bg-card p-6">
                                <SheetTitle className="text-left text-lg font-bold text-primary mb-6">
                                    Navigation
                                </SheetTitle>

                                <nav className="flex flex-col space-y-4">
                                    {navLinks.map((link) => (
                                        <Link
                                            aria-current="page"
                                            aria-label={`${link.name} page`}
                                            key={link.path}
                                            to={link.path}
                                            className={`text-lg font-medium py-2 transition-colors hover:text-primary ${
                                                isActive(link.path)
                                                    ? "text-primary font-bold border-l-2 border-primary pl-2"
                                                    : "text-muted-foreground pl-2"
                                            }`}
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                    <Link
                                        aria-current="page"
                                        aria-label={`${userSettingPage.name} page`}
                                        key={userSettingPage.path}
                                        to={userSettingPage.path}
                                        className={`text-lg font-medium py-2 transition-colors hover:text-primary ${
                                            isActive(userSettingPage.path)
                                                ? "text-primary font-bold border-l-2 border-primary pl-2"
                                                : "text-muted-foreground pl-2"
                                        }`}
                                    >
                                        {userSettingPage.name}
                                    </Link>

                                    <div className="pt-4 border-t border-border/60">
                                        <Button
                                            variant="destructive"
                                            className="w-full justify-start"
                                            onClick={handleLogout}>
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Logout
                                        </Button>
                                    </div>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>

                </div>
            </div>
        </header>
    );
}