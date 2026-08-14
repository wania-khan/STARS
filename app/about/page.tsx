import Layout from "@/layout/Layout";
import Image from "next/image";

export default function About() {
  return (
    <Layout>
      <div
        className="w-full max-sm:min-h-[20vh] max-md:min-h-[25vh] max-2xl:min-h-[45.9vh] min-h-[35vh] flex justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/assets/images/ppopstar-pink.png")' }}
      ></div>
      <div className="max-w-[1200px] w-full px-4 md:px-[132px] flex flex-col justify-center mx-auto pb-12">
        <div className="flex flex-col mt-10 md:mt-24">
          <div className="flex gap-3">
            <div
              className="h-full w-1 bg-[#8D7DFF]"
              style={{ height: "auto" }}
            ></div>
            <h1 className="text-[28px] xs:text-[32px] font-bold text-[#222222] flex">
              ABOUT&nbsp;<span className="hidden sm:block">US</span>
            </h1>
          </div>
          <p className="mt-4 text-[#424242] font-normal text-base xs:text-xl xs:leading-[30px]">
            At [Your Website Name], we are passionate about celebrating the
            vibrant and diverse talent of the Philippine entertainment industry.
            Our platform is dedicated to shining a spotlight on the stars who
            shape our culture, from beloved actors and musicians to rising
            influencers and athletes. Whether you&apos;re looking to discover
            trending celebrities or dive deep into the stories behind the
            biggest names in the industry, we&apos;ve got you covered. With a
            user-friendly experience and a commitment to providing up-to-date,
            engaging content, [Your Website Name] is your go-to destination for
            all things related to Philippine stars. Join us in celebrating the
            people who make our world more entertaining, one profile at a time.
          </p>
        </div>

        <div className="flex flex-col mt-8 xs:mt-12">
          <div className="flex gap-3">
            <div
              className="h-full w-1 bg-[#8D7DFF]"
              style={{ height: "auto" }}
            ></div>
            <h1 className="text-[28px] xs:text-[32px] font-bold text-[#222222]">
              HAVE ANY QUESTION?
            </h1>
          </div>
          <button className="mt-6 sm:mt-8 max-sm:w-full max-md:w-3/5 md:w-4/12 flex align-middle justify-center gap-3 rounded-full border-2 border-[#222222] bg-[#F5F5F5] px-10 py-4">
            <p className="text-[#222222] text-xl font-semibold">Contact Us</p>
            <Image
              src="/assets/images/headset.png"
              width={26}
              height={25}
              alt="error_headset"
            />
          </button>
        </div>
      </div>
    </Layout>
  );
}
