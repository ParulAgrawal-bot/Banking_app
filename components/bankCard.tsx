import { formatAmount } from '@/lib/utils';
import Link from 'next/link';
import React from 'react'

const BankCard = ({ account, userName, showBalance }: CreditCardProps) => {
  return (
    <div className="flex flex-col">
      {/* The main card wrapper setup as a relative flex container */}
      <Link href="/" className="bank-card relative flex h-[190px] w-full max-w-[325px] justify-between rounded-[20px] border border-white/10 bg-gradient-mesh p-5 text-white shadow-md">
        
        {/* LEFT/TOP SECTION: Balance and Card Title */}
        <div className="bank-card_content flex flex-col justify-between h-full">
          <div>
            <h1 className="text-16 font-semibold text-white">
              {account.name || userName}
            </h1>
            {showBalance && (
              <p className="font-ibm-plex-serif font-black text-xl text-white mt-1">
                {formatAmount(account.currentBalance)}
              </p>
            )}
          </div>

          {/* Bottom Row of the Left Section: Cardholder Name & Expiry */}
          <div className="flex gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-normal text-white/70 uppercase tracking-wider">Card Holder</span>
              <h2 className="text-14 font-semibold text-white truncate max-w-[120px]">
                {userName}
              </h2>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-normal text-white/70 uppercase tracking-wider">Expires</span>
              <h2 className="text-14 font-semibold text-white">
                12/29
              </h2>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION: Chip, Wireless Icon, and Card Number */}
        <article className="flex flex-col items-end justify-between h-full">
          {/* Top Right: EMV Chip & Contactless Icons Placeholder */}
          <div className="flex flex-col items-end gap-2">
            {/* You can replace these divs with your actual <Image /> components later */}
            <div className="w-9 h-7 bg-amber-400/80 rounded-md opacity-80 shadow-inner" aria-hidden="true" /> {/* Chip */}
            <div className="text-white/60 text-xs tracking-widest font-mono">📡</div> {/* Contactless Icon */}
          </div>

          {/* Bottom Right: Masked Card Digits */}
          <div className="flex flex-col items-end">
            <p className="text-14 font-semibold tracking-widest font-mono text-white">
              <span className="text-xs opacity-70">●●●● ●●●● ●●●●</span> 4321
            </p>
            <span className="text-[10px] font-bold italic tracking-wide text-white/80 uppercase mt-0.5">
              VISA
            </span>
          </div>
        </article>

      </Link>
    </div>
  );
};

export default BankCard;