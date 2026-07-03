import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Image as ImageIcon } from "lucide-react";

export default function NewsCard({className, title, description, imageUrl, pdfUrl }) {
    return (
        <Card className={`flex flex-col overflow-hidden border-border rounded-none bg-card-foreground shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/40`}>

            <div className="relative w-full h-full shrink-0 bg-muted">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={`Cover for ${title}`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-secondary/30">
                        <ImageIcon className="h-10 w-10 text-muted-foreground opacity-50" />
                    </div>
                )}
            </div>

            <div className="flex flex-col flex-grow w-full p-10 justify-between items-center">

                <div className="flex flex-col w-full ">
                    <CardHeader className="p-0 mb-3">
                        <CardTitle className="text-xl font-bold text-primary-foreground leading-tight">
                            {title}
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="p-0 mb-6 flex-grow w-full">
                        <p className="text-sm text-primary-foreground leading-relaxed line-clamp-4">
                            {description}
                        </p>
                    </CardContent>
                </div>

                <CardFooter className="p-0 w-full mt-auto">
                    <Button variant="outline" asChild className="w-full text-primary-foreground">
                        <a
                            aria-current="page"
                            aria-label="Guide link"
                            href={pdfUrl} target="_blank" rel="noopener noreferrer">
                            Read Guide
                        </a>
                    </Button>
                </CardFooter>

            </div>
        </Card>
    );
}