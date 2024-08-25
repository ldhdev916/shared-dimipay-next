import {AdminService} from "@/application/service/adminService";
import {singleton} from "tsyringe";
import {PaymentMethodDto} from "@/presentation/model/paymentMethodDto";
import {AdminAppUserDto} from "@/presentation/model/adminAppUserDto";
import {UserUpdateDto} from "@/presentation/model/userUpdateDto";

@singleton()
export class StubAdminService implements AdminService {

    async getPaymentMethods(): Promise<PaymentMethodDto[]> {
        return [
            {
                id: "test",
                name: "토스뱅크",
                cardCode: "Tossbank"
            }
        ]
    }

    async getUsers(): Promise<AdminAppUserDto[]> {
        return []
    }

    async isAdmin(): Promise<boolean> {
        return false
    }

    async updateUser(userId: string, dto: UserUpdateDto): Promise<void> {

    }

}