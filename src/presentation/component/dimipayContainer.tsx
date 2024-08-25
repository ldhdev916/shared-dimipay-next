import {ReactNode} from "react";
import {Stack, StackProps} from "@mui/material";
import {ColorScheme} from "@/common/colorScheme";

export function DimipayContainer({children, direction, gap}: {
    children: ReactNode,
    direction: StackProps["direction"],
    gap?: StackProps["gap"]
}) {
    return <Stack
        direction={direction}
        alignItems="center"
        gap={gap}
        sx={{
            background: ColorScheme.gray100,
            borderRadius: 2,
            border: `1px solid ${ColorScheme.gray300}`,
            p: 1.9,
        }}
    >
        {children}
    </Stack>
}