import { LINK } from "@/constants";
import Link from "next/link";
import { RainbowButton } from "./ui/rainbow-button";
import { IconBrandTelegram } from "@tabler/icons-react"
import Image from "next/image";

export default function JoinNowButton() {
  return (
    <Link href={LINK} target="_blank">
      <RainbowButton className="z-1000 text-xl rounded-2xl font-bold py-8  px-8 leading-loose  ">
        join group
        <Image
          src="/telegram.png"
          alt="telegram_logo"
          height={42}
          width={42}
        />
      </RainbowButton>
    </Link>
  )
}
