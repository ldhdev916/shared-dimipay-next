import {Button, Stack, TextField, Typography} from "@mui/material";
import {signIn} from "@/common/auth";
import {redirectIfAuthenticated} from "@/presentation/redirectIfAuthenticated";

export default async function AppleLogin() {

    await redirectIfAuthenticated()

    return <Stack gap={4}>
        <Typography fontSize={28} color="warning.main" fontWeight="bold">
            WARNING THIS IS A LOGIN PAGE ONLY FOR APPLE APP TESTING PURPOSE
        </Typography>

        <form
            action={async (formData) => {
                "use server"

                await signIn("credentials", formData)
            }}
        >

            <TextField name="username" label="username"/>

            <TextField name="password" label="password"/>

            <Button type="submit">
                Login
            </Button>
        </form>
    </Stack>
}