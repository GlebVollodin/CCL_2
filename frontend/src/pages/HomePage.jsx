import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Loader2
} from "lucide-react";

import ItemCard from "@/components/cards/ItemCard.jsx";
import NewsCard from "@/components/cards/NewsCard.jsx";
import CardBrewLog from "@/components/cards/BrewLogCard.jsx";
// import coffeeBeans from "../assets/coffeeBeans.jpg"
import {
    allMethodsBrewing,
    deleteBrewLog,
    userBrewLogs
} from "../service/api.js"

import { useToast } from "../context/Toast.jsx"

const MOCK_METHODS = [
    {
        id: 1,
        title: "Hario V60",
        description: "A conical dripper with spiral ribs. Produces a clean, light-bodied cup with highlighted acidity.",
        characteristics: ["Pour Over", "Clean cup"]
    },
    {
        id: 2,
        title: "AeroPress",
        description: "Rapid, total immersion brewing process. Versatile, full-bodied, and perfect for experimental recipes.",
        characteristics: ["Immersion", "Versatile"]
    },
    {
        id: 3,
        title: "Chemex",
        description: "Hourglass-shaped flask with heavy paper filters. Delivers an incredibly clean and clear flavor profile.",
        characteristics: ["Pour Over", "Heavy Filter"]
    },
    {
        id: 4,
        title: "French Press",
        description: "Classic immersion brewing with a metal mesh plunger. Rich, heavy body with deep coffee oils.",
        characteristics: ["Immersion", "Full Body"]
    }
];


export default function HomePage() {
    const { addToast } = useToast()
    const [nickname, setNickname] = useState("Daddy");

    const [brewLogs, setBrewLogs] = useState([]);
    const [brewMethods, setBrewMethods] = useState([]);
    const [loading, setIsLoading] = useState(true);

    const newsDescription = "Today's recommendation: Try the\n" +
        "\"Inverted Method\" for your\n" +
        "Aeropress to achieve a richer\n" +
        "mouthfeel."

    useEffect(() => {
        const fetchLogs = async () => {
            setIsLoading(true);
            try {
                const data = await userBrewLogs();
                setBrewLogs(data);
            } catch (err) {
                addToast(err.message, "error");;
            } finally {
                setIsLoading(false);
            }
        };

        const fetchMethods = async () => {
            setIsLoading(true);

            try {
                const data = await allMethodsBrewing();
                setBrewMethods(data);
                console.log(data[2].mehod_characteristics)
            } catch (err) {
                addToast(err.message, "error");;
            } finally {
                setIsLoading(false);
            }
        }

        fetchLogs();
        fetchMethods();

    }, [])

    const handleDeleteLog = async (id) => {

        try {
            const responce = await deleteBrewLog(id);

            setBrewLogs((prevLogs) => prevLogs.filter((log) => log.id !== id));

            addToast("Brew log deleted", "success");
        } catch (err) {
            addToast(err.message, "error");
        }
    };

    return (
        <>
            <title>Home page</title>
            <div className="max-w-3/4 p-4 md:p-8 space-y-16">

                <div className="flex flex-col items-center md:items-start">
                    <h1 className="text-4xl font-bold text-primary mb-2">
                        Welcome back, {nickname ? nickname : ""}
                    </h1>
                    <p className="text-muted-foreground italic text-center md:text-left max-w-2xl">
                        The ritual begins with a single pour. Choose your method and refine your craft today.
                    </p>
                </div>

                <div className="space-y-6">
                    <h2 className="text-[24px] font-bold text-primary border-b border-border pb-2">
                        Brewing Methods
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                        {brewMethods.map((method) => (
                            <ItemCard
                                key={method.id}
                                icon={method.icon}
                                id={method.id}
                                title={method.method_name}
                                description={method.method_description}
                                characteristics={method.method_characteristics}
                            />
                        ))}
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-start">

                    <div className="w-full md:w-2/3 space-y-6 flex flex-col">
                        <div className="flex justify-between items-center border-b border-border pb-2">
                            <h2 className="text-2xl font-bold text-primary">
                                Recent Brew Logs
                            </h2>
                            <Link
                                to="/add-brew-log"
                                className="text-[16px] font-semibold text-primary hover:underline flex items-center gap-1"
                            >
                                Add New <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                        {loading ? (
                            <div className="flex justify-center py-10">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4 w-full">
                                <div className="flex flex-col gap-4 w-full">
                                    {brewLogs.length > 0 ? (
                                        brewLogs.map((log) => (
                                            <CardBrewLog
                                                key={log.id}
                                                id={log.id}
                                                title={log.title}
                                                methodTitle={log.method_name}
                                                brewRatio={log.brewRatio || "1:15"}
                                                rating={log.taste_rating}
                                                createdAt={log.created_at}
                                                onDelete={handleDeleteLog}
                                            />
                                        ))
                                    ) : (
                                        <p className="text-muted-foreground">No brew logs found. Create your first one!</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="w-full md:w-1/3 md:mt-[48px]">
                        <NewsCard imageUrl="src\assets\V60_dripper.jpg" title="Morning Roast" description={newsDescription} />
                    </div>

                </div>

            </div>
        </>
    );
}