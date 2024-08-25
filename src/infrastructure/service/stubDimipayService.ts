import {DimipayService} from "@/application/service/dimipayService";
import {singleton} from "tsyringe";
import {DimipayPaymentMessage, DimipayPaymentMessageType} from "@/application/model/dimipayPaymentMessage";

@singleton()
export class StubDimipayService implements DimipayService {

    startPayment(onMessage: (message: DimipayPaymentMessage) => void): void {

        setTimeout(() => {
            onMessage({
                type: DimipayPaymentMessageType.COMPLETE,
                result: true
            })
        }, 2000)
    }

}