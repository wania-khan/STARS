import React from "react";
import Image from "next/image";
import Layout from "@/layout/Layout";
import LargeStar from "/public/assets/svgs/large-star.svg";
import HalfStar from "/public/assets/svgs/half-star.svg";
import actressData from "../../constants/actressData.json";
import Zodiac from "/public/assets/images/zodiac.png";
import AngryEmoji from "/public/assets/svgs/angry-emoji.svg";
import Card from "@/app/components/common/CardA";

const famous_birthdays_rank = "Libra";

export default function Page() {
  const filteredActressData = actressData.filter(
    (actress: any) => actress.zodiac === famous_birthdays_rank
  );

  const getOrdinal = (num: number) => {
    const suffixes = ["th", "st", "nd", "rd"];
    const value = num % 100;
    return `${num}${
      suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0]
    }`;
  };

  return (
    <Layout>
      <div className="relative pt-[150px] pb-10 sm:pb-[57px] border-b border-[#6D6D6D] bg-[#FFF6ED]">
        <div className="max-sm:pb-20 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
          <div className="w-[327px] h-[330px] absolute top-0 right-8 hidden lg:block">
            <Image src={LargeStar} alt="Large Star" />
          </div>

          <div className="absolute top-8 right-0 block lg:hidden">
            <Image src={HalfStar} alt="Large Star" />
          </div>

          <h1 className="font-bold text-[46px] text-center text-[#222222]">
            TRENDING
          </h1>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
        {filteredActressData.length > 0 ? (
          <div className="pt-[80px] grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {filteredActressData.slice(0, 8).map((actress: any, index: any) => {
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
    </Layout>
  );
}
