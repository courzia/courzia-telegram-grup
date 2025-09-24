"use client"
import { cn } from "@/lib/utils"
import { motion, useScroll, useMotionValueEvent } from "motion/react"
import { useRef, useState } from "react"
import { Logo } from "./logo"
import NavLinks from "./nav-links"
import Link from "next/link"
import { Button } from "./ui/button"
import { BorderBeam } from "./ui/border-beam"
import { LINK } from "@/constants"
import Image from "next/image"

interface NavbarProps {
  className?: string
}

export const AppNavBar = ({ className }: NavbarProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const [visible, setVisible] = useState<boolean>(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setVisible(true)
    } else {
      setVisible(false)
    }
  })

  return (
    <motion.div ref={ref} className={cn("sticky inset-x-0 top-1 z-40 w-full ", className)}>
      <motion.div
        animate={{
          boxShadow: visible
            ? "0 0 6px rgba(34, 42, 53, 0.04), 0 1px 2px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.03)"
            : "none",
          width: visible ? "50%" : "80%",
          y: visible ? 12 : 12,
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 50,
        }}
        style={{
          minWidth: "350px",
        }}
        className={cn(
          "relative z-[60] mx-auto w-full max-w-7xl flex-row items-center justify-between self-start rounded-md bg-transparent px-3 py-2 lg:flex dark:bg-transparent",
          visible && "bg-white navbar-light dark:bg-[#141311]  navbar-dark",
        )}
      >
        <div className="flex justify-between w-full h-8 items-center">
          {/* Left section: Logo and name */}
          <div className="flex items-center">
            <div className="flex gap-2 items-center">
              <Link href="/">
                <Image
                  src="/logo.png"
                  alt="telegram_logo"
                  height={42}
                  width={42}
                />
              </Link>
              {visible && <div className="h-6 bg-accent w-[4px] rounded-full " />}
              <motion.div
                className="overflow-hidden"
                animate={{
                  width: visible ? 0 : "auto",
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                  duration: 0.3,
                }}
              >
                <motion.div
                  className="whitespace-nowrap font-semibold text-lg flex items-center"
                  animate={{
                    x: visible ? "100%" : "0%",
                    opacity: visible ? 0 : 1,
                  }}
                  transition={{
                    x: {
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    },
                    opacity: {
                      duration: 0.2,
                      delay: visible ? 0 : 0.1,
                    },
                  }}
                >
                  <p className="leading-loose"> COURZIA </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
          <motion.div
            className="flex md:hidden  items-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{
              opacity: visible ? 1 : 0,
              x: visible ? -30 : 0,
              scale: visible ? 1 : 0.9,
            }}
            transition={{
              opacity: {
                duration: 0.3,
                delay: visible ? 0.1 : 0,
              },
              x: {
                type: "spring",
                stiffness: 300,
                damping: 30,
                delay: visible ? 0.05 : 0,
              },
              scale: {
                type: "spring",
                stiffness: 400,
                damping: 25,
                delay: visible ? 0.1 : 0,
              },
            }}
          >

            <Link href={LINK} target="_blank">
              <Button
                variant="outline"
                size={"sm"}
                className="full bg-accent flex items-center justify-center relative  border-none"
              >
                <BorderBeam colorFrom="#51a2ff" colorTo="#51a2ff" />
                Join Now
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icon-tabler-brand-telegram"
                  >

                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4" />
                  </svg>
                </>
              </Button>
            </Link>
          </motion.div>


          <motion.div
            className="flex gap-3 items-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{
              opacity: visible ? 1 : 1,
              x: visible ? -130 : 0,
              scale: visible ? 1 : 0.9,
            }}
            transition={{
              opacity: {
                duration: 0.3,
                delay: visible ? 0.1 : 0,
              },
              x: {
                type: "spring",
                stiffness: 300,
                damping: 30,
                delay: visible ? 0.05 : 0,
              },
              scale: {
                type: "spring",
                stiffness: 400,
                damping: 25,
                delay: visible ? 0.1 : 0,
              },
            }}
          >
            <NavLinks />
          </motion.div>

          {/* Right section: Login button and theme toggle */}
          <div className="flex gap-2 items-center">
            <Link href='/tnc'>
              <div className="text-sm font-semibold px-2 py-1 rounded-md bg-gradient-to-b from-blue-500 to-blue-700 text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset]">
                TnCs
              </div>
            </Link>

            {/* Theme toggle with proper initial state and incoming animation */}
            <motion.div
              className="flex items-center"
              initial={{ opacity: 0, x: 20, scale: 0.8 }}
              animate={{
                opacity: visible ? 1 : 0,
                x: visible ? 0 : 20,
                scale: visible ? 1 : 0.8,
              }}
              transition={{
                opacity: {
                  duration: 0.3,
                  delay: visible ? 0.2 : 0,
                },
                x: {
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                  delay: visible ? 0.15 : 0,
                },
                scale: {
                  type: "spring",
                  stiffness: 400,

                  damping: 25,
                  delay: visible ? 0.2 : 0,
                },
              }}
            >
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div >
  )
}





export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: {
  href?: string;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "dark" | "gradient";
} & (
    | React.ComponentPropsWithoutRef<"a">
    | React.ComponentPropsWithoutRef<"button">
  )) => {
  const baseStyles =
    "px-4 py-2 rounded-md bg-white button bg-white text-black text-sm font-bold relative cursor-pointer hover:-translate-y-0.5 transition duration-200 inline-block text-center";

  const variantStyles = {
    primary:
      "shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    secondary: "bg-transparent shadow-none dark:text-white",
    dark: "bg-black text-white shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]",
    gradient:
      "bg-gradient-to-b from-orange-500 to-orange-700 text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.3)_inset]",

  };

  return (
    <Tag
      href={href || undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Tag>
  );
};
