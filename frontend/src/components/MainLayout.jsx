import {Outlet} from "react-router-dom";
import { useLocation } from "react-router-dom";
import {
    useState,
    useEffect
} from "react";
import TopNavBar from "./TopNavBar.jsx";
import Footer from "./Footer";
import SkipToContentMenu from "@/components/SkipToContentMenu.jsx";
import {useGlobalShortcuts} from "@/hooks/useGlobalShortcuts.jsx";

export default function MainLayout() {
    const location = useLocation();
    const [announcement, setAnnouncement] = useState("");

    // console.log(location.pathname);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            console.log(document.title)
            const pageName = document.title || 'Home Page';
            setAnnouncement(`We locate at: ${pageName}`);
        }, 100);

        return () => clearTimeout(timeoutId);

        const checkToken = localStorage.getItem("token");


    }, [location.pathname])

    useGlobalShortcuts();

    return (
        <div className="flex min-h-screen flex-col bg-popover text-foreground">
            <div id="announce" aria-live="polite" aria-atomic="true" className="sr-only">
                {announcement}
            </div>
            <SkipToContentMenu />
            <TopNavBar />

            <main id="main-content" className="flex flex-1 w-full items-center justify-center h-full">
                <Outlet />
            </main>

            <Footer />

        </div>
    );
}