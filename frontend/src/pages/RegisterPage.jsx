import {
    useEffect,
    useRef,
    useState
} from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/Toast.jsx";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

import { register } from "../service/api.js";

export default function RegisterPage() {
    const headingRef = useRef(null);

    const [name, setName] = useState("");
    const [nickname, setNickname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [Submitted, setIsSubmitted] = useState(false);

    const [touchedName, setTouchedName] = useState(false);
    const [touchedNickname, setTouchedNickname] = useState(false);
    const [touchedEmail, setTouchedEmail] = useState(false);
    const [touchedPassword, setTouchedPassword] = useState(false);
    const [touchedConfirmPassword, setTouchedConfirmPassword] = useState(false);

    const { addToast } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        if (headingRef.current) {
            headingRef.current.focus();
        }
    }, [])

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            localStorage.removeItem("token");
            navigate("/login");
        }
    }, [navigate]);

    const nameError = name.trim().length >= 1
        ? ""
        : "Name is required";

    const emailError = email.trim()
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
            ? ""
            : "Enter a valid email address."
        : "Email is required.";

    const passwordError = password.length >= 6
        ? ""
        : "Password must be at least 6 characters.";

    const confirmPasswordError = confirmPassword
        ? confirmPassword === password
            ? ""
            : "Passwords do not match."
        : "Please confirm your password.";

    const handleRegister = async (e) => {
        e.preventDefault();

        setIsSubmitted(true);

        setIsLoading(true);

        try {
            const RegisteResponse = await register(name, nickname, email, password);

            addToast("Registration successful!");
            navigate("/login");

        } catch (err) {
            addToast(err.message || "Registration failed. Please try again.", "error");
        } finally {
            setIsLoading(false);
            setIsSubmitted(false);
        }
    }

    const inputErrors = Boolean(nameError || emailError || passwordError || confirmPasswordError);

    const showError = (message, isTouched) => {
        if (!message) {
            return null;
        }

        if (isTouched || Submitted) {
            return <p id="inputError" className="text-xs text-destructive mt-1">{message}</p>;
        }
    };

    return (
        <>
            <title>Registration page</title>
            <div className="w-full max-w-md rounded-none border border-border bg-forum p-8 mb-10 mt-10 shadow-sm">
                <h1 ref={headingRef} aria-labelledby="registration-page" className="mb-6 text-center text-2xl text-primary-headline">
                    Join our community
                </h1>

                <form id="registration-page" className="flex flex-col gap-4 w-full" onSubmit={handleRegister}>

                    <div className="space-y-1.5 w-full">
                        <Label htmlFor="name" className="text-muted-foreground text-[16px]">Name</Label>
                        <Input
                            id="name"
                            className="text-[16px]"
                            type="text"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            onBlur={() => setTouchedName(true)}
                        />
                        {showError(nameError, touchedName)}
                    </div>

                    <div className="space-y-1.5 w-full">
                        <Label htmlFor="nickname" className="text-muted-foreground text-[16px]">Nickname (optional)</Label>
                        <Input
                            id="nickname"
                            className="text-[16px]"
                            type="text"
                            placeholder="coffee_lover"
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                            onBlur={() => setTouchedNickname(true)}
                        />
                        {showError(true, touchedNickname)}
                    </div>

                    <div className="space-y-1.5 w-full">
                        <Label htmlFor="email" className="text-muted-foreground text-[16px]">Email address</Label>
                        <Input
                            id="email"
                            className="text-[16px]"
                            type="email"
                            placeholder="barista@ether.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onBlur={() => setTouchedEmail(true)}
                        />
                        {showError(emailError, touchedEmail)}
                    </div>

                    <div className="space-y-1.5 w-full">
                        <Label htmlFor="password" className="text-muted-foreground text-[16px]">Password</Label>
                        <Input
                            id="password"
                            className="text-[16px]"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onBlur={() => setTouchedPassword(true)}
                        />
                        {showError(passwordError, touchedPassword)}
                    </div>

                    <div className="space-y-1.5 w-full">
                        <Label htmlFor="confirmPassword" className="text-muted-foreground text-[16px]">Confirm Password</Label>
                        <Input
                            id="confirmPassword"
                            className="text-[16px]"
                            type="password"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            onBlur={() => setTouchedConfirmPassword(true)}
                        />
                        {showError(confirmPasswordError, touchedConfirmPassword)}
                    </div>

                    <Button
                        type="submit"
                        variant="default"
                        className="mt-4 w-full flex items-center justify-center gap-2"
                        disabled={Submitted || inputErrors}
                    >
                        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                        {isLoading ? "Loading..." : "CREATE ACCOUNT"}
                    </Button>

                    <span className="mt-4 flex flex-col items-center text-sm text-muted-foreground">
                  Already have an account?
                  <Button asChild variant="link" className="p-0 h-auto font-semibold text-primary hover:text-primary/70 transition-colors">
                    <Link to="/login">Sign in</Link>
                  </Button>
                </span>

                </form>
            </div>
        </>
    );
}