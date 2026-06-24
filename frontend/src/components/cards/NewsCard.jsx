import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Image as ImageIcon } from "lucide-react"; // Іконка-заглушка, якщо немає фото

export default function NewsCard({ title, description, imageUrl, pdfUrl }) {
    return (
        <Card className="flex h-full flex-col overflow-hidden text-center border-border bg-card shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/40">

            {/* Верхній блок: Зображення на всю ширину картки */}
            <div className="relative w-full h-48 shrink-0 bg-muted">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={`Обкладинка для ${title}`}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    // Fallback: якщо фото немає
                    <div className="flex h-full w-full items-center justify-center bg-secondary/30">
                        <ImageIcon className="h-10 w-10 text-muted-foreground opacity-50" />
                    </div>
                )}
            </div>

            {/* Нижній блок: Контент із заданими паддінгами (10% по боках і знизу) */}
            <div className="flex flex-col flex-grow w-full px-[2%] pb-[2%] pt-6 justify-between items-center">

                <div className="flex flex-col w-full ">
                    {/* Заголовок гайду */}
                    <CardHeader className="p-0 mb-3">
                        <CardTitle className="text-xl font-bold text-primary leading-tight">
                            {title}
                        </CardTitle>
                    </CardHeader>

                    {/* Опис гайду */}
                    <CardContent className="p-0 mb-6 flex-grow w-full">
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                            {description}
                        </p>
                    </CardContent>
                </div>

                {/* Кнопка "Read Guide" */}
                <CardFooter className="p-0 w-full mt-auto">
                    <Button asChild className="w-full">
                        <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
                            Read Guide
                        </a>
                    </Button>
                </CardFooter>

            </div>
        </Card>
    );
}