import {Dayjs} from "dayjs";

export type DimipayTransaction = Readonly<{
    createdAt: Dayjs,
    totalAmount: number,
    products: string[]
}>