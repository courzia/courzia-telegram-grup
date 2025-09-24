"use client";

import { socials } from "@/constants";
import Link from "next/link";

export function FooterSection() {
  return (
    <section
      id="contact"
      className="flex flex-col justify-between py-10 bg-black lg:px-20 rounded-t-3xl"
    >
      <div className="flex flex-col md:flex-row px-10 lg:px-24 font-light text-white uppercase lg:text-[32px] text-[26px] leading-none gap-10">

        {/* Contact + Socials */}
        <div className="flex flex-col w-full gap-10">
          {/* Email */}
          <div>
            <h2 className="text-lg font-medium tracking-wide">E-mail</h2>
            <div className="w-full h-px my-2 bg-white/30" />
            <p className="text-base md:text-xl lg:text-2xl tracking-wider lowercase text-white/90">
              email@courzia.com
            </p>
          </div>

          {/* Social Media */}
          <div>
            <h2 className="text-lg font-medium tracking-wide">Social Media</h2>
            <div className="w-full h-px my-2 bg-white/30" />
            <div className="flex flex-wrap gap-3">
              {socials.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm md:text-base text-white/80 hover:text-white transition-colors"
                >
                  {"{ "}
                  {social.name}
                  {" }"}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

