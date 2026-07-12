/**
 * Error Handling Middleware
 * Catches all unhandled exceptions and formats them into a standard JSON response.
 */
export function errorHandler(err, req, res, next) {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    console.error(`[ERROR] ${statusCode} - ${message}`);
    if (err.stack) {
        console.error(err.stack);
    }

    res.status(statusCode).json({
        success: false,
        status: statusCode,
        message: message
    });
}
