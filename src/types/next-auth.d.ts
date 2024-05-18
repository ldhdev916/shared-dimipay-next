import {DimigoinProfile} from "dimigoin-provider";

type ScopedDimigoinProfile = Required<Pick<DimigoinProfile, "id" | "name" | "studentId" | "profileUrl">>

declare module "next-auth" {
    interface Session {
        user: ScopedDimigoinProfile
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        profile: ScopedDimigoinProfile
    }
}