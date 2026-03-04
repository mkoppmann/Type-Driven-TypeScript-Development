import type { Branded } from '../../branded.js'

type Age = Branded<number, "Age">;

function createAge(input: number): Age | undefined {
    if (input < 0 || input > 150 || !Number.isInteger(input)) {
        return undefined;
    }

    return input as Age;
}

function getBirthYear(age: Age) {
    return new Date().getFullYear() - age;
}

const foo = createAge(10);

if (foo !== undefined) {
    console.log(`Test ${getBirthYear(foo)}`);
}
