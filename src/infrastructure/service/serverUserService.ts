import {UserService} from "@/application/service/userService";
import {singleton} from "tsyringe";
import {serverFetch} from "@/common/serverFetch";
import {DimipayTransaction} from "@/application/model/dimipayTransaction";
import {ReplaceDayjsWithString} from "@/common/types";
import dayjs from "dayjs";

@singleton()
export class ServerUserService implements UserService {

    async login(id: string, studentId: string, name: string): Promise<void> {
        const response = await serverFetch("/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({id, studentId, name})
        })

        if (!response.ok) {
            throw new Error("Login failed")
        }
    }

    async getRemainingBalance(): Promise<number> {
        const response = await serverFetch("/balance", {
            cache: "no-store"
        })

        return await response.json()
    }

    async getTransactions(): Promise<DimipayTransaction[]> {
        const response = await serverFetch("/transactions", {
            cache: "no-store"
        })

        const transactions: ReplaceDayjsWithString<DimipayTransaction>[] = await response.json()

        return transactions.map(transaction => ({
            createdAt: dayjs(transaction.createdAt),
            totalAmount: transaction.totalAmount,
            products: transaction.products
        }))
    }
}