import {useRef, useState, createContext, useContext, useCallback } from "react";
import {CircleCheck, Info} from "lucide-react";

const createToastContext = createContext();

/*
TODO:eleborating with useRef hook, how is help with overloading
 */

export default function ToastProvider({ children} ) {
    const [toasts, setToast] = useState([]);

    const toastsRef = useRef([]);

    // addToast is a call back function which will be used in different components to pass responce messages
    const addToast = useCallback((message, type) => {
        const id = Date.now();

        const DublicateId = toastsRef.current.some((toast) => toast.message === message);
        if (DublicateId) {
            console.error(DublicateId);
        }
        const newToast = { id, message, type };

        toastsRef.current = [...toastsRef.current, newToast];
        setToast([...toastsRef.current])

        setTimeout(() => {
            toastsRef.current = toastsRef.current.filter((toast) =>
                toast.id !== id);
            setToast([...toastsRef.current]);
            }, 9000);
    })
    return (
        <createToastContext.Provider value={{ addToast }} >
            {/*ToastProvider cover <App />-(child comp) thats allows provide access to context*/}
            {children}
            <div className="fixed top-[15%] left-1/2 -translate-x-1/2 text-center z-[100]">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`rounded-none flex justify-center gap-2 pointer-events-auto min-w-[300px] max-w-[400px] w-max text-center px-6 py-4 rounded-md shadow-lg transition-all duration-300 animate-in fade-in zoom-in-95 ${toast.type === 'error' ? 'bg-destructive-soft text-destructive' : 'bg-primary text-primary-foreground'}`}
                    >
                        {toast.type === 'error' ? <Info /> : <CircleCheck />}
                        <span>{toast.message}</span>
                    </div>
                    ))}
            </div>
        </createToastContext.Provider>
    )
}

export const useToast = () => useContext(createToastContext);