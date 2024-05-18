import {getAuthenticatedUser} from "@/presentation/getAuthenticatedUser";
import {Stack, Typography} from "@mui/material";
import Image from "next/image";

export async function DimipayUser() {
    const user = await getAuthenticatedUser()

    return <Stack gap={1} direction="row" alignItems="center">

        <Image
            src={user.profileUrl}
            alt={user.name}
            width={32}
            height={32}
            style={{
                borderRadius: "50%"
            }}
        />

        <Typography
            fontWeight="600"
            fontSize={18}
        >
            {user.studentId} {user.name}
        </Typography>
    </Stack>
}