import {auth, signIn} from "@/common/auth";
import {serverFetch} from "@/common/serverFetch";
import {NextResponse} from "next/server";

export const GET = auth(async function GET(req) {
    const session = req.auth

    if (!session) {
        await signIn("dimigoin")
    }

    const response = await serverFetch("/payment")

    const stream = new ReadableStream({
        async start(controller) {
            const reader = response.body!.getReader()

            req.signal.addEventListener("abort", () => {
                console.log("ABORT")
                reader.cancel()
                controller.close()
            })

            while (true) {
                const {done, value} = await reader.read()
                if (done) break

                controller.enqueue(value)
            }
            controller.close()
        }
    })

    return new NextResponse(stream, {
        headers: response.headers
    })
})