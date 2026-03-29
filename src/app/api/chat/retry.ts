export async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delayMs: number = 1000,
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      if (attempt === maxRetries) throw error;
      // Check for rate limit like errors
      const errorObj = error as { status?: number; message: string };
      const isRateLimit =
        (errorObj.status && errorObj.status >= 429) ||
        errorObj.message.includes("quota") ||
        errorObj.message.includes("limit");
      if (!isRateLimit) throw error;
      const delay = delayMs * Math.pow(2, attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  throw lastError!;
}
