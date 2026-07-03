import { useState, useEffect } from "react";
import {Link, useNavigate, useParams} from "react-router-dom";
import {
    Thermometer,
    Droplets,
    Settings2,
    Loader2
} from "lucide-react";

import { Button } from "@/components/ui/button.jsx";
import ParametCard from "@/components/cards/ParametCard.jsx";

import {
    MethodDescription
} from "@/service/api.js";
import RitualStep from "@/components/ui/RitualStep.jsx";

import V60dripper from "../assets/V60_dripper1.png";
import AeroPress from "../assets/aeroPress.png";
import Chemex from "../assets/Chemex.png";
import MokaPot from "../assets/MokaPot.png"
import FrenchPress from "../assets/french-press.png";

const getMethodImage = (methodName) => {
    if (!methodName) return V60dripper;

    const name = methodName.toLowerCase();

    if (name.includes("v60")) return V60dripper;
    if (name.includes("aeropress")) return AeroPress;
    if (name.includes("chemex")) return Chemex;
    if (name.includes("moka")) return MokaPot;
    if (name.includes("lazy french press")) return FrenchPress;

    return V60dripper;
};

export default function MethodPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [method, setMethod] = useState([]);

    useEffect(() => {
        const fetchMethodData = async () => {
            setLoading(true);
            try {
                const response = await MethodDescription(id)
                setMethod(response)
            } catch (error) {
                console.error("Error fetching method:", error);
                setMethod(null);
            } finally {
                setLoading(false);
            }
        };

        fetchMethodData();
    }, [id]);

    return (
        <>
            <title>Method Page</title>
            <div className="w-full max-w-3/4 mx-auto p-4 md:p-8 space-y-16">

                {loading ? (
                    <div className="w-full min-h-[60vh] flex items-center justify-center">
                        <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    </div>
                ) : method ? (
                    <>
                        <section className="flex flex-col-reverse md:flex-row justify-between items-center md:items-start text-center md:text-left gap-8 lg:gap-12 pt-6">

                            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start gap-6">

                                <div className="flex flex-col items-center md:items-start gap-2">
                                <span className="text-muted-foreground text-xs font-bold uppercase tracking-widest">
                                    {
                                        method.brewing_type === 'filter' ? "Filter type" :
                                            method.brewing_type === 'streeping' ? "Streeping type" :
                                                method.brewing_type === 'cold brew' ? "Cold brew" :
                                                    "Unknown type"
                                    }
                                </span>
                                    <h1 className="text-primary text-4xl md:text-5xl font-bold leading-tight">
                                        {method.method_name}
                                    </h1>
                                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed mt-2">
                                        {method.method_description}
                                    </p>
                                </div>

                                <Button asChild className="w-full sm:w-auto px-8">
                                    <Link to="/add-brew-log">+ CREATE PERSONAL BREW LOG</Link>
                                </Button>
                            </div>

                            <div className="max-h-[500px] max-w-[500px] md:w-1/2 rounded-xl overflow-hidden shadow-sm bg-muted/30">
                                <img
                                    src={getMethodImage(method.method_name)}
                                    alt={`${method.method_name} method of brewing`}
                                    className="w-auto h-auto object-cover"
                                />
                            </div>
                        </section>

                        <section className="space-y-6">
                            <h2 className="text-2xl font-bold text-primary border-b border-border pb-2">
                                Standard Parameters
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <ParametCard
                                    icon={Settings2}
                                    label="Grind Size"
                                    value={method.grind_size}
                                    subValue={method.params_description?.[0]}
                                    tabIndex="-1"
                                />
                                <ParametCard
                                    icon={Settings2}
                                    label="Water Temp"
                                    value={method.temperature}
                                    subValue={method.params_description?.[1]}
                                />
                                <ParametCard
                                    icon={Settings2}
                                    label="Ratio"
                                    value={method.brew_ratio}
                                    subValue={method.params_description?.[2]}
                                />
                            </div>
                        </section>

                        <section className="w-full max-w-3xl mx-auto space-y-10 pt-8 pb-16">
                            <div className="flex flex-col items-center text-center space-y-2">
                                <h2 className="text-3xl font-bold text-primary">The Ritual</h2>
                                <p className="text-muted-foreground">Follow the timeline for a perfect extraction.</p>
                            </div>

                            <ol className="relative border-l-2 border-primary/30 space-y-12 ml-3 md:ml-0">
                                {method.ritual_steps?.map((step, index) => (
                                    <RitualStep
                                        key={index}
                                        isFirst={index === 0}
                                        title={step.title}
                                        subtitle={step.subtitle}
                                        description={step.step_description}
                                    />
                                ))}
                            </ol>
                        </section>
                    </>
                ) : (
                    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center space-y-4 text-center">
                        <p className="text-muted-foreground text-lg">Brewing method not found.</p>
                        <Button onClick={() => navigate("/")}>Return Home</Button>
                    </div>
                )}
            </div>
        </>
    );
}