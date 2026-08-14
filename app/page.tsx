import Layout from "@/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import actressData from "./constants/actressData.json";
import Arrow from "/public/assets/images/arrow.png";
import Zodiac from "/public/assets/images/zodiac.png";
import CardA from "./components/common/CardA";
import { professionData } from "./constants/index";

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

  const getOrdinal = (num: number) => {
    const suffixes = ["th", "st", "nd", "rd"];
    const value = num % 100;
    return `${num}${
      suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0]
    }`;
  };

  return (
    <Layout>
      <main className="flex  gap-0 flex-col items-start pt-0">
        <div className="max-sm:mb-6 mb-[30px] max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-0 mx-auto mt-[120px] flex items-center justify-between w-full">
          <h1 className="border-l-4 border-[#8D7DFF] pl-3  text-[2.125rem] leading-[100%] font-bold  uppercase">
            Today&apos;s Birthday
          </h1>
          <Link href="/view-all/birthday-today" passHref>
            <button className="max-sm:hidden uppercase flex px-4 py-2 text-base font-semibold text-[#8D7DFF] rounded">
              View All <Image src={Arrow} width={24} height={24} alt="Arrow" />
            </button>
          </Link>
        </div>

        <div className="max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-0 mx-auto grid max-md:w-full w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
          {todayBirthdays.length > 0
            ? todayBirthdays.map((actress: any, index: any) => (
                <CardA
                  key={index}
                  slug={actress.slug || index}
                  name={actress.name}
                  backgroundColor={actress.backgroundColor}
                  image={actress.image}
                  age={actress.age}
                  profession={actress.profession}
                  zodiac={Zodiac}
                />
              ))
            : actressData.slice(0, 8).map((actress: any, index: any) => (
                <>
                  <CardA
                    key={index}
                    slug={actress.slug || index}
                    name={actress.name}
                    backgroundColor={actress.backgroundColor}
                    image={actress.image}
                    age={actress.age}
                    profession={actress.profession}
                    zodiac={Zodiac}
                  />
                </>
              ))}
          <Link className="flex justify-center" href="/view-all" passHref>
            <button className="uppercase flex px-4 py-2 text-base font-semibold text-[#8D7DFF] rounded sm:hidden">
              View All <Image src={Arrow} width={24} height={24} alt="Arrow" />
            </button>
          </Link>
        </div>
        <div className="flex flex-col pb-14 w-screen bg-[#f5f5f5] border-[#888888] mt-16">
          <div className="border-[#888888] pt-16 border-t">
            <div className="max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-0 mx-auto ">
              <div className="flex max-w-[1200px] mb-[45px] mx-auto items-center max-md:items-start justify-between w-full">
                <h1 className="border-l-4 border-[#8D7DFF] pl-3 md:text-[2.125rem] leading-[100%] font-bold">
                  Trending
                </h1>
                <Link href="/view-all/trending" passHref>
                  <button className="max-sm:hidden uppercase flex px-4 py-2 text-base font-semibold text-[#8D7DFF] rounded">
                    View All{" "}
                    <Image src={Arrow} width={24} height={24} alt="Arrow" />
                  </button>
                </Link>
              </div>
              <div className="trending-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                {trendingActresses.map((actress, index) => {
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
                    <div
                      key={actress.name}
                      className="relative px-2 py-3 rounded-lg flex flex-col items-center"
                    >
                      <Image
                        src={actress.image}
                        alt={actress.name}
                        width={183}
                        height={183}
                        className="rounded-full border-2 border-[#404040] mb-[0.5rem] max-w-full overflow-hidden"
                      />
                      <p
                        className="size-[50px] flex items-center justify-center font-semibold -mt-10 border border-[#404040] mb-[18px] text-base rounded-full"
                        style={{ backgroundColor: bgColor }}
                      >
                        {ordinal}
                      </p>
                      <h3 className="text-[20px] sora text-center xl:whitespace-nowrap leading-[25.2px] font-semibold">
                        {actress.name}
                      </h3>
                    </div>
                  );
                })}
                <Link className="flex justify-center" href="/view-all" passHref>
                  <button className="uppercase flex px-4 py-2 text-base font-semibold text-[#8D7DFF] rounded sm:hidden">
                    View All{" "}
                    <Image src={Arrow} width={24} height={24} alt="Arrow" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="flex flex-col pt-[80px] border-t-2 border-[#888888] w-screen">
        <div className="max-w-[1200px] px-4 sm:px-6 lg:px-10 xl:px-0  mx-auto ">
          <div className="flex mb-[20px]  mx-auto items-center max-md:items-start justify-between w-full">
            <h1 className="border-l-4 border-[#8D7DFF] pl-3 md:text-[2.125rem] leading-[100%] font-bold">
              Professions
            </h1>
            <Link href="/view-all/professions" passHref>
              <button className="professions-button uppercase flex  py-2 text-base font-semibold text-[#8D7DFF] rounded">
                View All{" "}
                <Image src={Arrow} width={24} height={24} alt="Arrow" />
              </button>
            </Link>
          </div>
          <div className="max-sm:pb-10 grid grid-cols-2 sora sm:grid-cols-3 mt-[30px] md:grid-cols-4 lg:grid-cols-6 max-sm:gap-20 sm:gap-[90px] px-6">
            {professionData.map((profession: any, index: any) => (
              <div
                key={index}
                className="flex flex-col gap-[32px] items-center"
              >
                <div
                  className={`flex justify-center w-[120px] h-[120px] rounded-full border border-[#B4B4B4] `}
                  style={{ background: profession.color }}
                >
                  <div className="flex flex-col justify-center">
                    <Image
                      src={profession.icon}
                      alt="Microphone"
                      width={40}
                      height={32}
                      className="w-max h-max"
                    />
                  </div>
                </div>
                <h2 className="w-max text-xl capitalize font-bold">
                  {profession.title}
                </h2>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
