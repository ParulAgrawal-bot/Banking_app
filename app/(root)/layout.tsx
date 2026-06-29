import MobileNavBar from "@/components/mobilenavbar";
import Sidebar from "@/components/sidebar";
import { getLoggedInUser } from "@/lib/actions/user.actions";
import { redirect } from "next/navigation";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const loggedIn = await getLoggedInUser();

  if (!loggedIn) {
    redirect("/sign-in");
  }

  return (
   <main className="flex h-screen w-full font-inter">
    <Sidebar user={loggedIn} />
    <div className="md:hidden">
    <MobileNavBar user={loggedIn} />
    </div>
    {children}
   </main>
  )
}
