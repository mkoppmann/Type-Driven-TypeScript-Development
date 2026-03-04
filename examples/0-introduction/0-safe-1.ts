function processUserInput(userInput: string): void {
    console.log(userInput.toUpperCase());
}

const maliciousInput = {
    toUpperCase: () => { console.log("Pwned!"); }
}

// processUserInput(maliciousInput);
