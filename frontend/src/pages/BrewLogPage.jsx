import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Calendar,
    Coffee,
    Thermometer,
    Scale,
    Droplet,
    Star,
    FileText,
    Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import NewsCard from "@/components/cards/NewsCard.jsx";

import { useToast } from "@/context/Toast.jsx"; // Виправив імпорт на деструктуризацію, якщо це контекст
import { BrewLogById } from "@/service/api.js";

const MOCK_LOGS_DB = {
    "1": {
        id: 1,
        title: "Morning Ethiopia Natural",
        methodTitle: "Hario V60",
        temperature: 93.5,
        grind_size: "Medium-Fine (22 clicks)",
        dose: 18.0,
        water_grams: 270.0,
        brewRatio: "1:15",
        rating: 4,
        testing_notes: "Very bright floral aroma. Intense notes of bergamot, blueberry, and jasmine. Clean sweet finish with medium lemon-like acidity.",
        createdAt: "2026-06-25T08:30:00"
    },
    // ... інші мокові дані
};

export default function BrewLogPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [log, setLog] = useState(null);
    const [loading, setLoading] = useState(true);

    const { addToast } = useToast();

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const response = await BrewLogById(id);

                console.log(response[0])
                setLog(response);
            } catch (err) {
                addToast(err.message, "error");
                setLog(null);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

    }, [id]);

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const dateObj = new Date(dateString);
        const date = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
        const time = dateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
        return `${date} at ${time}`;
    };

    return (
        <>
            <title>Brew log page</title>
            <div className="w-full max-w-3/4 mx-auto p-4 md:p-8 space-y-10">

                <div className="flex items-center justify-between w-full">
                    <Button asChild variant="ghost" className="p-0 hover:bg-transparent text-muted-foreground hover:text-primary transition-colors">
                        <Link to="/" className="flex items-center gap-2 text-sm font-medium">
                            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
                        </Link>
                    </Button>
                </div>

                <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-start">

                    {loading ? (
                        <div className="w-full md:w-2/3 flex justify-center py-20">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : log ? (
                        <div className="w-full md:w-2/3 bg-forum border border-border p-6 md:p-8 shadow-sm space-y-8">
                            <div className="flex flex-col items-start space-y-2">
                                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                    <Calendar className="h-3.5 w-3.5" />
                                    <span>{formatDate(log.createdAt || log.created_at)}</span>
                                </div>
                                <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
                                    {log.title}
                                </h1>
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-xl font-semibold text-primary border-b border-border pb-2 flex items-center gap-2">
                                    <Coffee className="h-5 w-5" /> Coffee Identity
                                </h2>
                                <div className="flex flex-col items-start">
                                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Method Used</span>
                                    <span className="text-lg font-bold text-primary-headline mt-1">{log.methodTitle || log.method_name}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-xl font-semibold text-primary border-b border-border pb-2 flex items-center gap-2">
                                    <Scale className="h-5 w-5" /> Technique & Yield
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                                    <div className="flex flex-col items-start">
                                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                                        <Thermometer className="h-3.5 w-3.5" /> Temperature
                                    </span>

                                        <span className="text-base font-semibold text-primary-headline mt-1">
                                        {log.temperature ? `${Number(log.temperature).toFixed(1)} °C` : "Not specified"}
                                    </span>
                                    </div>

                                    <div className="flex flex-col items-start">
                                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Grind Size</span>
                                        <span className="text-base font-semibold text-primary-headline mt-1">{log.grind_size}</span>
                                    </div>

                                    <div className="flex flex-col items-start">
                                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Coffee Dose</span>

                                        <span className="text-base font-semibold text-primary-headline mt-1">
                                        {log.dose ? Number(log.dose).toFixed(1) : "0.0"} g
                                    </span>
                                    </div>

                                    <div className="flex flex-col items-start">
                                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                                        <Droplet className="h-3.5 w-3.5" /> Total Water
                                    </span>

                                        <span className="text-base font-semibold text-primary-headline mt-1">
                                        {log.water_grams ? Number(log.water_grams).toFixed(1) : "0.0"} g
                                        <span className="text-xs font-normal text-muted-foreground ml-2">(Ratio {log.brewRatio || "1:15"})</span>
                                    </span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h2 className="text-xl font-semibold text-primary border-b border-border pb-2 flex items-center gap-2">
                                    <Star className="h-5 w-5" /> Sensory Evaluation
                                </h2>

                                <div className="flex flex-col items-start space-y-4 pt-2">
                                    {/*<div className="flex flex-col items-start">*/}
                                    {/*    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Your Rating</span>*/}
                                    {/*    <div className="flex gap-0.5" aria-label={`Rating: ${log.rating || log.taste_rating} out of 5 stars`}>*/}
                                    {/*        {[1, 2, 3, 4, 5].map((star) => (*/}
                                    {/*            <Star*/}
                                    {/*                key={star}*/}
                                    {/*                className={`h-5 w-5 ${*/}
                                    {/*                    star <= (log.rating || log.taste_rating || 0)*/}
                                    {/*                        ? "fill-primary text-primary"*/}
                                    {/*                        : "fill-transparent text-muted-foreground/30"*/}
                                    {/*                }`}*/}
                                    {/*            />*/}
                                    {/*        ))}*/}
                                    {/*    </div>*/}
                                    {/*</div>*/}

                                    <div className="flex flex-col items-start w-full">
                                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-1 mb-1.5">
                                        <FileText className="h-3.5 w-3.5" /> Testing Notes
                                    </span>
                                        <div className="bg-secondary/20 border border-border/50 p-4 w-full text-sm text-foreground italic leading-relaxed whitespace-pre-wrap">
                                            {log.testing_notes ? log.testing_notes : "No sensory notes recorded for this brew."}
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    ) : (
                        <div className="w-full md:w-2/3 flex flex-col items-center justify-center py-20 text-center space-y-4">
                            <p className="text-muted-foreground text-lg">Brew log not found.</p>
                            <Button onClick={() => navigate("/")}>Return Home</Button>
                        </div>
                    )}

                    {/*<div className="w-full md:w-1/3">*/}
                    {/*    <NewsCard className="mb-10" title="Brew Tip" description="Consistency is the secret to mastery." imageUrl="src\assets\brewLog"/>*/}
                    {/*</div>*/}

                </div>

            </div>
        </>
    );
}