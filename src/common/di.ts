import "reflect-metadata"
import {UserService} from "@/application/service/userService";
import {container} from "tsyringe";
import {DimipayService} from "@/application/service/dimipayService";
import {SseDimipayService} from "@/infrastructure/service/sseDimipayService";
import {ServerUserService} from "@/infrastructure/service/serverUserService";
import {AdminService} from "@/application/service/adminService";
import {ServerAdminService} from "@/infrastructure/service/serverAdminService";

export const userService = () => container.resolve<UserService>(ServerUserService)

export const dimipayService = () => container.resolve<DimipayService>(SseDimipayService)

export const adminService = () => container.resolve<AdminService>(ServerAdminService)