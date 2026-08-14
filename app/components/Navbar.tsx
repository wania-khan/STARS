"use client";

import dynamic from "next/dynamic";
import React, { useState, useRef, useEffect } from "react";
import SearchIcon from "/public/assets/images/search.png";
import Image from "next/image";
import Logo from "/public/assets/images/Logo.png";
import Link from "next/link";
import actressDataRaw from "../constants/actressData.json";
import ArrowRight from "/public/assets/images/arrow-right.png";
import Sad from "/public/assets/images/sad.png";
import CloseIcon from "/public/assets/svgs/close.svg"

import groovyWalkAnimation from "../../lottie.json";

const Lottie = dynamic(() => import("lottie-react"), {
  ssr: false,
});

interface Actress {
  name: string;
  profileUrl?: string;
  profession: string;
  backgroundColor: string;
  biography?: string;
  birthdate?: string;
  zodiacSign?: string;
  birthplace?: string;
  age: string | number;
  famous_birthdays_rank?: number;
  image: string;
  slug?: string
}

const actressData: Actress[] = actressDataRaw.map((item) => ({
  name: item.name,
  slug:item.slug,
  profileUrl: item.profileUrl,
  profession: item.profession,
  backgroundColor: item.backgroundColor,
  biography: item.biography,
  birthdate: item.birthdate,
  zodiacSign: item.zodiac,
  birthplace: item.birthplace,
  age: item.age,
  famous_birthdays_rank: item.famous_birthdays_rank,
  image: item.image
}));

const Navbar: React.FC = () => {
  const [isSearchVisible, setSearchVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState<Actress[]>([]);
  const [showAll, setShowAll] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const [hasScrolled, setHasScrolled] = useState(false);

  const handleSearchClick = () => {
    setSearchVisible((prev) => !prev);
    setSearchTerm("");
    setSuggestions([]);
    setShowAll(false);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);

    if (value) {
      const filteredSuggestions = actressData.filter((actress) =>
        actress.name.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      searchContainerRef.current &&
      !searchContainerRef.current.contains(event.target as Node)
    ) {
      setSearchVisible(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`w-full absolute z-[1000] mt-4 text-white ${
        hasScrolled ? "" : ""
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
        <div className="py-2 flex items-center justify-between border rounded-full bg-white border-[#999999]">
          <Link href={"/"} className="flex items-center mx-6">
          <Lottie animationData={groovyWalkAnimation} />
          </Link>
          <div className="flex max-[360px]:gap-1 gap-3 sm:gap-[24px] items-center">
            <Link href="/blog" className="text-black sora cursor-pointer">
              Blog
            </Link>
            <div className="flex-grow mx-2 relative" ref={searchContainerRef}>
              {isSearchVisible && (
                <div className="relative  flex items-center h-12 rounded-full border border-[#5D5D5D] bg-[#f5f5f5] lg:min-w-[387px]">
                  <Image
                    src={SearchIcon}
                    alt="search icon"
                    className="absolute w-12 cursor-pointer h-12 p-3 rounded-full"
                    onClick={handleSearchClick}
                  />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={handleInputChange}
                    className="w-full bg-none pl-10 mb-1 placeholder:text-black text-black focus:outline-none"
                    style={{
                      background: "none"
                    }}
                  />
                  <div
                    className="px-3 cursor-pointer text-black"
                    onClick={() => setSearchTerm("")}
                  >
                    <Image src={CloseIcon} alt="Close Icon"/>
                  </div>

                  {searchTerm && suggestions.length === 0 && (
                    <div className="absolute py-10 flex-col top-full left-0 max-h-[280px] custom-scrollbar mt-1 w-full bg-white border border-[#6D6D6D] rounded-[12px] shadow-lg z-10 flex items-center justify-center">
                      <Image src={Sad} alt="Sad" className="w-8 h-8" />
                      <p className="py-2 text-[18px] text-[#272727] font-semibold">
                        Sorry We Can&apos;t Found
                      </p>
                    </div>
                  )}

                  {suggestions.length > 0 && (
                    <div className="absolute top-full left-0 max-h-[280px] custom-scrollbar mt-1 w-full bg-white border border-[#6D6D6D] rounded-[12px] shadow-lg z-10">
                      {(showAll ? suggestions : suggestions.slice(0, 5)).map(
                        (actress) => (
                          <Link
                          href={`/people/${actress.slug}`}
                            key={actress.name}
                            className="flex justify-between items-center hover:bg-gray-100"
                          >
                            <p className="block px-4 py-2 text-[18px] text-[#272727] font-semibold cursor-pointer">
                              {actress.name}
                            </p>
                            <Image
                              src={ArrowRight}
                              alt="Arrow Right"
                              className="w-6 h-6 mr-5"
                            />
                          </Link>
                        )
                      )}
                      {suggestions.length > 5 && (
                        <Link
                          className="block px-4 py-4 text-[#8D7DFF] font-semibold text-[18px] leading-[22.68px] text-center border-t border-[#6D6D6D] hover:bg-gray-100 cursor-pointer"
                          href="/search"
                        >
                        See All
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              )}
              {!isSearchVisible && (
                <Image
                  src={SearchIcon}
                  alt="search icon"
                  className="transition duration-1000 w-12 cursor-pointer h-12 p-3 bg-[#f5f5f5] border border-[#5D5D5D] rounded-full"
                  onClick={handleSearchClick}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
