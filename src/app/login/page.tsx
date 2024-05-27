import {Button, Stack, Typography} from "@mui/material";
import Image from "next/image";
import {signIn} from "@/common/auth";
import {AppTestLoginAppLogo} from "@/presentation/component/appTestLoginAppLogo";
import {redirectIfAuthenticated} from "@/presentation/redirectIfAuthenticated";

export default async function Login({searchParams}: { searchParams: { callbackUrl?: string } }) {

    await redirectIfAuthenticated()

    return <Stack alignItems="center" pt={8} gap={4}>
        <AppTestLoginAppLogo/>

        <Typography fontSize={28} fontWeight="bold">
            공유 디미페이
        </Typography>

        <form
            action={async () => {
                "use server"

                await signIn("dimigoin", {
                    redirectTo: searchParams.callbackUrl
                })
            }}
        >
            <Button
                variant="contained"
                color="secondary"
                type="submit"
                startIcon={
                    <Image
                        src="https://dimigo.net/favicon.ico"
                        alt="디미고인 로고"
                        width={32}
                        height={32}
                    />
                }
                sx={{
                    px: 4,
                    py: 1.5
                }}
            >
                <Typography fontSize={18} fontWeight="600">
                    디미고인으로 로그인
                </Typography>
            </Button>
        </form>
    </Stack>
}