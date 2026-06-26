import { Navigate, Link } from "react-router-dom";

export default function NotFoundPage() {
    return (
        <>
            <div className="w-full md:w-2/3 bg-destructive-soft border border-border p-6 md:p-8 shadow-sm space-y-8 text-center">
                <h1>
                    404 Page Not Found!
                </h1>
            </div>
        </>
    );
}