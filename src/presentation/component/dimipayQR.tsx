"use client"

import {ComponentType, ReactNode, useEffect, useState} from "react";
import {DimipayLoadingSkeleton} from "@/presentation/component/dimipayLoadingSkeleton";
import {Stack, SvgIconProps, Typography} from "@mui/material";
import {DimipayPaymentMessage, DimipayPaymentMessageType} from "@/application/model/dimipayPaymentMessage";
import QRCode from "react-qr-code"
import {QR_CODE_SIZE} from "@/common/consts";
import {dimipayService} from "@/common/di";
import {Block, Cancel, CheckCircle, CreditCardOff, HourglassEmpty} from "@mui/icons-material";
import {SvgIconOwnProps} from "@mui/material/SvgIcon/SvgIcon";
import {useQueryClient} from "@tanstack/react-query";

export function DimipayQR() {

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
    }, []);

    switch (message.type) {
        case DimipayPaymentMessageType.PING:
            return <DimipayLoadingSkeleton/>
        case DimipayPaymentMessageType.QR_CODE:
            return <QRCode value={message.code} size={QR_CODE_SIZE}/>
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
                title={`${message.studentId} ${message.name}님이 사용 중입니다`}
                message="잠시 후 다시 시도 해주세요"
            />

        case DimipayPaymentMessageType.PROCESSING:
            return <StatusMessage
                IconComponent={HourglassEmpty}
                color="primary"
                titleColor="primary.dark"
                title="결제 중입니다"
                message="잠시만 기다려주세요"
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

function StatusMessage({IconComponent, color, title, titleColor, message}: {
    IconComponent: ComponentType<SvgIconProps>,
    color: SvgIconOwnProps["color"],
    title: ReactNode,
    titleColor?: string,
    message?: ReactNode
}) {
    return <Stack alignItems="center">

        <IconComponent
            color={color}
            sx={{
                fontSize: 100,
                mb: 1
            }}
        />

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