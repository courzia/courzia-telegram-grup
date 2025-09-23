import { AppNavBar } from "@/components/app-navbar"


export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="">
      <AppNavBar />
      {children}
    </div>
  );
}
