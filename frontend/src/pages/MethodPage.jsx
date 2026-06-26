import {
    Thermometer,
    Droplets,
    Settings2,
    ArrowLeft,
    Loader2,
    Calendar,
    Coffee,
    Scale,
    Droplet,
    Star, FileText
} from "lucide-react";
import ParametCard from "@/components/cards/ParametCard.jsx";
import {Button} from "@/components/ui/button.jsx";
import { Link, useNavigate } from "react-router-dom";
import NewsCard from "@/components/cards/NewsCard.jsx";
import {useState} from "react";

export default function MethodPage() {
    const navigate= useNavigate();
    const [loading, setLoading] = useState(false);
    const [method, setMethod] = useState([]);

    const dbData = {
        methodName: "V60 Pour Over",
        grindSize: "Medium-Fine",
        grindDescription: "Ідеально для збалансованої екстракції",
        temperature: "93°C",
        tempDescription: "Розкриває фруктові ноти без гіркоти",
        ratio: "1:15",
        dose: 15,
        water_grams: 225
    };

    return (
        <div className="w-full max-w-3/4 mx-auto p-6">
            <div className="w-full max-w-[1280px] px-16 py-20 inline-flex flex-col justify-start items-start">
                <div className="size-lf-stretch inline-flex flex-col justify-start items-start gap-2.5">
                    <div className="self-stretch flex flex-col justify-start items-start">
                        <div className="self-stretch justify-center text-stone-600 text-sm font-semibold font-['Hanken_Grotesk'] uppercase leading-4 tracking-wider">Filter type</div>
                    </div>
                    <div className="self-stretch pb-[0.80px] flex flex-col justify-start items-start">
                        <div className="self-stretch justify-center text-stone-950 text-5xl font-semibold font-['Hanken_Grotesk'] leading-[52.80px]">Hario V60</div>
                    </div>
                    <div className="self-stretch pt-3 pb-9 flex flex-col justify-start items-start">
                        <div className="self-stretch justify-center text-stone-700 text-lg font-normal font-['Hanken_Grotesk'] leading-7">A favorite among specialty coffee enthusiasts, the V60 offers<br/>unparalleled clarity and flavor definition. Its unique spiral ridges<br/>and large drainage hole allow for precise control over extraction<br/>flow.</div>
                    </div>
                    <div className="h-16 px-12 py-6 bg-yellow-950 inline-flex justify-start items-center gap-3">
                        <div className="size- inline-flex flex-col justify-start items-center">
                            <div className="size-3.5 bg-white" />
                        </div>
                        <div className="text-center justify-center text-white text-sm font-semibold font-['Hanken_Grotesk'] leading-4 tracking-wide">CREATE MY OWN RECIPE FOR THIS METHOD</div>
                    </div>
                </div>
                <div className="w-[628px] h-96 inline-flex justify-center items-start">
                    <div className="self-stretch relative inline-flex flex-col justify-start items-start">
                        <div className="size-[480px] left-[-16px] top-[-16px] absolute opacity-20 bg-red-200 rounded-xl blur-[32px]" />
                        <img className="w-full h-96 max-w-96 relative rounded-sm shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" src="https://placehold.co/448x448" />
                    </div>
                </div>
            </div>
            <h1 className="text-3xl font-bold mb-6">{dbData.methodName}</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <ParametCard
                    icon={Settings2}
                    label="Grind Size"
                    value={dbData.grindSize}
                    subValue={dbData.grindDescription}
                />

                <ParametCard
                    icon={Thermometer}
                    label="Temperature"
                    value={dbData.temperature}
                    subValue={dbData.tempDescription}
                />
                <ParametCard
                    icon={Droplets}
                    label="Brew Ratio"
                    value={dbData.ratio}
                    subValue={`${dbData.dose}g coffee to ${dbData.water_grams}g water`}
                />
                <Button variant={'link'}/>

                <div className="w-full max-w-full mx-auto p-4 md:p-8 space-y-10">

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
                        ) : method ? (
                            <div className="w-full md:w-2/3 bg-forum border border-border p-6 md:p-8 shadow-sm space-y-8">
                                <div className="flex flex-col items-start space-y-2">
                                    <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {/*<span>{formatDate(log.createdAt || log.created_at)}</span>*/}
                                    </div>
                                    <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
                                        {/*{log.title}*/}
                                    </h1>
                                </div>

                                <div className="space-y-4">
                                    <h2 className="text-xl font-semibold text-primary border-b border-border pb-2 flex items-center gap-2">
                                        <Coffee className="h-5 w-5" /> Coffee Identity
                                    </h2>
                                    <div className="flex flex-col items-start">
                                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Method Used</span>
                                        {/*<span className="text-lg font-bold text-primary-headline mt-1">{log.methodTitle || log.method_name}</span>*/}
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
                                        {/*{log.temperature ? `${Number(log.temperature).toFixed(1)} °C` : "Not specified"}*/}
                                    </span>
                                        </div>

                                        <div className="flex flex-col items-start">
                                            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Grind Size</span>
                                            {/*<span className="text-base font-semibold text-primary-headline mt-1">{log.grind_size}</span>*/}
                                        </div>

                                        <div className="flex flex-col items-start">
                                            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Coffee Dose</span>
                                            {/* БЕЗПЕЧНИЙ toFixed ДЛЯ ДОЗИ */}
                                            <span className="text-base font-semibold text-primary-headline mt-1">
                                        {/*{log.dose ? Number(log.dose).toFixed(1) : "0.0"} g*/}
                                    </span>
                                        </div>

                                        <div className="flex flex-col items-start">
                                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                                        <Droplet className="h-3.5 w-3.5" /> Total Water
                                    </span>
                                            <span className="text-base font-semibold text-primary-headline mt-1">
                                        {/*{log.water_grams ? Number(log.water_grams).toFixed(1) : "0.0"} g*/}
                                        {/*<span className="text-xs font-normal text-muted-foreground ml-2">(Ratio {log.brewRatio || "1:15"})</span>*/}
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
                                                {/*{log.testing_notes ? log.testing_notes : "No sensory notes recorded for this brew."}*/}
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

                        <div className="w-full md:w-1/3">
                            <NewsCard className="mb-10"/>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
}