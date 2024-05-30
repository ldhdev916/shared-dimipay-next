import {UserUpdateDto} from "@/presentation/model/userUpdateDto";
import {PaymentMethodDto} from "@/presentation/model/paymentMethodDto";
import {AdminAppUserDto} from "@/presentation/model/adminAppUserDto";

export interface AdminService {
    isAdmin(): Promise<boolean>

    getUsers(): Promise<AdminAppUserDto[]>

    updateUser(userId: string, dto: UserUpdateDto): Promise<void>

    getPaymentMethods(): Promise<PaymentMethodDto[]>
}