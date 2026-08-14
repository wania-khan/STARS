import Image from "next/image";
import React from "react";
import Layout from "@/layout/Layout";
import StarsAndLines from "/public/assets/images/stars-and-lines.png";
import { signDetails } from "@/app/constants";
import Link from "next/link";

export default function page() {
  return (
    <Layout>
      <div className="relative pt-[155px] pb-10 sm:pb-[60px] border-b border-[#6D6D6D] bg-[#E3DFFF]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
          <div className="absolute max-sm:top-4 sm:-bottom-4 right-[-70px] sm:right-8 w-[202px] h-[202px]">
            <Image src={StarsAndLines} alt="Stars and Lines" />
          </div>

          <h1 className="font-bold text-[46px] text-center text-[#222222]">
            BIRTH SIGNS
          </h1>
        </div>
      </div>

      <div className="max-sm:pb-12 flex justify-center pt-10 sm:pt-20 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
        <div className="grid gap-4 sm:gap-5 lg:gap-7 max-[370px]:grid-cols-1 max-[550px]:grid-cols-2 grid-cols-3 md:grid-cols-3 xl:grid-cols-4">
          {signDetails.signBirth.map((item: any, index: any) => (
            <Link href={`/view-all/birth-sign/${item.slug}`} key={index}>
              <div
                className="flex flex-col justify-between max-[370px]:w-[210px] w-[163px] md:w-[210px] lg:w-[279px] max-[370px]:h-[210px] h-[163px] md:h-[210px] lg:h-[279px] border-2 rounded-3xl border-[#222222] bg-[#F5F5F5] cursor-pointer"
                key={index}
              >
                <div className="h-[100px] lg:h-[160px] pt-7 md:pt-10 xl:pt-16 flex justify-center">
                  <Image src={item.sign} alt="Signs" />
                </div>
                <h5
                  className="pb-5 font-bold text-xl text-center text-[#272727]"
                  style={{ fontFamily: "Sora" }}
                >
                  {item.name}
                </h5>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
