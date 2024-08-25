import {Box, Stack, Typography} from "@mui/material";
import {getAuthenticatedUser} from "@/presentation/getAuthenticatedUser";
import {adminService, userService} from "@/common/di";
import logoTitle from "@/../public/logoTitle.svg"
import Image from "next/image";
import {HelpRounded, SupportAgentRounded} from "@mui/icons-material";
import {ColorScheme} from "@/common/colorScheme";
import {ScopedDimigoinProfile} from "@/types/next-auth";
import {DimipayContainer} from "@/presentation/component/dimipayContainer";
import {DimipayArrowForward} from "@/presentation/component/dimipayArrowForward";
import {getCardLogo} from "@/common/utils";
import {DimipayQR} from "@/presentation/component/dimipayQR";

export default async function Home() {

    const user = await getAuthenticatedUser()

    const isAdmin = await adminService().isAdmin()

    return <>
        <Stack m={2} gap={2}>
            <Stack direction="row" alignItems="center">
                <Image src={logoTitle} alt="로고"/>

                <Box flex={1}/>

                <SupportAgentRounded sx={{color: ColorScheme.gray600}}/>

                <Box width={12}/>

                <HelpRounded sx={{color: ColorScheme.gray600}}/>
            </Stack>

            <UserArea user={user}/>

            <PayArea user={user}/>

            <ProductSuggestArea/>
        </Stack>
    </>
}

function UserArea({user}: { user: ScopedDimigoinProfile }) {
    return <DimipayContainer direction="row" gap={1.6}>
        <Image
            src={user.profileUrl}
            alt={user.name}
            width={38}
            height={38}
            style={{
                borderRadius: "50%"
            }}
        />

        <Stack>
            <Typography fontWeight="600" color={ColorScheme.gray900}>
                {user.name}
            </Typography>

            <Typography color={ColorScheme.gray600} fontSize={12}>
                결제 내역, 내 결제 수단 관리
            </Typography>
        </Stack>

        <Box ml="auto">
            <DimipayArrowForward/>
        </Box>
    </DimipayContainer>
}

async function PayArea({user}: { user: ScopedDimigoinProfile }) {

    const paymentMethod = await userService().getPaymentMethod()

    return <DimipayContainer direction="column" gap={2}>
        <Stack alignSelf="start">
            <Typography
                fontWeight="600"
                color={ColorScheme.gray900}
            >
                결제 QR
            </Typography>

            <Typography
                color={ColorScheme.gray600}
                fontSize={12}
            >
                스캐너에 결제 QR을 찍어주세요
            </Typography>
        </Stack>

        <DimipayQR user={user}/>

        <Stack gap={1} direction="row" alignItems="center" width="100%">

            <Image src={getCardLogo(paymentMethod.cardCode)} alt={paymentMethod.cardCode}/>

            <Stack>
                <Typography
                    fontWeight="500"
                    color={ColorScheme.gray800}
                    fontSize={14}
                >
                    {paymentMethod.name}
                </Typography>

                <Typography color={ColorScheme.gray600} fontSize={12}>
                    이 카드로 결제
                </Typography>
            </Stack>

            <Box ml="auto">
                <DimipayArrowForward/>
            </Box>
        </Stack>
    </DimipayContainer>
}

function ProductSuggestArea() {
    return <DimipayContainer direction="row">
        <Typography
            fontWeight="600"
            color={ColorScheme.gray900}
        >
            상품 신청하기
        </Typography>

        <Box ml="auto">
            <DimipayArrowForward/>
        </Box>
    </DimipayContainer>
}