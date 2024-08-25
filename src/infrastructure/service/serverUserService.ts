import {UserService} from "@/application/service/userService";
import {singleton} from "tsyringe";
import {serverFetch} from "@/common/serverFetch";
import {DimipayTransaction} from "@/application/model/dimipayTransaction";
import {ReplaceDayjsWithString} from "@/common/types";
import dayjs from "dayjs";
import {ScopedDimigoinProfile} from "@/types/next-auth";
import {USER_ID_HEADER} from "@/common/consts";
import {PaymentMethodDto} from "@/presentation/model/paymentMethodDto";

@singleton()
export class ServerUserService implements UserService {

    async login(profile: ScopedDimigoinProfile): Promise<void> {
        const response = await serverFetch("/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profile)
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

    async getPaymentMethod(): Promise<PaymentMethodDto> {
        const response = await serverFetch("/method", {
            cache: "no-store"
        })

        return response.json()
    }

    async getAppTestUser(): Promise<ScopedDimigoinProfile> {

        const headers = new Headers()
        headers.set(USER_ID_HEADER, "")

        const response = await serverFetch("/apptest", {
            cache: "no-store",
            headers
        })

        return await response.json()
    }
}