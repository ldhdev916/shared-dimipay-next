"use server"

import {createSafeActionClient} from "next-safe-action";
import {auth, signIn} from "@/common/auth";
import {z} from "zod";
import {adminService, userService} from "@/common/di";
import {zfd} from "zod-form-data";
import {revalidatePath} from "next/cache";

const authAction = createSafeActionClient({
    async middleware() {
        const session = await auth()

        if (!session) {
            await signIn("dimigoin")
        }
    }
})

const adminAction = createSafeActionClient({
    async middleware() {
        if (!await auth() || !await adminService().isAdmin()) {
            await signIn("admin")
        }
    }
})

export const actionGetRemainingBalance = authAction(z.void(), async () => {
    return userService().getRemainingBalance()
})

const updateUserSchema = zfd.formData({
    userId: zfd.text(z.string().min(0)),
    remainingBalance: zfd.numeric(z.number().nonnegative()),
    paymentId: zfd.text(z.string().min(0))
})

export const actionUpdateUser = adminAction(updateUserSchema, async ({userId, paymentId, remainingBalance}) => {
    await adminService().updateUser(userId, {paymentId, remainingBalance})

    revalidatePath("/admin")
})