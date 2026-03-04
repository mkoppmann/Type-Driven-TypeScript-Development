type AuthState =
    | { status: "unauthenticated" }
    | { status: "authenticated"; token: string; userId: number }
    | { status: "banned"; reason: string };

function performSecureAction(auth: AuthState): void {
    switch (auth.status) {
        case "unauthenticated":
            console.warn("You must log in first.");
            break;
        case "authenticated":
            console.log(`Performing secure action for user ${auth.userId}`);
            break;
        case "banned":
            console.warn(`Access denied: ${auth.reason}`);
            break;
        default:
            const _exhaustiveCheck: never = auth;
            return _exhaustiveCheck;
    }
}
