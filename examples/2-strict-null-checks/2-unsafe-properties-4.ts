interface UserDefaults {
    // The absence of a value represents 'system'
    colorThemeOverride?: "dark" | "light";
}

const def: UserDefaults = { colorThemeOverride: undefined };
