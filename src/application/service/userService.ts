import {DimipayTransaction} from "@/application/model/dimipayTransaction";
import {ScopedDimigoinProfile} from "@/types/next-auth";

export interface UserService {
    login(profile: ScopedDimigoinProfile): Promise<void>

    getRemainingBalance(): Promise<number>

    getTransactions(): Promise<DimipayTransaction[]>

    getAppleTestUser(): Promise<ScopedDimigoinProfile>
}