import type { Branded } from '../../branded.js';
import { makeFailure, makeSuccess } from "../../result.js";
import type { Result } from "../../result.js";

export type VerificationCode = Branded<string, "VerificationCode">;
export type UnverifiedEmail = Branded<string, "UnverifiedEmail">;

export class VerifiedEmail {
    private constructor(readonly value: string) { }

    static verify(
        email: UnverifiedEmail,
        code: VerificationCode
    ): Result<VerifiedEmail, Error> {
        // Check if given code matches code in database
        return makeSuccess(new VerifiedEmail(email));
    }
}

export type EmailContactInfo =
    | { kind: "Unverified"; value: UnverifiedEmail }
    | { kind: "Verified"; value: VerifiedEmail };

export function newEmailContactInfo(address: string): EmailContactInfo {
    return { kind: "Unverified", value: address as UnverifiedEmail };
}

export function sendAndStoreVerificationCode(
    contact: EmailContactInfo, code: VerificationCode
): void {
    switch (contact.kind) {
        case "Verified": {
            return;
        }

        case "Unverified": {
            // Store verification code in database for address and send mail
            return;
        }

        default: {
            const _exhaustiveCheck: never = contact;
            return _exhaustiveCheck;
        }
    }
}

export function verifyEmailContactInfo(
    contact: EmailContactInfo, code: VerificationCode
): Result<EmailContactInfo, Error> {
    switch (contact.kind) {
        case "Verified": {
            return makeSuccess(contact);
        }

        case "Unverified": {
            const verificationResult = VerifiedEmail.verify(contact.value, code);
            if (verificationResult.success) {
                return makeSuccess({ kind: "Verified", value: verificationResult.value });
            } else {
                return makeFailure(verificationResult.error);
            }
        }

        default: {
            const _exhaustiveCheck: never = contact;
            return _exhaustiveCheck;
        }
    }
}

interface User {
    email: EmailContactInfo;
}

function sendPasswordResetEmail(email: VerifiedEmail): void {
    // Send password reset email
}

function changeEmail(address: string): EmailContactInfo {
    return newEmailContactInfo(address);
}
