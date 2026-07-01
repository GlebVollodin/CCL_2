const RitualStep = ({ title, subtitle, description, isFirst }) => {
    return (
        <li className={`pl-8 relative group ${!isFirst ? 'opacity-80 hover:opacity-100 transition-opacity' : ''}`}>
            <div className={`absolute rounded-full shadow-[0_0_0_4px_hsl(var(--background))] transition-all ${
                isFirst
                    ? "w-4 h-4 bg-primary -left-[9px] top-1.5 group-hover:scale-125"
                    : "w-3 h-3 bg-border -left-[7px] top-2 group-hover:bg-primary"
            }`} />

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                <h3 className={`text-xl ${isFirst ? "font-bold text-primary" : "font-medium text-foreground"}`}>
                    {title}
                </h3>
                <span className={`text-sm px-3 py-1 rounded-full w-fit ${
                    isFirst
                        ? "font-semibold bg-secondary text-primary"
                        : "font-medium bg-muted text-foreground"
                }`}>
                    {subtitle}
                </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
                {description}
            </p>
        </li>
    );
};

export default RitualStep;