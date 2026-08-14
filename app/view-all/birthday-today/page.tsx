import React from "react";
import Image from "next/image";
import Layout from "@/layout/Layout";
import Cake from "/public/assets/svgs/cake.svg";
import actressData from "../../constants/actressData.json";
import Link from "next/link";
import Zodiac from "/public/assets/images/zodiac.png";
import CardA from "@/app/components/common/CardA";
import Arrow from "/public/assets/images/arrow.png";

export default function Page() {
  const today = new Date();
  const todayMonth = today.toLocaleString("default", { month: "long" });
  const todayDay = today.getDate();

  const todayBirthdays = actressData.filter((actress) => {
    if (!actress.birth_date) return false;
    const birthDate = new Date(actress.birth_date);
    const birthMonth = birthDate.toLocaleString("default", { month: "long" });
    const birthDay = birthDate.getDate();
    return birthMonth === todayMonth && birthDay === todayDay;
  });

  const trendingActresses = [...actressData]
    .filter((actress) => actress.famous_birthdays_rank !== undefined)
    .sort(
      (a, b) =>
        (a.famous_birthdays_rank || Infinity) -
        (b.famous_birthdays_rank || Infinity)
    )
    .slice(0, 6);

  const calculateAge = (birthDateString: string) => {
    const birthDate = new Date(birthDateString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (
      monthDifference < 0 ||
      (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  return (
    <Layout>
      <div className="relative pt-[150px] pb-10 sm:pb-[57px] border-b border-[#6D6D6D] bg-[#D4E9E1]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
          <div className="w-[168.33px] h-[168.33px] absolute max-sm:top-6 bottom-0 right-[-70px] sm:right-8">
            <Image className="max-sm:h-[130px]" src={Cake} alt="Large Star" />
          </div>

          <h1 className="z-50 font-bold text-[46px] text-center text-[#222222]">
            BIRTHDAY TODAY
          </h1>
        </div>
      </div>

      <div className="relative pt-20 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
        <div className="grid max-md:w-full w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
          {todayBirthdays.length > 0
            ? todayBirthdays.map((actress: any, index: any) => {
                const age = calculateAge(actress.birth_date);
                return (
                  <div key={index} className="relative">
                    <CardA
                      slug={actress.slug || index}
                      name={actress.name}
                      backgroundColor={actress.backgroundColor}
                      image={actress.image}
                      profession={actress.profession}
                      zodiac={Zodiac}
                      age={actress.age}
                    />
                    <div className="absolute top-[2px] left-[2px] w-[112px] h-[50px] rounded-tl-[22px] rounded-br-3xl bg-[#FFB800] flex items-center justify-center font-bold text-base text-[#222222]">
                      {actress.age} y.o.
                    </div>
                  </div>
                );
              })
            : actressData.slice(0, 8).map((actress: any, index: any) => {
                const age = calculateAge(actress.birth_date);
                return (
                  <div key={index} className="relative">
                    <CardA
                      slug={actress.slug || index}
                      name={actress.name}
                      backgroundColor={actress.backgroundColor}
                      image={actress.image}
                      profession={actress.profession}
                      zodiac={Zodiac}
                      age={actress.age}
                    />
                    <div className="absolute top-[2px] left-[2px] w-[112px] h-[50px] rounded-tl-[22px] rounded-br-3xl bg-[#FFB800] flex items-center justify-center font-bold text-base text-[#222222]">
                      {actress.age} y.o.
                    </div>
                  </div>
                );
              })}

          <Link className="flex justify-center" href="/view-all" passHref>
            <button className="uppercase flex px-4 py-2 text-base font-semibold text-[#8D7DFF] rounded sm:hidden">
              View All <Image src={Arrow} width={24} height={24} alt="Arrow" />
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
