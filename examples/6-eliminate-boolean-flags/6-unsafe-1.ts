interface AuthState {
    isAuthenticated: boolean;
    isBanned: boolean;
}

function performSecureAction(auth: AuthState): void {
    if (!auth.isAuthenticated) {
        console.warn("You must log in first.");
        return;
    }

    if (auth.isBanned) {
        console.warn("Access denied: this account is banned.");
        return;
    }

    console.log("Performing secure action.");
}
