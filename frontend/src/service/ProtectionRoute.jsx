import { Navigate } from 'react-router-dom';

/*
TODO: create separete utiity file which would provide tocken parcer to return payload data.
 */


export default function ProtectedRoutes({ children }) {
    const token = localStorage.getItem('token');

    console.log(token);

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        console.log(base64);
        const jsonPayload = decodeURIComponent(
            window.atob(base64).split('').map(function (c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join('')
        );

        const payload = JSON.parse(jsonPayload);

        // Checking the token's expiration date (exp)
        if (!payload || (payload.exp && payload.exp * 1000 < Date.now())) {
            localStorage.removeItem('token');
            return <Navigate to="/login" replace />;
        }

    } catch (error) {
        localStorage.removeItem('token');
        return <Navigate to="/login" replace />;
    }

    return children;
}