export enum DimipayPaymentMessageType {
    PING = -1,
    PAYMENT_TOKEN,
    BLOCKED,
    IN_USE,
    COMPLETE
}

export type DimipayPaymentMessage = Readonly<
    {
        type: DimipayPaymentMessageType.PING
    }
    |
    {
        type: DimipayPaymentMessageType.PAYMENT_TOKEN,
        token: string
    }
    |
    {
        type: DimipayPaymentMessageType.BLOCKED
    }
    |
    {
        type: DimipayPaymentMessageType.IN_USE,
        studentId: string,
        name: string
    }
    |
    {
        type: DimipayPaymentMessageType.COMPLETE,
        result: boolean
    }
>