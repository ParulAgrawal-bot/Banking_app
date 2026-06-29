"use client"
import React from 'react'
import Image from "next/image"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import Link from 'next/link';
import { sidebarLinks } from '@/constants';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import Footer from "@/components/Footer"

const MobileNavBar = ({user}:MobileNavProps ) => {
    const pathname = usePathname()
  return (
    <section className="w-full max-w-66">
      <Sheet>
  <SheetTrigger><Image src = "/icons/hamburger.svg" width={30} height={30} alt = "menu" className="cursor-pointer"/></SheetTrigger>
  <SheetContent side="left">
    <Link href="/" className = "mb-12 cursor-pointer items-center gap-2">
            <Image
            src = "/icons/logo.svg"
            width = {34}
            height = {34}
            className = "size-{24px} max-xl:size-14"
            alt="logo for image"
            />
            <h1 
            className="text-26 font-ibm-plex-serif font-bold text-black-1">
                Bankup
            </h1>
            </Link>
            <div className="mobilenav-sheet">
                <SheetClose asChild>
                    <nav className="flex h-full flex-col gap-6 pt-16 text-white">
                        {sidebarLinks.map((item) =>{
                const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`)
                return(
                    <SheetClose asChild key={item.route}>
                        <Link href={item.route} key={item.label} className={cn('mobilenav-sheet_close w-full',{
                        'bg-bank-gradient':isActive
                    })}>
                        <div className = "relative size-6">
                            <Image src={item.imgURL} alt={item.label} fill
                            className = {cn({
                                'brightness-[3] invert-0':isActive
                            })}/>
                        </div>
                        <p className={cn("text-16 font-semibold text-black-2",{"text-white":isActive})}>{item.label}</p>
                    </Link>
                    </SheetClose>
                )
            })}
            USER
                    </nav>
                </SheetClose>
                <Footer user={user}/>
            </div>
            
  </SheetContent>
</Sheet>
    </section>
  )
}

export default MobileNavBar
