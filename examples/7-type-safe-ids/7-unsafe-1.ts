function canAccessOrder(userId: string, orderId: string): boolean {
    return Math.random() >= 0.5;
}

const userId = "user123";
const orderId = "order123";

if (canAccessOrder(orderId, userId)) {
    console.log('Access granted');
}
