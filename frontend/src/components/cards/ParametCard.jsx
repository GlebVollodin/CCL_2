import { Card, CardContent } from "@/components/ui/card.jsx";

export default function ParametCard({ icon: Icon, label, value, subValue }) {
    return (
        <Card className="border-border bg-card rounded-none transition-all hover:border-primary/50">
            <CardContent className="flex flex-col items-center justify-center p-4 text-center">
                {Icon && <Icon className="mb-2 h-6 w-6 text-primary" />}

                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {label}
                </span>

                <span className="mt-1 text-lg font-semibold text-foreground">
                    {value}
                </span>

                {subValue && (
                    <span className="mt-1 text-xs text-muted-foreground">
                        {subValue}
                    </span>
                )}
            </CardContent>
        </Card>
    );
}