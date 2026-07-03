import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import {Star, Trash2} from "lucide-react";
import {useToast} from "@/context/Toast.jsx";

export default function CardBrewLog({ id, createdAt, title, methodTitle, brewRatio, rating, onDelete }) {
    const activeStars = Math.round(Math.abs(rating));
    const isNegative = rating < 0;
    const addToast = useToast();

    const formatDate = (dateString) => {
        if (!dateString) return "Unknown date";
        const dateObj = new Date(dateString);
        const date = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
        const time = dateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
        return `${date} • ${time}`;
    };

    const handleDeleteClick = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (onDelete) {
            try {
                onDelete(id);

                addToast("Brew log successfully delete", "success");
            } catch (error) {
                addToast(error.message, "error");
            }
        }
    };

    return (
        <Card className="relative group overflow-hidden rounded-none border-border bg-forum transition-all duration-300 hover:border-primary/50 hover:shadow-md">
            <CardContent className="flex flex-col sm:flex-row items-center text-center sm:text-left p-4 sm:p-5 w-full">

                <Link
                    aria-current="page"
                    aria-label={`Brew log ${title} page`}
                    to={`/brew-log/${id}`}
                    className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 grow w-full after:absolute after:inset-0 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <div className="shrink-0">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {formatDate(createdAt)}
                </span>
                    </div>

                    <div className="hidden sm:block w-px h-10 bg-border shrink-0"></div>

                    <div className="flex flex-col items-center sm:items-start w-full overflow-hidden">
                        <h3 className="w-full text-xl font-bold text-primary leading-tight transition-colors group-hover:text-primary/80 line-clamp-1">
                            {title}
                        </h3>

                        <div className="flex items-center justify-center sm:justify-start gap-2 mt-0.5">
                    <span className="inline-flex items-center text-xs font-medium text-primary-headline">
                        {methodTitle}
                    </span>
                            <span className="inline-flex items-center text-xs font-medium text-primary-headline">
                        Ratio {brewRatio}
                    </span>
                        </div>
                    </div>

                    <div className="flex gap-0.5 shrink-0 mt-2 sm:mt-0" aria-label={`Rating: ${rating} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                className={`h-4 w-4 transition-colors ${
                                    star <= activeStars
                                        ? isNegative
                                            ? "fill-secondary text-muted-foreground"
                                            : "fill-primary text-primary"
                                        : "fill-transparent text-muted-foreground/30"
                                }`}
                            />
                        ))}
                    </div>
                </Link>

                <button
                    onClick={handleDeleteClick}
                    className="relative z-10 mt-4 sm:mt-0 sm:ml-4 p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors shrink-0 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                    aria-label="Delete brew log"
                >
                    <Trash2 className="h-5 w-5" />
                </button>

            </CardContent>
        </Card>
    );
}