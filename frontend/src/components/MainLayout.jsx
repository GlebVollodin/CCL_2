import { Outlet } from "react-router-dom";
import TopNavBar from "./TopNavBar.jsx";
import Footer from "./Footer";

export default function MainLayout() {
    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground">

            <TopNavBar />

            <main className="flex flex-1 w-full items-center justify-center h-full">
                <Outlet />
            </main>

            <Footer />

        </div>
    );
}