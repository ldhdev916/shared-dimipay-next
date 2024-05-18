import {auth, signIn} from "@/common/auth";
import {serverFetch} from "@/common/serverFetch";

export const GET = auth(async function GET(req) {
    const session = req.auth

    if (!session) {
        await signIn("dimigoin")
    }

    return serverFetch("/payment")
})