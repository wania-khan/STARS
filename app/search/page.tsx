"use client";
import Layout from "@/layout/Layout";
import React, { useEffect, useState, Suspense } from "react";
import SearchIcon from "/public/assets/images/search.png";
import Image from "next/image";
import Link from "next/link";
import actressData from "../constants/actressData.json";
import Zodiac from "/public/assets/images/zodiac.png";
import { useSearchParams } from "next/navigation";
import CloseSvg from "/public/assets/images/close.svg";
import AngryEmoji from "/public/assets/svgs/angry-emoji.svg";

function SearchContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name");

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (name) {
      setSearchQuery(decodeURIComponent(String(name)));
    }
  }, [name]);

  const filteredActresses = actressData.filter((actress) =>
    actress.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="bg-[#FFC1BF] relative min-h-[191px]"></div>
      <div className="flex relative justify-center -mt-10 z-10">
        <div className="relative flex items-center h-12 rounded-full border border-[#5D5D5D] bg-[#f5f5f5] lg:min-w-[590px] min-h-[64px]">
          <Image
            src={SearchIcon}
            alt="search icon"
            className="absolute w-12 cursor-pointer h-12 p-3 rounded-full"
          />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-none pl-10 mb-1 placeholder:text-black text-black focus:outline-none"
            style={{
              background: "none",
            }}
          />
          <div
            className="px-3 cursor-pointer text-black"
            onClick={() => setSearchQuery("")}
          >
            <Image src={CloseSvg} alt="Close Svg" />
          </div>
        </div>
      </div>
      <h1 className="mb-[30px] mt-16 max-w-[1200px] mx-auto border-l-4 border-[#8D7DFF] pl-3 text-[2.125rem] leading-[100%] font-bold uppercase">
        Search Results
      </h1>
      <div className="max-w-[1200px] min-h-[450px] px-4 sm:px-6 lg:px-10 xl:px-0 mx-auto grid max-md:w-full w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
        {filteredActresses.length > 0 ? (
          filteredActresses.map((actress, index) => (
            <Link key={index} href={`/people/${actress.slug}`} passHref>
              <div
                key={index}
                style={{ backgroundColor: actress.backgroundColor }}
                className="relative px-[14px] py-[16px] rounded-[24px] border-2 border-[#5E5E5E] flex flex-col items-start"
              >
                <Image
                  src={actress.image}
                  alt={actress.name}
                  width={251}
                  height={251}
                  className="rounded-[20px] border border-[#404040] mb-[.75rem] object-cover w-full overflow-hidden"
                />
                <h2 className="text-xl sora capitalize font-bold">
                  {actress.name}
                </h2>
                <p className="text-base sora text-[#424242]">
                  {actress.age} . {actress.profession}
                </p>
                <Image
                  src={Zodiac}
                  alt="Zodiac"
                  className="w-6 h-6 absolute right-[18px] bottom-[18px] cursor-pointer"
                />
              </div>
            </Link>
          ))
        ) : (
          <div className="text-base absolute text-center left-1/2 transform -translate-x-1/2 pt-16 max-w-xl mx-auto font-semibold">
            <Image src={AngryEmoji} alt="Angry Emoji"/>
            Sorry, we can&apos;t find any matches.
          </div>
        )}
      </div>
    </>
  );
}

export default function Search() {
  return (
    <Layout>
      <Suspense fallback={<div>Loading...</div>}>
        <SearchContent />
      </Suspense>
    </Layout>
  );
}
