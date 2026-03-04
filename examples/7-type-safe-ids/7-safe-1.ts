import type { Branded } from '../../branded.js'

type UserId = Branded<string, "UserId">;
type OrderId = Branded<string, "OrderId">;

const userId = "user123" as UserId;
const orderId = "order123" as OrderId;

function canAccessOrder(userId: UserId, orderId: OrderId): boolean {
    return Math.random() >= 0.5;
}

if (canAccessOrder(userId, orderId)) {
    console.log('Access granted');
}
