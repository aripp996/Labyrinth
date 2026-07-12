/**
 * Logging Middleware
 * Logs incoming HTTP requests and their performance.
 */
export function requestLogger(req, res, next) {
    const start = Date.now();
    const { method, url } = req;

    res.on('finish', () => {
        const ms = Date.now() - start;
        const statusCode = res.statusCode;
        console.log(`[${new Date().toISOString()}] ${method} ${url} ${statusCode} - ${ms}ms`);
    });

    next();
}
