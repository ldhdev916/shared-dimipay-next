import {auth} from "@/common/auth";
import {redirect} from "next/navigation";

export async function redirectIfAuthenticated() {
    if (await auth()) {
        redirect("/")
    }
}