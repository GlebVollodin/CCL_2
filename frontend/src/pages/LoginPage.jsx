import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/Toast.jsx";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { login } from "../service/api.js";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
    const headingRef = useRef(null);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const [touchedEmail, setTouchedEmail] = useState(false);
    const [touchedPassword, setTouchedPassword] = useState(false);
    const [sumbited, setSumbited] = useState(false);

    console.log(touchedEmail, touchedPassword);


    const { addToast } = useToast();
    const navigate = useNavigate();

    const emailError = email.trim()
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
            ? ""
            : "Enter a valid email address."
        : "Email is required.";
    const passwordError = password
        ? password.length >= 6
            ? ""
            : "Password must be at least 6 characters."
        : "Pasword is required.";

    useEffect(() => {
        if (headingRef.current) {
            headingRef.current.focus();
        }
    }, [])

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            navigate("/");
        }
    }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();

        setIsLoading(true);
        setSumbited(true);

        try {
            const loginResponse = await login(email, password);
            const token = loginResponse.token;

            localStorage.setItem("token", token);
            console.log(loginResponse.message)

            addToast(loginResponse.message, "success");
            navigate("/");

        } catch (err) {
            addToast(err.message || "Invalid credentials", "error");
        } finally {
            setIsLoading(false);
            setSumbited(false);
        }
    }

    const inputErrors = Boolean(emailError || passwordError);

    const showError = (isTouched, message) => {
        if (!message) {
            return null;
        }

        if (isTouched || sumbited) {
            return <p id="inputError" className="text-xs text-red-400">{message}</p>;
        }
    };
    return (
        <>
            <title>Login page</title>
            <div>
                <div className="bg-forum w-full max-w-md rounded-none border border-border p-8 mb-10 mt-10 shadow-sm">

                    <h1 ref={headingRef} aria-labelledby="login-forum" className="mb-1 text-center text-2xl text-primary-headline">
                        Welcome Back
                    </h1>
                    <span className="mb-10 italic flex flex-col text-center text-sm text-muted-foreground ">
                        Enter your credentials to access your roastery dashboard.
                    </span>

                    <form id="login-forum" className="flex flex-col gap-4 w-full" onSubmit={handleLogin}>

                        <div className="space-y-1.5 w-full">
                            <Label htmlFor="email" className="text-muted-foreground text-[16px]">Email</Label>
                            <Input
                                id="email"
                                className="text-[16px]"
                                type="email"
                                value={email}
                                name="email"
                                placeholder="barista@ether.com"
                                onChange={(e) => setEmail(e.target.value)}
                                onBlur={() => setTouchedEmail(true)}
                            />
                            {showError(touchedEmail, emailError)}
                        </div>

                        <div className="space-y-1.5 w-full">
                            <Label htmlFor="password" className="text-muted-foreground text-[16px]">Password</Label>
                            <Input
                                id="password"
                                className="text-[16px]"
                                type="password"
                                value={password}
                                name="password"
                                placeholder="••••••••"
                                onChange={(e) => setPassword(e.target.value)}
                                onBlur={() => setTouchedPassword(true)}
                            />
                            {showError(touchedPassword, passwordError)}
                        </div>

                        <Button
                            type="submit"
                            variant="default"
                            className="mt-4 w-full flex items-center justify-center gap-2"
                            disabled={inputErrors || sumbited}
                        >
                            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                            {isLoading ? "Loading..." : "LOG IN"}
                        </Button>

                        <span className="mt-4 flex flex-col items-center text-sm text-muted-foreground">
                    Don't have an account?

                    <Button
                        asChild
                        variant="link"
                        className="p-0 h-auto font-semibold text-primary hover:text-primary/70 transition-colors"
                    >
                        <Link to="/sign-up">Sign up</Link>
                    </Button>
                </span>

                    </form>
                </div>
            </div>
        </>
    );
}