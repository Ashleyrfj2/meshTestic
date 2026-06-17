export function PromiseTimeout(timeoutMs = 10000) {
    return new Promise((resolve) => setTimeout(resolve, timeoutMs));
}
