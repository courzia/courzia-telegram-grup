"use client";
import { motion } from "motion/react";
import { avatars, HEADING, SUB_HEADING } from "@/constants";
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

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
      <div className="h-[500px] w-[200px] bg-neutral-400 mx-auto" />
      <div className="h-[500px] w-[200px] bg-neutral-400 mx-auto" />
      <div className="h-[500px] w-[200px] bg-neutral-400 mx-auto" />
      <div className="h-[500px] w-[200px] bg-neutral-400 mx-auto" />
    </section>
  );
}

