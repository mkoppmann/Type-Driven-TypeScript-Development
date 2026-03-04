import { z } from "zod";

const userInputSchema = z.string();

function processUserInput(rawInput: unknown): void {
    const userInput = userInputSchema.parse(rawInput);
    console.log(userInput.toUpperCase());
}
