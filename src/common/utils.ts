import bc from "@/../public/card/BC.svg";
import kb from "@/../public/card/Kb.svg";
import hana from "@/../public/card/Hana.svg";
import samsung from "@/../public/card/Samsung.svg";
import shinhan from "@/../public/card/Shinhan.svg";
import hyundai from "@/../public/card/Hyundai.svg";
import lotte from "@/../public/card/Lotte.svg";
import citi from "@/../public/card/Citi.svg";
import nh from "@/../public/card/NH.svg";
import suhyup from "@/../public/card/Suhyup.svg";
import shinhyup from "@/../public/card/Shinhyup.svg";
import woori from "@/../public/card/Woori.svg";
import kjb from "@/../public/card/KJB.svg";
import visa from "@/../public/card/VISA.svg";
import mastercard from "@/../public/card/Mastercard.svg";
import post from "@/../public/card/Post.svg";
import mg from "@/../public/card/MG.svg";
import kdb from "@/../public/card/KDB.svg";
import kakaobank from "@/../public/card/Kakaobank.svg";
import kbank from "@/../public/card/Kbank.svg";
import amex from "@/../public/card/AMEX.svg";
import unionpay from "@/../public/card/Unionpay.svg";
import tossbank from "@/../public/card/Tossbank.svg";
import naverpay from "@/../public/card/Naverpay.svg";
import unknown from "@/../public/card/Unknown.svg";

const cardImages = new Map([
    ['BC', bc],
    ['Kb', kb],
    ['Hana', hana],
    ['Samsung', samsung],
    ['Shinhan', shinhan],
    ['Hyundai', hyundai],
    ['Lotte', lotte],
    ['Citi', citi],
    ['NH', nh],
    ['Suhyup', suhyup],
    ['NACUFOK', shinhyup], // NACUFOK -> Shinhyup
    ['Woori', woori],
    ['KJB', kjb],
    ['VISA', visa],
    ['Mastercard', mastercard],
    ['Post', post],
    ['MG', mg],
    ['KDB', kdb],
    ['Kakaobank', kakaobank],
    ['Kbank', kbank],
    ['AMEX', amex],
    ['Unionpay', unionpay],
    ['Tossbank', tossbank],
    ['Naverpay', naverpay]
])

export function getCardLogo(code: string) {
    return cardImages.get(code) ?? unknown
}