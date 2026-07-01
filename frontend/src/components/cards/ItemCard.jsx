import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { ArrowRight, Coffee } from "lucide-react";

export default function ItemCard({ id, title, description, icon: Icon, characteristics = ['some', 'some'] }) {
    console.log(characteristics)

    return (
        <Card className="flex h-full flex-col rounded-none justify-between border-border bg-card p-5 transition-all duration-300 hover:shadow-md hover:border-primary/40" tabIndex="-1" >

            <div>
                <CardHeader className="flex flex-row items-center space-x-4 p-0 pb-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-secondary/20 text-primary">
                        {Icon ? <Icon className="h-6 w-6" /> : <Coffee className="h-6 w-6" />}
                    </div>

                    <CardTitle asChild className="text-xl font-bold text-primary leading-tight">
                        <h3>
                            {title}
                        </h3>
                    </CardTitle>
                </CardHeader>

                <CardContent className="p-0 pb-4">
                    <p className="line-clamp-3 text-sm text-muted-foreground mb-4">
                        {description}
                    </p>

                    {characteristics?.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {characteristics.map((char, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center rounded bg-secondary/40 px-2 py-0.5 text-xs font-medium text-foreground border border-border/30"
                                >
                                {char}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                                <span className="inline-flex items-center rounded bg-secondary/40 px-2 py-0.5 text-xs font-medium text-foreground border border-border/30">
                                some
                                </span>
                        </div>
                    )}
                </CardContent>
            </div>

            <CardFooter className="p-0 pt-2">
                <Button asChild variant="link" className="group p-0 text-base font-semibold text-primary hover:no-underline">
                    <Link to={`/methods/${id}`} className="flex items-center">
                        Start Brew
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                </Button>
            </CardFooter>

        </Card>
    );
}