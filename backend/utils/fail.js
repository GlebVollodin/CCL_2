
/*
    Base custom error class that extends the built-in Node.js Error class.
    This allows you to standardize how all errors look across your application.
 */

class AppError extends Error {
    constructor(statusCode, message) {
        super(Array.isArray(message) ? message.join(', ') : message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

class ValidationError extends AppError {
    constructor(message="validation error") {
        super(400, message);
        this.isOperational = true;
    }
}

class InvalidCredentials extends AppError {
    constructor(message="invalid credentials") {
        super(401, message);
        this.isOperational = true;
    }
}

class InvalidPermision extends AppError {
    constructor(message="forbidden") {
        super(403, message);
        this.isOperational = true;
    }
}

class NotFound extends AppError {
    constructor(message="not found") {
        super(404, message);
        this.isOperational = true;
    }
}

// const fail = (statusCode, message) => {
//     return new AppError(statusCode, message);
// };

export {
    // fail,
    AppError,
    ValidationError,
    InvalidCredentials,
    InvalidPermision,
    NotFound
};
