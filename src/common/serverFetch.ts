import returnFetch from "return-fetch";
import {auth} from "@/common/auth";
import {USER_ID_HEADER} from "@/common/consts";

export const serverFetch = returnFetch({
    baseUrl: process.env.SERVER_URL,
    interceptors: {
        async request(args) {

            const init = args[1] || {}
            const headers = new Headers(init.headers)

            if (!headers.has(USER_ID_HEADER)) {
                const session = await auth()

                if (session) {
                    headers.set(USER_ID_HEADER, session.user.id)

                    init.headers = headers

                    args[1] = init
                }
            }

            return args
        }
    }
})