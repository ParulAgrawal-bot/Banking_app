import React from 'react'
import HeaderBox from "@/components/headerBox"
import TotalBalance from '@/components/totalBalance';
import RightSidebar from '@/components/rightSidebar';
import { getLoggedInUser } from '@/lib/actions/user.actions';
import { redirect } from 'next/navigation';

const Home = async () => {
  const loggedIn = await getLoggedInUser();

  if (!loggedIn) {
    redirect("/sign-in");
  }

  return (
      <section className="home">
        <div className="home-content">
          <header className="home-header">
            <HeaderBox
            type = "greeting"
            title = "Welcome"
            user = {loggedIn?.firstName || "Guest"}
            subtext = "Access Your account and transaction efficiently"
            />
            <TotalBalance
            accounts = {[]}
            totalBanks = {1}
            totalCurrentBalance = {1250}
            />
          </header>
          RECENT TRANSACTIONS
        </div>
         <RightSidebar
         user = {loggedIn}
         transactions = {[]}
         banks = {[{},{}]}
         />
      </section>
  )
}

export default Home
