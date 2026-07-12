let backendStatus = null;

export async function isBackendAvailable() {
    if (backendStatus !== null) return backendStatus;

    try {
        // Fast-fail health check with a short timeout to prevent startup lag
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 600);

        const res = await fetch('http://localhost:3000/health', { signal: controller.signal });
        clearTimeout(timeoutId);

        backendStatus = res.ok;
    } catch (error) {
        backendStatus = false;
    }

    return backendStatus;
}
