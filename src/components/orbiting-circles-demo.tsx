import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import Image from "next/image";

export function OrbitingCirclesDemo() {
  return (
    <>
      <div className="relative flex -mt-[155px]  h-[500px] w-full flex-col items-center justify-center sm:hidden" >
        <OrbitingCircles className="" iconSize={50} radius={186} reverse speed={0.1}>
          <Image src='/one.png' alt="logo" height={80} width={80} />
          <Image src='/three.png' alt="logo" height={80} width={80} />
          <Image src='/four.png' alt="logo" height={80} width={80} />
          <Image src='/five.png' alt="logo" height={80} width={80} />
          <Image src='/six.png' alt="logo" height={80} width={80} />
        </OrbitingCircles>
        <OrbitingCircles className="" iconSize={50} radius={186} speed={0.1}>
          <Image src='/seven.png' alt="logo" height={80} width={80} />
          <Image src='/eight.png' alt="logo" height={80} width={80} />
          <Image src='/nine.png' alt="logo" height={80} width={80} />
        </OrbitingCircles>
      </div>
      <div className="relative -mt-[100px] sm:flex h-[500px] w-full sm:flex-col items-center justify-center hidden " >
        <OrbitingCircles className="" iconSize={100} radius={245} reverse speed={0.1}>
          <Image src='/one.png' alt="logo" height={80} width={80} />
          <Image src='/three.png' alt="logo" height={80} width={80} />
          <Image src='/four.png' alt="logo" height={80} width={80} />
          <Image src='/five.png' alt="logo" height={80} width={80} />
          <Image src='/six.png' alt="logo" height={80} width={80} />
        </OrbitingCircles>
        <OrbitingCircles className="" iconSize={100} radius={245} speed={0.1}>
          <Image src='/seven.png' alt="logo" height={80} width={80} />
          <Image src='/eight.png' alt="logo" height={80} width={80} />
          <Image src='/nine.png' alt="logo" height={80} width={80} />
        </OrbitingCircles>
      </div>
    </>
  );
}
