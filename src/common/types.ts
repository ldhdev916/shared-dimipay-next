import {Dayjs} from "dayjs";

export type ReplaceDayjsWithString<T> = {
    [P in keyof T]: T[P] extends Dayjs
        ? string
        : T[P] extends object
            ? ReplaceDayjsWithString<T[P]>
            : T[P];
}