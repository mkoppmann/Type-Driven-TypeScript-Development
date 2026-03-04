import { makeFailure, makeSuccess } from "../../result.js";
import type { Result } from "../../result.js";

function safeParseJSON(input: string): Result<unknown, Error> {
    try {
        return makeSuccess(JSON.parse(input));
    } catch (error: unknown) {
        return makeFailure(error as Error);
    }
}

const result = safeParseJSON('{ "foo": "bar" }');

if (result.success) {
    console.log("Parsed object: ", result.value);
} else {
    console.log("Invalid JSON: ", result.error.message);
}
