import {DimipayTransaction} from "@/application/model/dimipayTransaction";

export interface UserService {
    login(id: string, studentId: string, name: string): Promise<void>

    getRemainingBalance(): Promise<number>

    getTransactions(): Promise<DimipayTransaction[]>
}