class AppError extends Error {
    constructor(statusCode, message) {
        super(Array.isArray(message) ? message.join(', ') : message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

const fail = (statusCode, message) => {
    return new AppError(statusCode, message);
};

export { fail, AppError };
