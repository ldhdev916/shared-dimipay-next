"use client"

import {ComponentType, ReactNode, useEffect, useState} from "react";
import {Box, Skeleton, Stack, SvgIconProps, Typography} from "@mui/material";
import {DimipayPaymentMessage, DimipayPaymentMessageType} from "@/application/model/dimipayPaymentMessage";
import QRCode from "react-qr-code"
import {QR_CODE_SIZE} from "@/common/consts";
import {dimipayService} from "@/common/di";
import {Block, Cancel, CheckCircle, CreditCardOff} from "@mui/icons-material";
import {SvgIconOwnProps} from "@mui/material/SvgIcon/SvgIcon";
import {useQueryClient} from "@tanstack/react-query";
import {ScopedDimigoinProfile} from "@/types/next-auth";
import {ColorScheme} from "@/common/colorScheme";

export function DimipayQR({user}: { user: ScopedDimigoinProfile }) {

    const queryClient = useQueryClient()

    const [message, setMessage] = useState<DimipayPaymentMessage>({type: DimipayPaymentMessageType.PING})

    useEffect(() => {
        dimipayService().startPayment(message => {
            if (message.type != DimipayPaymentMessageType.PING) {
                setMessage(message)
            }

            if (message.type == DimipayPaymentMessageType.COMPLETE && message.result) {
                queryClient.invalidateQueries({
                    queryKey: ["remainingBalance"]
                }).then()
            }
        })
    }, [queryClient]);

    switch (message.type) {
        case DimipayPaymentMessageType.PING:
            return <Skeleton
                variant="rounded"
                sx={{
                    width: "100%",
                    aspectRatio: "1.5/1",
                    height: "auto",
                    border: `1px solid ${ColorScheme.gray400}`,
                    bgcolor: ColorScheme.gray300
                }}
            />
        case DimipayPaymentMessageType.PAYMENT_TOKEN:
            return <Stack
                sx={{
                    width: "100%",
                    aspectRatio: "1.5/1",
                    border: `1px solid ${ColorScheme.gray400}`,
                    bgcolor: "white",
                    borderRadius: 2
                }}
                alignItems="center"
                justifyContent="center"
            >
                <QRCode value={message.token} size={QR_CODE_SIZE}/>
            </Stack>
        case DimipayPaymentMessageType.BLOCKED:
            return <StatusMessage
                IconComponent={CreditCardOff}
                color="error"
                title="결제 요청에 실패 했습니다"
                message="남은 잔액을 확인 해주세요"
            />
        case DimipayPaymentMessageType.IN_USE:
            return <StatusMessage
                IconComponent={Block}
                color="error"
                title={message.studentId == user.studentId ? "이전 결제가 아직 진행 중 입니다" : `${message.studentId} ${message.name}님이 사용 중입니다`}
                message={message.studentId == user.studentId ? "몇 초 후 다시 시도 해주세요" : "잠시 후 다시 시도 해주세요"}
            />

        case DimipayPaymentMessageType.COMPLETE:

            if (message.result) {
                return <StatusMessage
                    IconComponent={CheckCircle}
                    color="success"
                    titleColor="success.main"
                    title="결제에 성공 했습니다"
                />
            } else {
                return <StatusMessage
                    IconComponent={Cancel}
                    color="error"
                    title="결제에 실패 했습니다"
                />
            }
    }
}

function StyledIcon({IconComponent, color}: {
    IconComponent: ComponentType<SvgIconProps>,
    color: SvgIconOwnProps["color"]
}) {
    return <IconComponent
        color={color}
        sx={{
            fontSize: 80,
        }}
    />

}

function StatusMessage({icon, IconComponent, color, title, titleColor, message}: {
    icon?: ReactNode,
    IconComponent?: ComponentType<SvgIconProps>,
    color: SvgIconOwnProps["color"],
    title: ReactNode,
    titleColor?: string,
    message?: ReactNode
}) {
    return <Stack alignItems="center">
        <Box mb={1}>
            {
                icon ?? (
                    IconComponent && <StyledIcon IconComponent={IconComponent} color={color}/>
                )
            }
        </Box>

        <Typography fontWeight="bold" fontSize={24} color={titleColor ?? color}>
            {title}
        </Typography>

        {
            message && <Typography fontWeight="600" color="darkgray">
                {message}
            </Typography>
        }
    </Stack>
}