import NextAuth from "next-auth";
import {ScopedDimigoinProfile} from "@/types/next-auth";
import {userService} from "@/common/di";
import Dimigoin from "dimigoin-provider";
import Credentials from "next-auth/providers/credentials"
import {z} from "zod";

const credentialsSchema = z.object({
    username: z.string().min(1),
    password: z.string().min(1)
})

const appTestUsername = process.env.APP_TEST_USERNAME
const appTestPassword = process.env.APP_TEST_PASSWORD

const stubUsername = "apptest"

export const {handlers, auth, signIn} = NextAuth({
    providers: [
        Dimigoin,
        Credentials({
            async authorize(credentials) {
                try {

                    const {username, password} = credentialsSchema.parse(credentials)

                    if (username != appTestUsername && password != appTestPassword) {
                        return null
                    }

                    return {
                        name: stubUsername
                    }
                } catch (e) {
                    return null
                }
            }
        })
    ],
    pages: {
        signIn: "/login"
    },
    callbacks: {
        async signIn({profile, credentials}) {
            if (profile) {
                try {
                    await userService().login(profile as ScopedDimigoinProfile)

                    return true
                } catch (e) {
                    return false
                }
            }

            return !!credentials
        },
        async jwt({token, profile}) {
            if (profile) {
                return {
                    ...token,
                    profile: profile as ScopedDimigoinProfile
                }
            } else if (token.name == stubUsername) {
                return {
                    ...token,
                    profile: await userService().getAppTestUser()
                }
            }

            return token
        },
        session({session, token}) {

            Object.assign(session.user, token.profile)

            return session
        }
    }
})