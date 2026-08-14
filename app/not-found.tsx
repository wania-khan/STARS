import React from "react";
import Image from "next/image";
import Star from "../public/assets/images/star.svg";
import Link from "next/link";
import Layout from "@/layout/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="max-w-[794px] mx-auto md:px-10 lg:px-0 w-[-webkit-fill-available]">
        <div className="">
          <div className="pt-32 md:pt-[134px] flex flex-wrap justify-center md:justify-between items-center">
            <div className="max-md:pt-10 max-md:px-4 max-md:order-2">
              <h1 className="max-w-[383px] font-bold text-[46px] sm:text-[52px] leading-[56.35px] sm:leading-[63.7px] max-md:text-center text-[#222222]">
                THE PAGE YOU&apos;R LOOKING FOR IS NOT FOUND!
              </h1>
              <Link href="/">
                <button className="max-md:w-full mt-6 md:mt-[60px] px-12 py-5 font-semibold text-xl leading-[25.2px] text-white border rounded-full bg-[#8D7DFF] border-[#222222]">
                  Back to Home
                </button>
              </Link>
            </div>

            <div className="max-md:px-[46px]">
              <div className="max-md:order-1 p-4 w-[283px] h-[362px] border rounded-3xl border-[#5E5E5E]">
                <div className="w-[251px] h-[251px] border rounded-[20px] bg-[#F5F5F5] border-[#5E5E5E]">
                  <div className="pt-11 flex justify-between items-center px-5">
                    <p className="font-bold text-[97px] leading-[118.83px] text-[#222222]">
                      4
                    </p>
                    <Image src={Star} alt="Star Svg" />
                    <p className="font-bold text-[97px] leading-[118.83px] text-[#222222]">
                      4
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="pt-4 font-bold text-xl leading-[25.2px] text-[#272727]">
                    Not Found!!!
                  </h3>
                  <p className="pt-2.5">-- &#9642; -----</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
