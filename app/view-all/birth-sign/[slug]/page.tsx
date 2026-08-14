"use client";
import React from "react";
import Layout from "@/layout/Layout";
import Image from "next/image";
import Zodiac from "/public/assets/images/zodiac.png";
import Card from "../../../components/common/CardA";
import actressData from "../../../constants/actressData.json";
import { signDetails } from "../../../constants/index";
import { useParams } from "next/navigation";
import AngryEmoji from "/public/assets/svgs/angry-emoji.svg";

export default function Page() {
  const { slug } = useParams();

  const birthSign = signDetails.signBirth.find(
    (item: any) => item.slug === slug
  );

  if (!birthSign) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-screen">
          <h1 className="text-2xl font-bold">Birth sign not found</h1>
        </div>
      </Layout>
    );
  }

  const filteredActressData = actressData.filter(
    (actress: any) => actress.zodiac === birthSign.name
  );

  const getOrdinal = (num: number) => {
    const suffixes = ["th", "st", "nd", "rd"];
    const value = num % 100;
    return `${num}${
      suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0]
    }`;
  };

  let backgroundColor = "#7ADC8F";

  if (["aries", "scorpius", "taurus"].includes(birthSign.name.toLowerCase())) {
    backgroundColor = "#8BC7FF";
  } else if (
    ["cancer", "aquarius", "virgo"].includes(birthSign.name.toLowerCase())
  ) {
    backgroundColor = "#FFC9C9";
  } else if (
    ["gemini", "libra", "sagittarius"].includes(birthSign.name.toLowerCase())
  ) {
    backgroundColor = "#7ADC8F";
  } else if (
    ["capricorus", "pisces", "leo"].includes(birthSign.name.toLowerCase())
  ) {
    backgroundColor = "#FECE85";
  }

  return (
    <Layout>
      <div
        className="pb-8 sm:pb-[60px] pt-28 sm:pt-[140px] border-b border-[#888888]"
        style={{ backgroundColor }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
          <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 xl:gap-[141px]">
            <div className="flex justify-center lg:justify-start">
              <div className="w-[343px] sm:w-[367px] h-[343px] sm:h-[367px] border-2 rounded-[32px] border-[#222222] bg-[#F5F5F5]">
                <div className="pt-[105px] sm:pt-[118px] flex justify-center">
                  <Image src={birthSign.sign} alt={birthSign.name} />
                </div>
              </div>
            </div>
            <div className="sm:pt-5">
              <h2
                className="font-bold text-[32px] sm:text-[46px] sm:leading-[58px] text-[#222222]"
                style={{ fontFamily: "Sora" }}
              >
                {birthSign.name}
              </h2>
              <div className="pt-4 sm:pt-5 grid gap-3 xl:gap-5 max-[530px]:grid-cols-1 grid-cols-2">
                <div className="w-full lg:w-[250px] xl:w-[285px] bg-white p-4 border-r-[3px] border-l border-t border-b-[3px] border-[#222222] rounded-xl">
                  <h5
                    className="text-base font-normal text-[#464646]"
                    style={{ fontFamily: "Sora" }}
                  >
                    Dates
                  </h5>
                  <p
                    className="pt-1 text-xl max-sm:text-base font-semibold text-[#424242]"
                    style={{ fontFamily: "Sora" }}
                  >
                    {birthSign.dates}
                  </p>
                </div>
                <div className="w-full lg:w-[250px] xl:w-[285px] bg-white p-4 border-r-[3px] border-l border-t border-b-[3px] border-[#222222] rounded-xl">
                  <h5
                    className="text-base font-normal text-[#464646]"
                    style={{ fontFamily: "Sora" }}
                  >
                    Element
                  </h5>
                  <p
                    className="pt-1 text-xl max-sm:text-base font-semibold text-[#424242]"
                    style={{ fontFamily: "Sora" }}
                  >
                    {birthSign.element}
                  </p>
                </div>
                <div className="w-full lg:w-[250px] xl:w-[285px] bg-white p-4 border-r-[3px] border-l border-t border-b-[3px] border-[#222222] rounded-xl">
                  <h5
                    className="text-base font-normal text-[#464646]"
                    style={{ fontFamily: "Sora" }}
                  >
                    Sign Ruler
                  </h5>
                  <p
                    className="pt-1 text-xl max-sm:text-base font-semibold text-[#424242]"
                    style={{ fontFamily: "Sora" }}
                  >
                    {birthSign.signRuler}
                  </p>
                </div>
                <div className="w-full lg:w-[250px] xl:w-[285px] bg-white p-4 border-r-[3px] border-l border-t border-b-[3px] border-[#222222] rounded-xl">
                  <h5
                    className="text-base font-normal text-[#464646]"
                    style={{ fontFamily: "Sora" }}
                  >
                    Quality
                  </h5>
                  <p
                    className="pt-1 text-xl max-sm:text-base font-semibold text-[#424242]"
                    style={{ fontFamily: "Sora" }}
                  >
                    {birthSign.quality}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-10 sm:pt-[60px] pb-6 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
        <div>
          <div className="flex gap-3 items-center">
            <div className="w-1 h-9 bg-[#8D7DFF]"></div>
            <h1 className="font-bold text-[32px] leading-[39.2px] text-[#222222]">
              About
            </h1>
          </div>
          <p className="max-w-[932px] pt-6 font-normal text-base sm:text-xl sm:leading-[30px] text-[#424242]">
            {birthSign.aboutDescription}
          </p>
        </div>

        <div className="pt-10 sm:pt-[60px]">
          <div className="flex gap-3 items-center">
            <div className="w-1 h-9 bg-[#8D7DFF]"></div>
            <h1 className="font-bold text-[32px] leading-[39.2px] text-[#222222]">
              Trivia
            </h1>
          </div>
          <p className="max-w-[902px] pt-6 font-normal text-base sm:text-xl sm:leading-[30px] text-[#424242]">
            {birthSign.triviaDescription}
          </p>
        </div>

        <div>
          <div className="pt-10 sm:pt-[60px] flex gap-3 items-center">
            <div className="w-1 h-9 bg-[#8D7DFF]"></div>
            <h1 className="font-bold text-[32px] leading-[39.2px] text-[#222222]">
              FAMOUS {birthSign.name}
            </h1>
          </div>

          {filteredActressData.length > 0 ? (
            <div className="pt-[33px] grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
              {filteredActressData
                .slice(0, 8)
                .map((actress: any, index: any) => {
                  const ordinal = getOrdinal(index + 1);

                  let bgColor;
                  if (index === 0) {
                    bgColor = "#FFB800";
                  } else if (index === 1) {
                    bgColor = "#C5C4C4";
                  } else if (index === 2) {
                    bgColor = "#D3951C";
                  } else {
                    bgColor = "white";
                  }

                  return (
                    <div key={index} className="relative">
                      <Card
                        slug={actress.slug || index}
                        name={actress.name}
                        backgroundColor={actress.backgroundColor}
                        image={actress.image}
                        age={actress.age}
                        profession={actress.profession}
                        zodiac={Zodiac}
                      />
                      <div
                        className="absolute -top-1.5 -right-1.5 size-[50px] flex items-center justify-center font-semibold border border-[#404040] text-base rounded-full"
                        style={{ backgroundColor: bgColor }}
                      >
                        {ordinal}
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="pb-20 text-base absolute text-center left-1/2 transform -translate-x-1/2 pt-16 max-w-xl mx-auto font-semibold">
              <div className="flex justify-center">
                <Image src={AngryEmoji} alt="Angry Emoji" />
              </div>
              No Celebrity Found
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
