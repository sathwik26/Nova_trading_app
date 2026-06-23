"use client";

import { Bell, Search } from "lucide-react";
import { usePrivy } from "@privy-io/react-auth";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";


import { Input } from "@/components/ui/input";


export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [search,setSearch]=useState("");
  const {user} = usePrivy();
  const googleAccount: any = user?.linkedAccounts.find(
      (account: any) => account.type === "google_oauth"
  );
  return (
    <header
      className="
      fixed
      top-0
      left-72
      right-0
      z-40
      h-20
      border-b
      border-white/10
      bg-[#09090B]/90
      backdrop-blur-xl
      flex
      items-center
      justify-between
      px-8
      ">

      <div className="relative w-96">

        <Search
          className="absolute left-3 top-3 text-zinc-500"
          size={18}
        />

        <Input
            value={search}
            onChange={(e)=>{
                const value=e.target.value;

                setSearch(value);

                if(pathname==="/markets"){
                    router.replace(`/markets?q=${encodeURIComponent(value)}`);
                }
            }}
            placeholder="Search Solana Tokens..."
            className="pl-10 bg-zinc-900 border-zinc-800"
        />

      </div>

      <div className="flex items-center gap-5">

        <Bell className="text-zinc-300" />

        <div className="flex items-center gap-3">

          <div className="text-right hidden md:block">

              <p className="text-sm font-medium">

                  {googleAccount?.name}

              </p>

              <p className="text-xs text-zinc-500">

                  Connected

              </p>

          </div>

          <Avatar>

              <AvatarFallback>

                  {googleAccount?.name
                      ?.split(" ")
                      .map((word:string) => word[0])
                      .join("") ?? "N"}

              </AvatarFallback>

          </Avatar>

      </div>

      </div>

    </header>
  );
}