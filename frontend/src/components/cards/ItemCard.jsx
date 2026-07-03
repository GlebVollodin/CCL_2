import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.jsx";
// import { Button } from "@/components/ui/button.jsx";
import { ArrowRight, Coffee } from "lucide-react";

import AeroPressIcon from "@/assets/icons/AeroPressIcon.jsx";
import ChemexIcon from "@/assets/icons/ChemexIcon.jsx";
import FrenchPress from "@/assets/icons/FrenchPress.jsx";
import V60Icon from "@/assets/icons/V60Icon.jsx";
import MokaIcon from "@/assets/icons/MokaIcon.jsx";
import EsspressoIcon from "@/assets/icons/esspressoIcon.jsx";

const getIconComponent = (methodName) => {
    if (!methodName) return EsspressoIcon;

    const name = methodName.toLowerCase();

    if (name.includes("aeropress")) return AeroPressIcon;
    if (name.includes("v60")) return V60Icon;
    if (name.includes("chemex")) return ChemexIcon;
    if (name.includes("moka")) return MokaIcon;
    if (name.includes("french press")) return FrenchPress;

    return EsspressoIcon;
};

export default function ItemCard({ id, title, description, characteristics = ['some', 'some'] }) {
    const MethodIcon = getIconComponent(title);

    return (
        <Card className="overflow-hidden rounded-none border-border bg-card transition-all duration-300 hover:shadow-md hover:border-primary/40">
            <Link
                aria-current="page"
                aria-label={`Method ${title} page`}
                to={`/methods/${id}`}
                className="group flex h-full flex-col justify-between p-5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
            >
                <div>
                    <CardHeader className="flex flex-row items-center space-x-4 p-0 pb-3">
                        <div className="flex shrink-0 items-center justify-center rounded-md bg-secondary/20 text-primary">
                            <MethodIcon />
                        </div>

                        <CardTitle asChild className="text-xl font-bold text-primary leading-tight">
                            <h3>{title}</h3>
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

                <CardFooter className="p-0 pt-2 mt-auto">
                    <div className="flex items-center text-base font-semibold text-primary transition-colors group-hover:underline">
                        Start Brew
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                </CardFooter>
            </Link>
        </Card>
    );
}