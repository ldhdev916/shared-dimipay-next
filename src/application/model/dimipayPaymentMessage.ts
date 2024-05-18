export enum DimipayPaymentMessageType {
    PING = -1,
    QR_CODE,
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
        type: DimipayPaymentMessageType.QR_CODE,
        code: string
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