import {DimipayService} from "@/application/service/dimipayService";
import {singleton} from "tsyringe";
import {DimipayPaymentMessage} from "@/application/model/dimipayPaymentMessage";

@singleton()
export class SseDimipayService implements DimipayService {
    startPayment(onMessage: (message: DimipayPaymentMessage) => void): void {
        const sse = new EventSource("/api/payment")

        sse.onerror = () => {
            sse.close()
        }

        sse.onmessage = (event) => {
            onMessage(JSON.parse(event.data))
        }

    }

}