import {DimipayTransaction} from "@/application/model/dimipayTransaction";
import {ScopedDimigoinProfile} from "@/types/next-auth";
import {PaymentMethodDto} from "@/presentation/model/paymentMethodDto";

export interface UserService {
    login(profile: ScopedDimigoinProfile): Promise<void>

    getRemainingBalance(): Promise<number>

    getTransactions(): Promise<DimipayTransaction[]>

    getPaymentMethod(): Promise<PaymentMethodDto>

    getAppTestUser(): Promise<ScopedDimigoinProfile>
}