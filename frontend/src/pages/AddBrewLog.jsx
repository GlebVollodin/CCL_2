import {useEffect, useRef, useState} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useToast } from "../context/Toast.jsx";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { addNewBrewLog } from "../service/api.js";
import NewsCard from "@/components/cards/NewsCard.jsx";

import v60 from "@/assets/V60.jpg"

export default function AddBrewLog() {
    const location = useLocation();
    const [announcement, setAnnouncement] = useState('');
    const headingRef = useRef(null);

    console.log(location)

    const NewsDescription = "Consistency is the\n" +
        "secret to mastery."

    const [formData, setFormData] = useState({
        title: "",
        method_name: "",
        temperature: "",
        grind_size: "",
        dose: "",
        water_grams: "",
        taste_rating: 0.0,
        testing_notes: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const [touched, setTouched] = useState({
        title: false,
        method_name: false,
        grind_size: false,
        dose: false,
        water_grams: false,
        testing_notes: false
});

    const { addToast } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            // location.pathname

            if (headingRef.current) {
                headingRef.current.focus();
            }
        }, 150);

        return () => clearTimeout(timeoutId);
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
    };

    const validateForm = () => {
        const errors = {};

        if (!formData.title.trim()) errors.title = "Title is required.";
        if (!formData.method_name.trim()) errors.method_name = "Method Name is required.";
        if (!formData.grind_size.trim()) errors.grind_size = "Grind Size is required.";

        if (!formData.dose) {
            errors.dose = "Dose is required.";
        } else if (isNaN(formData.dose) || parseFloat(formData.dose) <= 0) {
            errors.dose = "Dose must be a positive number.";
        }

        if (!formData.water_grams) {
            errors.water_grams = "Water is required.";
        } else if (isNaN(formData.water_grams) || parseFloat(formData.water_grams) <= 0) {
            errors.water_grams = "Water must be a positive number.";
        }

        if (formData.testing_notes?.length > 500) {
            errors.testing_notes = "Must be less 500 characters.";
        }

        return errors;
    };


    const errors = validateForm();


    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitted(true);

        setIsLoading(true);

        try {
            console.log("Data to send:", formData);

            const responceBrewLog = await addNewBrewLog(formData);

            addToast(responceBrewLog.message || "Brew log added successfully!", "success");
            navigate("/");
        } catch (err) {
            addToast(err.message || "Failed to save brew log", "error");
        } finally {
            setIsLoading(false);
        }
    };

    const inputStyle = "text-[16px] bg-transparent placeholder:opacity-70 border-primary border-0 border-b-2 rounded-none shadow-none transition-all focus-visible:border-2 focus-visible:rounded-md focus-visible:ring-0";

    const showErrorMessage = (fieldName) => {
        const message = errors[fieldName];

        if (message && (touched[fieldName] || isSubmitted)) {
            return <p id="inputError" className="text-xs text-destructive mt-1">{message}</p>;
        }
        return null;
    };

    return (
       <>
           <title>Add new brew log page</title>
           <div className="w-full max-w-3/4 mx-auto p-4 md:p-8 flex flex-col md:flex-row gap-4 lg:gap-24">

               <div className="w-full md:w-2/3 flex flex-col items-center md:items-start">

                   <h1 aria-labelledby="create-brew-log" ref={headingRef} tabIndex="-1" className="font-bold text-primary mb-2 outline-none">Create Brew Log</h1>
                   <p className="text-muted-foreground italic mb-4 text-center md:text-left">
                       Document your brewing process and sensory experience.
                   </p>

                   <div className="bg-forum w-full max-w-2xl rounded-none border border-border p-8 mb-10 mt-10 shadow-sm">
                       <form id="create-brew-log" onSubmit={handleSubmit} className="w-full space-y-10" noValidate>

                           <div className="space-y-4">
                               <h2 className="text-[24px] font-semibold text-primary pb-2">
                                   Coffee Identity
                               </h2>
                               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                                   <div className="w-full space-y-1.5">
                                       <Label htmlFor="title" className="text-[16px]">Title</Label>
                                       <Input
                                           id="title"
                                           name="title"
                                           value={formData.title}
                                           onChange={handleChange}
                                           onBlur={handleBlur}
                                           placeholder="e.g. Morning Ethiopia"
                                           className={inputStyle}
                                           maxLength={100}
                                       />
                                       {showErrorMessage("title")}
                                   </div>

                                   <div className="w-full space-y-1.5">
                                       <Label htmlFor="method name" className="text-[16px]">Method Name</Label>
                                       <Input
                                           id="method name"
                                           name="method_name"
                                           value={formData.method_name}
                                           onChange={handleChange}
                                           onBlur={handleBlur}
                                           placeholder="e.g. V60, AeroPress"
                                           className={inputStyle}
                                       />
                                       {showErrorMessage("method_name")}
                                   </div>
                               </div>
                           </div>

                           <div className="space-y-4">
                               <h2 className="text-xl font-semibold text-primary pb-2">
                                   Technique & Yield
                               </h2>

                               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                   <div className="space-y-1.5">
                                       <Label htmlFor="temperature" className="text-[16px]">Temperature (°C)</Label>
                                       <Input
                                           id="temperature"
                                           name="temperature"
                                           type="number"
                                           step="0.1"
                                           value={formData.temperature}
                                           onChange={handleChange}
                                           placeholder="93.5"
                                           className={inputStyle}
                                       />
                                   </div>

                                   <div className="space-y-1.5">
                                       <Label htmlFor="grind size" className="text-[16px]">Grind Size</Label>
                                       <Input
                                           id="grind size"
                                           name="grind_size"
                                           value={formData.grind_size}
                                           onChange={handleChange}
                                           onBlur={handleBlur}
                                           placeholder="Medium-Fine"
                                           className={inputStyle}
                                           maxLength={50}
                                       />
                                       {showErrorMessage("grind_size")}
                                   </div>

                                   <div className="space-y-1.5">
                                       <Label htmlFor="dose" className="text-[16px]">Dose (g)</Label>
                                       <Input
                                           id="dose"
                                           name="dose"
                                           type="number"
                                           step="0.1"
                                           value={formData.dose}
                                           onChange={handleChange}
                                           onBlur={handleBlur}
                                           placeholder="18.0"
                                           className={inputStyle}
                                       />
                                       {showErrorMessage("dose")}
                                   </div>

                                   <div className="space-y-1.5">
                                       <Label htmlFor="water grams" className="text-[16px]">Water (g)</Label>
                                       <Input
                                           id="water grams"
                                           name="water_grams"
                                           type="number"
                                           step="0.1"
                                           value={formData.water_grams}
                                           onChange={handleChange}
                                           onBlur={handleBlur}
                                           placeholder="250.0"
                                           className={inputStyle}
                                       />
                                       {showErrorMessage("water_grams")}
                                   </div>
                               </div>
                           </div>

                           <div className="space-y-4">
                               <h2 className="text-xl font-semibold text-primary pb-2">
                                   Sensory Evaluation
                               </h2>

                               <div className="space-y-4 pt-2">
                                   <div className="flex justify-between items-center">
                                       <Label id="taste-rating-label" className="text-[16px]">Taste Rating</Label>
                                       <span className="text-primary font-bold">{formData.taste_rating}</span>
                                   </div>
                                   <Slider
                                       aria-labelledby="taste-rating-label"
                                       min={-5.0}
                                       max={5.0}
                                       step={0.1}
                                       value={[formData.taste_rating]}
                                       onValueChange={(val) => setFormData(prev => ({ ...prev, taste_rating: val[0] }))}
                                       className="py-4"
                                   />
                                   <div className="flex justify-between text-xs text-muted-foreground">
                                       <span>Too Sour/Under-extracted</span>
                                       <span>Balanced</span>
                                       <span>Too Bitter/Over-extracted</span>
                                   </div>
                               </div>

                               <div className="space-y-1.5 pt-4  border-b border-border pb-8">
                                   <Label htmlFor="testing notes" className="text-[16px]">Testing Notes</Label>
                                   <Textarea
                                       id="testing notes"
                                       className="text-[16px]"
                                       name="testing_notes"
                                       value={formData.testing_notes}
                                       onChange={handleChange}
                                       onBlur={handleBlur}
                                       placeholder="Jasmine aroma, bright acidity, clean finish..."
                                       className="bg-transparent border-primary border-2 resize-none h-24 mt-2"
                                   />
                               </div>
                           </div>

                           <Button type="submit" className="w-full flex gap-2 mt-8 text-[16px]" disabled={isLoading}>
                               {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                               {isLoading ? "Saving Log..." : "Save Brew Log"}
                           </Button>

                       </form>
                   </div>
               </div>

               <div className="hidden md:block md:w-1/3 mt-[125px]">
                   <NewsCard className="mb-10" imageUrl={v60} title={"BREW TIP"} description={NewsDescription}/>
               </div>

           </div>
       </>
    );
}