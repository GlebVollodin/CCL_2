import {Link, Outlet} from "react-router-dom";
import {Coffee} from "lucide-react";

export default function AuthLayout() {
    return (
        <>
            <div className="flex items-center space-x-2 p-5 absolute top-0 -mx-auto">
                <Coffee className="h-11 w-11 text-primary" />
                <span id={"authLogo"} aria-hidden="true" className="text-9xl font-bold tracking-tight text-primary font-sans">
                    Ether Coffee
                </span>
            </div>
            <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 pt-15">
                <Outlet />
            </div>
        </>
    );
}