import NextAuth from "next-auth";
import {ScopedDimigoinProfile} from "@/types/next-auth";
import {userService} from "@/common/di";
import Dimigoin from "dimigoin-provider";

export const {handlers, auth, signIn} = NextAuth({
    providers: [Dimigoin],
    callbacks: {
        async signIn({profile}) {
            const {id, studentId, name} = profile as ScopedDimigoinProfile

            try {
                await userService().login(id, studentId, name)

                return true
            } catch (e) {
                return false
            }
        },
        jwt({token, profile}) {
            if (profile) {
                return {
                    ...token,
                    profile: profile as ScopedDimigoinProfile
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