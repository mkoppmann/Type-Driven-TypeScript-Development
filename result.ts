export type Result<T, E> =
    { success: true; value: T } | { success: false, error: E };

export function makeSuccess<T>(value: T): Result<T, never> {
    return { success: true, value };
}

export function makeFailure<E>(error: E): Result<never, E> {
    return { success: false, error };
}