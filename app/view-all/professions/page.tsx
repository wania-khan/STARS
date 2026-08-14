"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Layout from "@/layout/Layout";
import { professionData } from "../../constants/index";

interface Profession {
  title: string;
  icon: string;
  color: string;
}

const copiesPerProfession = 3;

const allProfessions: Profession[] = Array.from(
  { length: copiesPerProfession },
  () => professionData
).flat();

const shuffleArray = (array: Profession[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function Profession() {
  const [professions, setProfessions] = useState<Profession[]>([]);

  useEffect(() => {
    const shuffledProfessions = shuffleArray(allProfessions);
    setProfessions(shuffledProfessions);
  }, []); // Now, no dependencies are required here

  return (
    <Layout>
      <div className="relative bg-[#D4EAFF] h-[260px] xs:h-[240px] w-full overflow-hidden">
        <div className="max-w-[1200px] mx-auto relative h-full">
          <div className="absolute bottom-20 left-0 max-xs:left-2 max-xs:bottom-16">
            <Image
              src="/assets/images/mic-b.png"
              alt="Mic Icon"
              width={38}
              height={36}
              className=" max-xs:w-[28px] max-xs:h-[28px]"
            />
          </div>
          <div className="absolute bottom-8 left-24 max-xs:left-16 max-xs:bottom-4">
            <Image
              src="/assets/images/reel-b.png"
              alt="Reel Icon"
              width={40}
              height={40}
              className=" max-xs:w-[30px] max-xs:h-[30px]"
            />
          </div>
          <div className="absolute top-28 right-52 max-xs:right-32 max-xs:top-24">
            <Image
              src="/assets/images/yt-b.png"
              alt="YouTube Icon"
              width={40}
              height={32}
              className=" max-xs:w-[28px]  max-xs:h-[24px]"
            />
          </div>
          <div className="absolute bottom-10 right-28 max-xs:right-20 max-xs:bottom-6">
            <Image
              src="/assets/images/ins-b.png"
              alt="Instagram Icon"
              width={36}
              height={36}
              className=" max-xs:w-[26px] max-xs:h-[26px]"
            />
          </div>
          <div className="absolute bottom-[100px] right-0 max-xs:right-4 max-xs:bottom-[90px]">
            <Image
              src="/assets/images/tiktok-b.png"
              alt="Tiktok Icon"
              width={28}
              height={38}
              className=" max-xs:w-[24px]  max-xs:h-[32px]"
            />
          </div>
          <div className="absolute top-28 left-56 max-xs:left-28 max-xs:top-24">
            <Image
              src="/assets/images/dumbbell-b.png"
              alt="Dumbbell Icon"
              width={40}
              height={28}
              className="max-xs:w-[32px] max-xs:h-[24px]"
            />
          </div>

          <div className="flex justify-center items-center h-full">
            <h1 className="max-xs:mt-[74px] mt-16 text-[46px] font-bold leading-[56.35px] text-[#222222]">
              PROFESSIONS
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 flex flex-col items-center mt-16">
        <div
          className="grid w-full gap-[100px] max-xl:gap-20 max-lg:gap-14 justify-items-center
            xl:grid-cols-6 
            lg:grid-cols-5
            sm:grid-cols-3 
            grid-cols-2">
          {professions.map((profession, index) => (
            <div key={index} className="flex flex-col items-center justify-center">
              <div
                className="w-[120px] h-[120px] border border-[#B4B4B4] flex items-center justify-center rounded-full"
                style={{ backgroundColor: profession.color }}>
                <Image
                  src={profession.icon}
                  alt={profession.title}
                  width={48}
                  height={48}
                />
              </div>
              <h2 className="text-center text-xl leading-[25.2px] text-[#272727] font-semibold mt-4">
                {profession.title}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
