import {auth, signIn} from "@/common/auth";

export async function getAuthenticatedUser() {
    const session = await auth()

    if (!session) {
        await signIn()
    }

    return session!.user
}