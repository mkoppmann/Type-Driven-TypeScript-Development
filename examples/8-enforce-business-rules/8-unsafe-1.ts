interface User {
    email: string;
    isVerified: boolean;
}

export function newEmailContactInfo(address: string): User {
    return { email: address, isVerified: false };
}

export function sendAndStoreVerificationCode(
    user: User, code: string
): void {
    if (user.isVerified) {
        return;
    }

    // Store verification code in database for user.email and send mail
}

export function verifyEmailContactInfo(
    user: User, code: string
): User {
    if (user.isVerified) {
        return user;
    }

    // Check if given code matches code in database
    return { ...user, isVerified: true };
}

function sendPasswordResetEmail(email: string): void {
    // Send password reset email
}

function changeEmail(address: string): User {
    return newEmailContactInfo(address);
}
