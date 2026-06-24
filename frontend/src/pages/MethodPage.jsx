import { Thermometer, Droplets, Settings2 } from "lucide-react";
import ParametCard from "@/components/cards/ParametCard.jsx";
import {Button} from "@/components/ui/button.jsx";

export default function MethodPage() {
    const dbData = {
        methodName: "V60 Pour Over",
        grindSize: "Medium-Fine",
        grindDescription: "Ідеально для збалансованої екстракції",
        temperature: "93°C",
        tempDescription: "Розкриває фруктові ноти без гіркоти",
        ratio: "1:15",
        dose: 15,
        water_grams: 225
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">{dbData.methodName}</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <ParametCard
                    icon={Settings2}
                    label="Grind Size"
                    value={dbData.grindSize}
                    subValue={dbData.grindDescription}
                />

                <ParametCard
                    icon={Thermometer}
                    label="Temperature"
                    value={dbData.temperature}
                    subValue={dbData.tempDescription}
                />
                <ParametCard
                    icon={Droplets}
                    label="Brew Ratio"
                    value={dbData.ratio}
                    subValue={`${dbData.dose}g coffee to ${dbData.water_grams}g water`}
                />
                <Button variant={'link'}/>

            </div>
        </div>
    );
}