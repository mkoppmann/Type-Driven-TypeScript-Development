function processUserInput(userInput: unknown): void {
    if (typeof userInput !== "string") {
        throw new TypeError("Expected a string.");
    }

    console.log(userInput.toUpperCase());
}
