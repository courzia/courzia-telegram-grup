"use client";

import { Iphone15Pro } from "../ui/iphone-15-pro";
import { RainbowButton } from "../ui/rainbow-button";
import { motion } from "motion/react";
import { avatars, LINK, HEADING, SUB_HEADING } from "@/constants";
import Link from "next/link";
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { OrbitingCirclesDemo } from "../orbiting-circles-demo";

export function HeroSection() {
  return (
    <section className="relateve pt-8 px-4 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative text-center max-w-3xl mx-auto mb-10"
      >
        <div className="absolute -right-2 sm:right-0  -top-1 [100px] sm:top-2">
          <Image src="/telegram.png" alt="kdj" width={75} height={40} />
        </div>


        <Badge className="rounded-full mb-4 py-1 border-border" variant="secondary">
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
            {avatars.map((avatar, index) => (
              <Avatar key={index}>
                <AvatarImage src={avatar} alt={"user"} />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <span className="ml-2 text-sm font-medium">
            Joined by <span className="font-semibold">+1,200 others</span>
          </span>
        </Badge>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          {HEADING}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          {SUB_HEADING}
        </p>
      </motion.div>
      <div className="w-full flex justify-center items-center z-100">
        <Link href={LINK} target="_blank">
          <RainbowButton className="z-1000"> join for free</RainbowButton>
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="relative mx-auto max-w-[240px] overflow-visible sm:max-w-[350px] mt-10"
      >
        <div className="absolute  overflow-visible left-1/2 -translate-x-1/2 -top-24 t ] w-[120%] max-w-none px-4 py-2 ">
          <OrbitingCirclesDemo />
        </div>
        <Iphone15Pro
          className="relative z-10"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLDSsABnfVUEvEEYe1-KQUvauOW2bhbTtEfw&s"
        />
      </motion.div>
    </section >
  );
}



