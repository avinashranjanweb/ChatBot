type Success<T> = { data: T; error: null };
type Failure = { data: null; error: Error };

export async function tryCatch<T>(promise: Promise<T>): Promise<Success<T> | Failure> {
    const result = await promise.then(
        (data): Success<T> => ({ data, error: null }),
        (err): Failure => ({ data: null, error: err instanceof Error ? err : new Error(String(err)) })
    );
    return result;
}
