import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function useGlobalShortcuts() {
    const navigate = useNavigate();

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)) {
                return;
            }
            console.log(event.altKey)
            if (event.altKey && event.key.toLowerCase() === 'h') {
                event.preventDefault();
                navigate('/');
            }

            if (event.altKey && event.key.toLowerCase() === 'b') {
                event.preventDefault();
                navigate('/add-brew-log');
            }

            if (event.altKey && event.key.toLowerCase() === 'p') {
                event.preventDefault();
                navigate('/user');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [navigate]);
}