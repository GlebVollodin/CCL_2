import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function CardBrewLog({ id, createdAt, title, methodTitle, brewRatio, rating }) {
    const formatDate = (dateString) => {
        if (!dateString) return "Unknown date";
        const dateObj = new Date(dateString);
        const date = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
        const time = dateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
        return `${date} • ${time}`;
    };

    return (
        // Обгортаємо всю картку в Link, щоб вона вся була клікабельною зоною (краще для UX та мобільних)
        <Card className="group overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-md">
            <Link to={`/brew-log/${id}`} className="block h-full w-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <CardContent className="flex flex-col gap-3 p-4 sm:p-5">

                    {/* Верхній рядок: Дата створення та Зірковий рейтинг */}
                    <div className="flex items-center justify-between w-full">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {formatDate(createdAt)}
            </span>

                        {/* Блок із 5 зірочками */}
                        <div className="flex gap-0.5" aria-label={`Rating: ${rating} out of 5 stars`}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className={`h-4 w-4 transition-colors ${
                                        star <= rating
                                            ? "fill-primary text-primary" // Зафарбована зірочка (для оцінки)
                                            : "fill-transparent text-muted-foreground/30" // Порожня/сіра зірочка
                                    }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Заголовок запису */}
                    <h3 className="text-xl font-bold text-primary leading-tight transition-colors group-hover:text-primary/80 line-clamp-1">
                        {title}
                    </h3>

                    {/* Нижні теги (Spans) для методу та пропорцій */}
                    <div className="flex flex-wrap gap-2 mt-1">
            <span className="inline-flex items-center rounded-sm bg-secondary/40 px-2.5 py-1 text-xs font-medium text-foreground border border-border/40">
              {methodTitle}
            </span>
                        <span className="inline-flex items-center rounded-sm bg-secondary/40 px-2.5 py-1 text-xs font-medium text-foreground border border-border/40">
              Ratio {brewRatio}
            </span>
                    </div>

                </CardContent>
            </Link>
        </Card>
    );
}