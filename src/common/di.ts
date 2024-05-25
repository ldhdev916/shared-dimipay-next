import "reflect-metadata"
import {UserService} from "@/application/service/userService";
import {container} from "tsyringe";
import {DimipayService} from "@/application/service/dimipayService";
import {SseDimipayService} from "@/infrastructure/service/sseDimipayService";
import {ServerUserService} from "@/infrastructure/service/serverUserService";

export const userService = () => container.resolve<UserService>(ServerUserService)

export const dimipayService = () => container.resolve<DimipayService>(SseDimipayService)