import Image from "next/image";
import React from "react";
import Link from "next/link";
import MovingImage from "/public/assets/images/slider-logo.svg";
import MovingImage2 from "/public/assets/images/slider-logo2.svg";
import Marquee from "react-fast-marquee";
import Instagram from "/public/assets/images/instagram.png";
import Facebook from "/public/assets/images/facebook.png";
import Twitter from "/public/assets/images/twitter.png";

const Footer: React.FC = () => {
  const images = Array(30).fill(MovingImage);
  const images2 = Array(30).fill(MovingImage2);

  return (
    <div className="mt-[-35px] max-[400px]:h-[296px] h-[330px] sm:h-[450px] mb-5 relative flex justify-center items-center overflow-hidden">
      <div className="z-50 absolute top-1/2 left-0 w-auto h-fit rotate-[6.37deg] md:rotate-[5.37deg] lg:rotate-[4.37deg] flex items-end bg-[#ffc1bf]">
        <Marquee loop={0} direction="right" pauseOnHover>
          {images.map((image, index) => (
            <Image
              key={`moving-image-1-${index}`}
              src={image}
              alt="Moving Image"
              height={259}
              width={259}
              className="mr-5 w-[92px] h-[23px] sm:w-[211px] sm:h-[53px]"
            />
          ))}
        </Marquee>
      </div>
      <div className="footer-slider lg:mt-0 absolute top-1/2 left-0 w-auto h-fit rotate-[-6.37deg] md:rotate-[-5.37deg] lg:rotate-[-4.37deg] flex items-end bg-[#8d7dff]">
        <Marquee loop={0} direction="left" pauseOnHover>
          {images2.map((image, index) => (
            <Image
              key={`moving-image-2-${index}`}
              src={image}
              alt="Moving Image"
              height={259}
              width={259}
              className="mr-5 w-[92px] h-[23px] sm:w-[211px] sm:h-[53px]"
            />
          ))}
        </Marquee>
      </div>
      <div className="max-lg:pb-16 flex absolute bottom-10 gap-[14px]">
        <Link href="https://www.instagram.com/?hl=en" target="_blank">
          <Image
            src={Instagram}
            alt="Instagram"
            className="w-10 h-10 cursor-pointer"
          />
        </Link>
        <Link href="https://www.facebook.com/" target="_blank">
          <Image
            src={Facebook}
            alt="Facebook"
            className="w-10 h-10 cursor-pointer"
          />
        </Link>
        <Link href="https://x.com/?lang=en" target="_blank">
          <Image
            src={Twitter}
            alt="Twitter"
            className="w-10 h-10 cursor-pointer"
          />
        </Link>
      </div>
      <div className="bg-white z-[1000] flex max-lg:flex-col w-full justify-between absolute bottom-0">
        <div className="max-w-[1200px] lg:px-10 xl:px-0 w-full mx-auto flex justify-between max-lg:flex-col max-lg:items-center">
          <div className="max-lg:pb-8 max-lg:text-center">
            <a
              href="/about"
              className="hover:underline text-base leading-[20.16px]"
            >
              About Us
            </a>{" "}
            |{" "}
            <a
              href="/privacy-policy"
              className="hover:underline sora text-base leading-[20.16px]"
            >
              Terms & Privacy Policy
            </a>
          </div>
          <div className="leading-[20.16px] sora max-lg:text-center">
            &copy; 2024 All rights reserved. Ppopstars
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
