import type {Metadata} from "next";
import {ReactNode} from "react";
import ThemeRegistry from "@/presentation/component/themeRegistry";
import {Providers} from "@/presentation/component/providers";
import "@/common/locale"

export const metadata: Metadata = {
    title: "공유 디미페이",
    icons: "/favicon.png"
};

export default function RootLayout({children}: Readonly<{ children: ReactNode; }>) {
    return (
        <html lang="en">
        <body>
        <ThemeRegistry>
            <Providers>
                {children}
            </Providers>
        </ThemeRegistry>
        </body>
        </html>
    );
}
