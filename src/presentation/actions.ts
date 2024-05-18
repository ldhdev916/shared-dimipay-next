"use server"

import {createSafeActionClient} from "next-safe-action";
import {auth, signIn} from "@/common/auth";
import {z} from "zod";
import {userService} from "@/common/di";

const authAction = createSafeActionClient({
    async middleware() {
        const session = await auth()

        if (!session) {
            await signIn("dimigoin")
        }
    }
})

export const actionGetRemainingBalance = authAction(z.void(), async () => {
    return userService().getRemainingBalance()
})