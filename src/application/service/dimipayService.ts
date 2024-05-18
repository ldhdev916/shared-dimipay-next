import {DimipayPaymentMessage} from "@/application/model/dimipayPaymentMessage";

export interface DimipayService {
    startPayment(onMessage: (message: DimipayPaymentMessage) => void): void
}