class UserAge {
    readonly value: number;

    private constructor(value: number) {
        if (value < 0 || value > 150 || !Number.isInteger(value)) {
            throw new Error("Invalid user age");
        }

        this.value = value;
    }

    static create(value: number): UserAge | undefined {
        try {
            return new UserAge(value);
        } catch (err: unknown) {
            return undefined;
        }
    }
}
