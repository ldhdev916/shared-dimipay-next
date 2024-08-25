import {UserService} from "@/application/service/userService";
import {singleton} from "tsyringe";
import {ScopedDimigoinProfile} from "@/types/next-auth";
import {DimipayTransaction} from "@/application/model/dimipayTransaction";
import {PaymentMethodDto} from "@/presentation/model/paymentMethodDto";

@singleton()
export class StubUserService implements UserService {

    async getAppTestUser(): Promise<ScopedDimigoinProfile> {
        return {
            id: "test",
            name: "테스트",
            studentId: "0000",
            profileUrl: "https://dimigo.in/assets/images/unknown.png"
        }
    }

    async getRemainingBalance(): Promise<number> {
        return 500
    }

    async getTransactions(): Promise<DimipayTransaction[]> {
        return []
    }

    async getPaymentMethod(): Promise<PaymentMethodDto> {
        return {
            id: "",
            name: "토스뱅크",
            cardCode: "Tossbank"
        }
    }

    async login(profile: ScopedDimigoinProfile): Promise<void> {
        return
    }

}