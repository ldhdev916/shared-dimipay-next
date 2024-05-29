import {Link, Stack, Typography} from "@mui/material";
import {headers} from "next/headers";
import androidLogin from "@/../public/android/login.jpeg"
import iosLogin from "@/../public/ios/login.png"
import androidDimigoin from "@/../public/android/dimigoin.jpeg"
import iosDimigoin from "@/../public/ios/dimigoin.png"
import androidRedirect from "@/../public/android/redirect.jpeg"
import iosRedirect from "@/../public/ios/redirect.png"
import androidAmount from "@/../public/android/amount.jpeg"
import iosAmount from "@/../public/ios/amount.png"
import androidMain from "@/../public/android/main.jpeg"
import iosMain from "@/../public/ios/main.png"
import Image from "next/image";
import {ReactNode} from "react";
import NextLink from "next/link";
import {redirectIfAuthenticated} from "@/presentation/redirectIfAuthenticated";

const IMAGE_WIDTH = 250

export default async function Help() {

    await redirectIfAuthenticated()

    const userAgent = headers().get("user-agent") || ""

    const isIos = /iPhone|iPad|iPod/i.test(userAgent)

    return <Stack p={4} gap={2}>
        <Typography
            fontSize={22}
            fontWeight="bold"
        >
            도움말
        </Typography>

        <Typography
            fontSize={18}
            color="primary.dark"
            fontWeight="600"
        >
            앱을 사용하기 전 읽어 주세요!
        </Typography>

        <DefaultTypography>
            이 앱은 사용자별 잔액 및 거래내역 관리를 위해
            <br/>
            디미고인 로그인이 필요합니다
        </DefaultTypography>

        <Image
            width={IMAGE_WIDTH}
            src={isIos ? iosLogin : androidLogin}
            alt="로그인"
        />

        <DefaultTypography>
            앱에 들어가면 로그인 버튼이 나오는데
            <br/>
            이 버튼을 눌러 로그인을 해주세요
        </DefaultTypography>

        <Image
            width={IMAGE_WIDTH}
            src={isIos ? iosDimigoin : androidDimigoin}
            alt="디미고인"
        />

        <Image
            width={IMAGE_WIDTH}
            src={isIos ? iosRedirect : androidRedirect}
            alt="리다이렉트"
        />

        <DefaultTypography>
            로그인 후 앱을 열겠냐는 버튼이 나오면
            <br/>
            꼭 버튼을 눌러주세요
        </DefaultTypography>

        <DefaultTypography>
            로그인 후 잠깐 기다리면
            <br/>
            메인 페이지로 넘어오게 됩니다
        </DefaultTypography>

        <Image
            width={IMAGE_WIDTH}
            src={isIos ? iosAmount : androidAmount}
            alt="잔액 부족"
        />

        <DefaultTypography>
            처음 앱에 들어오면 저렇게 잔액이 부족하다고 뜰텐데
            <br/>
            조금만 기다리시거나 저에게 디엠을 보내주시면
            <br/>
            제가 이벤트 보상에 맞는 잔액을 추가 해 드릴겁니다
        </DefaultTypography>

        <Image
            width={IMAGE_WIDTH}
            src={isIos ? iosMain : androidMain}
            alt="메인"
        />

        <DefaultTypography>
            정상적으로 잔액이 추가가 되면
            <br/>
            위 사진과 같이 QR코드를 사용할 수 있습니다
        </DefaultTypography>

        <DefaultTypography>
            제 카드로 결제 되는 것이기 때문에
            <br/>
            포스기에 제 이름이 표시됩니다
        </DefaultTypography>

        <DefaultTypography>
            이 페이지는 앱 실행 최초 1회만 표시 됩니다
        </DefaultTypography>

        <Link
            alignSelf="flex-start"
            component={NextLink}
            href="/"
            color="secondary"
        >
            메인 페이지 바로가기
        </Link>
    </Stack>
}

function DefaultTypography({children}: { children: ReactNode }) {
    return <Typography
        fontSize={16}
        fontWeight="500"
    >
        {children}
    </Typography>
}