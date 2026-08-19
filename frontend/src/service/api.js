const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// export const getAssetUrl = (url) => {
//     if (!url) return "";
//     if (url.startsWith("http://") || url.startsWith("https://")) return url;
//     return `${API_URL.replace('/api', '')}${url}`;
// };

const getStatusFallbackMessage = (status) => {
    if (status === 400) return "Some information looks invalid. Please check the form and try again.";
    if (status === 401) return "Credentials are wrong. Please log in again.";
    if (status === 403) {
        localStorage.removeItem('token');
        window.location.href = "/login";
        return "Your session has expired!";
    }
    if (status === 404) return "We could not find what you were looking for.";
    if (status === 409) return "This email or user already exists in the system.";
    if (status >= 500) return "The server had trouble handling that request. Please try again in a moment.";

    return "API request failed. Please try again.";
};

const apiFetch = async (...args) => {
    try {
        return await fetch(...args);
    } catch {
        throw new Error("Could not reach the server. Please check your connection and try again.");
    }
};

const handleResponse = async (response) => {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const validationErrors = Array.isArray(errorData.errors)
            ? errorData.errors
                .map((error) =>
                    typeof error === "string" ? error : error.message || error.msg || JSON.stringify(error),
                )
                .join("\n")
            : "";

        throw new Error(
            validationErrors ||
            getStatusFallbackMessage(response.status) ||
            errorData.error ||
            errorData.message
        );
    }

    if (response.status === 204) return null;

    return await response.json().catch(() => null);
};

export const login = async (email, password) => {
    const response = await apiFetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });
    return handleResponse(response);
};

export const register = async (name, nick_name, email, password) => {
    const response = await apiFetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },

        body: JSON.stringify({ name, nick_name, email, password_hash: password }),
    });
    return handleResponse(response);
};


export const getAllUsers = async () => {
    const response = await apiFetch(`${API_URL}/users`, {
        method: "GET",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    return handleResponse(response);
};

export const getUserById = async (id) => {
    const response = await apiFetch(`${API_URL}/users/${id}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    return handleResponse(response);
};

export const createUser = async (userData) => {
    const response = await apiFetch(`${API_URL}/users/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(userData),
    });
    return handleResponse(response);
};

export const updateUserProfile = async (userData) => {

    console.log(userData)
    // const formatData = {...userData}

    const response = await apiFetch(`${API_URL}/users/`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(userData),
    });
    return handleResponse(response);
};

export const uploadUserAvatar = async (file) => {
    const formData = new FormData();
    formData.append("avatar", file);

    const response = await apiFetch(`${API_URL}/users/avatar`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
    });
    return handleResponse(response);
};

export const softDeleteUser = async () => {
    const response = await apiFetch(`${API_URL}/users/delete/`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    return handleResponse(response);
};

export const deleteUser = async (id) => {
    const response = await apiFetch(`${API_URL}/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    return handleResponse(response);
};


// Methods
export const allMethodsBrewing = async () => {
    const response = await apiFetch(`${API_URL}/methods`, {
        method: "GET",
        headers: {
            contentType: "application/json",
            authorization: `Bearer ${localStorage.getItem("token")}`,
        }
    })

    console.log(response);

    return handleResponse(response);
}

export const MethodBrewing = async (id) => {
    const response = await apiFetch(`${API_URL}/methods/${id}`, {
        method: "GET",
        headers: {
            contentType: "application/json",
            authorization: `Bearer ${localStorage.getItem("token")}`,
        }
    })

    console.log(response);

    return handleResponse(response);
}

export const MethodsDescription = async () => {
    const response = await apiFetch(`${API_URL}/methods/descriptions`, {
        method: "GET",
        headers: {
            contentType: "application/json",
            authorization: `Bearer ${localStorage.getItem("token")}`,
        }
    })

    console.log(response);

    return handleResponse(response);
}

export const MethodDescription = async (id) => {
    const response = await apiFetch(`${API_URL}/methods/descriptions/${id}`, {
        method: "GET",
        headers: {
            contentType: "application/json",
            authorization: `Bearer ${localStorage.getItem("token")}`,
        }
    })

    console.log(response);

    return handleResponse(response);
}

// Brewing logs
export const addNewBrewLog = async (data) => {

    const formatData = {
        ...data ,
        temperature: parseFloat(data.temperature),
        dose: parseFloat(data.dose),
        water_grams: parseFloat(data.water_grams),
        teste_rating: parseFloat(data.taste_rating)
    }

    console.log(formatData);

    const response = await apiFetch(`${API_URL}/brew-logs/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(formatData)
    });
    return handleResponse(response);
}

export const userBrewLogs = async () => {
    const response = await apiFetch(`${API_URL}/brew-logs`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        }
    });
    return handleResponse(response);
}

export const BrewLogById = async (id) => {
    const response = await apiFetch(`${API_URL}/brew-logs/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        }
    });
    return handleResponse(response);
}

export const deleteBrewLog = async (id) => {
    const response = await apiFetch(`${API_URL}/brew-logs/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    return handleResponse(response);
};