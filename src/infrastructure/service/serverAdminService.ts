import {AdminService} from "@/application/service/adminService";
import {singleton} from "tsyringe";
import {UserUpdateDto} from "@/presentation/model/userUpdateDto";
import {serverFetch} from "@/common/serverFetch";
import {PaymentMethodDto} from "@/presentation/model/paymentMethodDto";
import {AdminAppUserDto} from "@/presentation/model/adminAppUserDto";

@singleton()
export class ServerAdminService implements AdminService {
    async getUsers(): Promise<AdminAppUserDto[]> {
        const response = await serverFetch("/admin/users", {
            cache: "no-store"
        })

        return response.json()
    }

    async isAdmin(): Promise<boolean> {
        const response = await serverFetch("/admin/check", {
            cache: "no-store"
        })

        return response.json()
    }

    async updateUser(userId: string, dto: UserUpdateDto): Promise<void> {
        await serverFetch(`/admin/users/${userId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dto)
        })
    }

    async getPaymentMethods(): Promise<PaymentMethodDto[]> {
        const response = await serverFetch("/admin/methods", {
            next: {
                revalidate: 60 * 60 * 24
            }
        })

        return response.json()
    }
}