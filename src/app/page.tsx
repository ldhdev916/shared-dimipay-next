import {DimipayQR} from "@/presentation/component/dimipayQR";
import {DimipayTemplate} from "@/presentation/component/dimipayTemplate";
import {Box, Link, Stack} from "@mui/material";
import NextLink from "next/link"
import {RemainingBalanceDisplay} from "@/presentation/component/remainingBalanceDisplay";
import {DimipayUser} from "@/presentation/component/dimipayUser";
import {getAuthenticatedUser} from "@/presentation/getAuthenticatedUser";
import {adminService} from "@/common/di";

export default async function Home() {

    const user = await getAuthenticatedUser()

    const isAdmin = await adminService().isAdmin()

    return <>
        <DimipayTemplate>
            <DimipayQR user={user}/>
        </DimipayTemplate>

        <Stack gap={0.4} ml={4} mt={4}>
            <DimipayUser user={user}/>

            <RemainingBalanceDisplay/>

            <Box>
                <Link
                    component={NextLink}
                    href="/transactions"
                    color="secondary"
                >
                    구매 내역 보기
                </Link>
            </Box>

            {
                isAdmin && <Box>
                    <Link
                        component={NextLink}
                        href="/admin"
                        color="error"
                    >
                        관리자 페이지
                    </Link>
                </Box>
            }
        </Stack>
    </>
}