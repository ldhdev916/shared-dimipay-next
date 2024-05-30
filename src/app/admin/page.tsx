import {Box, Button, FormControl, InputLabel, MenuItem, Select, Stack, TextField, Typography} from "@mui/material";
import {adminService} from "@/common/di";
import {getAuthenticatedUser} from "@/presentation/getAuthenticatedUser";
import {DimipayUser} from "@/presentation/component/dimipayUser";
import {PaymentMethodDto} from "@/presentation/model/paymentMethodDto";
import {actionUpdateUser} from "@/presentation/actions";
import {AdminAppUserDto} from "@/presentation/model/adminAppUserDto";

export default async function Admin() {

    const user = await getAuthenticatedUser()

    if (!await adminService().isAdmin()) {
        return <Typography>응 아니야</Typography>
    }

    const [users, paymentMethods] = await Promise.all([
        adminService().getUsers(),
        adminService().getPaymentMethods()
    ])

    return <Stack gap={3} ml={4} mt={4}>
        <Box mb={3}>
            <DimipayUser user={user}/>
        </Box>

        {
            users.map(user => (
                <UserManagement key={user.id} user={user} paymentMethods={paymentMethods}/>
            ))
        }
    </Stack>
}

function UserManagement({user, paymentMethods}: {
    user: AdminAppUserDto,
    paymentMethods: PaymentMethodDto[]
}) {
    return <form action={actionUpdateUser}>
        <Stack gap={1.6}>
            <DimipayUser user={user}/>

            <TextField
                name="remainingBalance"
                type="number"
                label="잔액"
                defaultValue={user.remainingBalance}
                sx={{
                    alignSelf: "flex-start"
                }}
            />

            <FormControl>

                <InputLabel>결제 카드</InputLabel>

                <Select
                    defaultValue={user.paymentId}
                    name="paymentId"
                    sx={{
                        alignSelf: "flex-start"
                    }}
                >

                    {
                        paymentMethods.map(({id, name}) => (
                            <MenuItem key={id} value={id}>{name}</MenuItem>
                        ))
                    }

                </Select>
            </FormControl>

            <Button
                type="submit"
                variant="outlined"
                sx={{
                    alignSelf: "start"
                }}
            >
                업데이트
            </Button>

            <input type="hidden" name="userId" defaultValue={user.id}/>
        </Stack>
    </form>
}