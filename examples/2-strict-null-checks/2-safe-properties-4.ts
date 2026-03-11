interface UserDefaults {
    // The absence of a value represents 'system'
    colorThemeOverride?: "dark" | "light" | undefined;
}

const def: UserDefaults = { colorThemeOverride: undefined };
