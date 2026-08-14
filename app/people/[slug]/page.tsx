"use client";
import { useState, useEffect } from "react";
import Layout from "@/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import actressData from "../../constants/actressData.json";
import { songsData } from "../../constants/index";
import {
  relatedNewsData,
  popularityCardsData,
  movieCardsData,
} from "../../constants/index";
import RelatedNews from "../../components/details/RelatedNews";
import Songs from "../../components/common/Songs";
import Zodiac from "/public/assets/images/zodiac.png";
import DropdownAngle from "/public/assets/images/dropdown-angle.svg";
import CardA from "@/app/components/common/CardA";
import RightAngle from "/public/assets/svgs/right-angle.svg";
import Modal from "@/app/components/Modal";
import { Swiper, SwiperSlide } from "swiper/react";
import NextArrow from "/public/assets/svgs/next-arrow.svg";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";

const ActressPage = ({ params }: { params: { slug: string } }) => {
  const { slug } = params;
  const actress = actressData.find((actress) => actress.slug === slug);
  const [showAll, setShowAll] = useState(false);
  const initialCards = 3;
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleSlideChange = (swiper: any) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  if (!actress) {
    return <p>Actress not found.</p>;
  }

  return (
    <Layout>
      <div className="bg-[#8BC7FF] w-full minh-h-[17.9vh] flex justify-center">
        <div className="mt-32 max-w-[1200px] w-full lg:px-4 flex flex-col lg:flex-row justify-between items-center lg:items-start max-lg:px-0">
          <div className="relative mb-4 lg:mb-0 max-[400px]:w-full w-[390px] max-[400px]:px-4 flex max-lg:justify-center">
            {actress.imageArray && actress.imageArray.length > 0 ? (
              <Swiper
                modules={[Navigation, Pagination]}
                navigation={{
                  nextEl: ".next-btn",
                  prevEl: ".prev-btn",
                }}
                pagination={{ clickable: true, el: ".swiper-pagination" }}
                slidesPerView={1}
                loop={false}
                onSlideChange={handleSlideChange}
                className="w-max rounded-[30px]"
              >
                {actress.imageArray.map((image: any, index: any) => (
                  <SwiperSlide key={index} className="relative">
                    {index !== 0 && (
                      <div className="absolute top-[2px] left-[2px] w-[112px] h-[50px] rounded-tl-[28px] rounded-br-3xl bg-[#cbc3c2] flex items-center justify-center font-bold text-base text-white">
                        {actress.age} y.o.
                      </div>
                    )}
                    <Image
                      src={image}
                      alt={actress.name}
                      width={390}
                      height={390}
                      className="rounded-[30px] max-[400px]:max-w-[357] max-[400px]:max-h-[357px] overflow-hidden border-2 border-[#222222]"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <Image
                src={actress.image}
                alt={actress.name}
                width={390}
                height={390}
                className="rounded-[20px] max-md:w-full border-2 border-[#222222] mb-[.75rem] max-w-full overflow-hidden"
              />
            )}

            {actress.imageArray && actress.imageArray.length > 0 && (
              <>
                <div className="swiper-pagination"></div>

                <button
                  className={`prev-btn absolute max-[400px]:ml-3 max-[400px]:mb-1 left-4 bottom-1 transform -translate-y-1/2 z-10 ${
                    isBeginning ? "opacity-0 cursor-default" : ""
                  }`}
                  disabled={isBeginning}
                >
                  <Image
                    className="rotate-180"
                    src={NextArrow}
                    alt="Previous"
                    width={24}
                    height={24}
                  />
                </button>

                <button
                  className={`next-btn absolute max-[400px]:mr-3 max-[400px]:mb-1 right-4 bottom-1 transform -translate-y-1/2 z-10 ${
                    isEnd ? "opacity-0 cursor-default" : ""
                  }`}
                  disabled={isEnd}
                >
                  <Image src={NextArrow} alt="Next" width={24} height={24} />
                </button>
              </>
            )}
          </div>

          <div className="w-11/12 lg:w-auto">
            <h1 className="text-[46px] text-[#222222] font-bold leading-[57.96px] text-center lg:text-left sora">
              {actress.name}
            </h1>
            <div className="grid grid-cols-2 gap-5 pt-3 w-full lg:grid-cols-2 auto-rows-fr sora">
              <div className="border-r-[3px] border-l border-t border-b-[3px]  border-[#222222] lg:w-72 lg:h-20 bg-white rounded-xl">
                <div className="p-3 max-sm:p-2">
                  <p className="text-[#464646] text-base font-normal">
                    Profession
                  </p>
                  <p className="text-[#424242] text-xl max-sm:text-base font-semibold">
                    {actress.profession}
                  </p>
                </div>
              </div>

              <div className="border-r-[3px] border-l border-t border-b-[3px] border-[#222222] lg:w-72 lg:h-20 bg-white rounded-xl">
                <div className="p-3 max-sm:p-2">
                  <p className="text-[#464646] text-base font-normal">Ages</p>
                  <p className="text-[#424242] text-xl max-sm:text-base font-semibold">
                    {actress.age}
                  </p>
                </div>
              </div>

              <div className="border-r-[3px] border-l border-t border-b-[3px] border-[#222222] lg:w-72 lg:h-20 bg-white rounded-xl">
                <div className="p-3 max-sm:p-2">
                  <p className="text-[#464646] text-base font-normal">
                    Birthday
                  </p>
                  <p className="text-[#424242] text-xl max-sm:text-base font-semibold">
                    {actress.birth_date}
                  </p>
                </div>
              </div>

              <div className="border-r-[3px] border-l border-t border-b-[3px] border-[#222222] lg:w-72 lg:h-20 bg-white rounded-xl">
                <div className="flex justify-between items-center">
                  <Link href={`/view-all/birth-sign/${actress.zodiac.toLowerCase()}`} className="p-3 max-sm:p-2">
                    <p className="text-[#464646] text-base font-normal">Sign</p>
                    <div className="flex align-middle justify-center items-center pt-1 gap-2">
                      <Image
                        src="/assets/images/zodiac.png"
                        alt="zodiac"
                        width={24}
                        height={24}
                        className="max-sm:w-5 max-sm:h-4"
                      />
                      <p className="text-[#424242] text-xl max-sm:text-base font-semibold">
                        {actress.zodiac}
                      </p>
                    </div>
                  </Link>

                  <div className="hidden sm:block">
                    <button className="flex items-center justify-center p-2">
                      <Image src={RightAngle} alt="Right Angle" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-r-[3px] border-l border-t border-b-[3px] border-[#222222] lg:w-72 lg:h-20 bg-white rounded-xl">
                <div className="p-3 max-sm:p-2">
                  <p className="text-[#464646] text-base font-normal">Debut</p>
                  <p className="text-[#424242] text-xl max-sm:text-base font-semibold">
                    2007
                  </p>
                </div>
              </div>

              <div className="border-r-[3px] border-l border-t border-b-[3px] border-[#222222] lg:w-72 lg:h-20 bg-white rounded-xl">
                <div className="flex justify-between items-center">
                  <div className="p-3 max-sm:p-2">
                    <p className="text-[#464646] text-base font-normal">
                      Instagram
                    </p>
                    <p className="text-[#424242] text-xl max-sm:text-base font-semibold">
                      @chinitaprincess
                    </p>
                  </div>
                  <div className="hidden sm:block pr-3">
                    <Image
                      src="/assets/images/insta-colour.png"
                      alt="Instagram Icon"
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-14 flex gap-3 max-lg:justify-center max-sm:flex-col max-lg:mt-10 max-sm:mt-6 mb-8 lg:mb-16 sora">
              <button className="rounded-full border-2 border-black bg-[#8D7DFF] flex items-center justify-center py-4 px-[72px] gap-2 lg:w-56">
                <p className="text-xl font-semibold text-white">Vote</p>
                <Image
                  src="/assets/images/heart.png"
                  alt="heart"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
              </button>
              <button
                onClick={() => setShowModal(true)}
                className="rounded-full border-2 border-black bg-[#F5F5F5] flex items-center justify-center py-4 px-[72px] gap-2 lg:w-56"
              >
                <p className="text-xl font-semibold text-black">Suggestion</p>
                <Image
                  src="/assets/images/pen.png"
                  alt="pen"
                  width={32}
                  height={32}
                  className="w-8 h-8"
                />
              </button>

              <Modal
                showModal={showModal}
                setShowModal={setShowModal}
                actressImage={actress.image}
                actressName={actress.name}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F5F5F5] w-full min-h-[15vh] py-14">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex gap-3">
            <div
              className="h-full w-1 bg-[#8D7DFF]"
              style={{ height: "auto" }}
            ></div>
            <h1 className="text-[32px] font-bold text-[#222222]">Popularity</h1>
          </div>
          <div className="grid grid-cols-3 max-sm:grid-cols-2 gap-4 mt-6 sora">
            {popularityCardsData.map((item: any, index: any) => (
              <div
                key={index}
                className={`px-4 py-4 border-r-[3px] border-l border-t border-b-[3px] border-[#222222] rounded-xl ${
                  index === 0 ? "bg-[#FFB800]" : "bg-white"
                }`}
              >
                <p className="text-base font-normal text-[#464646]">
                  {item.title}
                </p>
                <p className="text-xl max-sm:text-base font-semibold text-[#424242]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 py-4 w-full">
        <div className="flex gap-3 text-left pt-8">
          <div
            className="h-full w-1 bg-[#8D7DFF]"
            style={{ height: "auto" }}
          ></div>
          <h1 className="text-[32px] font-bold text-[#222222]">About</h1>
        </div>
        <div className="mt-4 text-xl leading-[30px] max-sm:text-base font-normal text-[#424242]">
          <p>{actress.bodyCopy}</p>
          <br />
          <p>{actress.biography}</p>
        </div>

        <div className="mt-16">
          <div className="flex gap-3 text-left">
            <div
              className="h-full w-1 bg-[#8D7DFF]"
              style={{ height: "auto" }}
            ></div>
            <h1 className="text-[32px] font-bold text-[#222222]">Movie</h1>
          </div>

          <div className="flex gap-3 mt-10 flex-wrap max-lg:justify-start max-lg:items-center max-xs:justify-center">
            {movieCardsData.map((movie: any, index: any) => (
              <div key={index} className="flex flex-col">
                <div
                  className={`w-48 h-60 rounded-xl  ${
                    index === 4
                      ? "w-44 pt-[100px] flex justify-center border border-[#222222] bg-[#F5F5F5]"
                      : ""
                  }`}
                >
                  <Image
                    src={movie.img}
                    alt="error-movie"
                    width={180}
                    height={240}
                    className={`${
                      index === 4 ? "w-[33.33px] h-[33.33px]" : ""
                    }`}
                  />
                </div>
                <div className="mt-4">
                  <p className="text-xl font-semibold leading-6 text-[#424242]">
                    {movie.title}
                  </p>
                  <p className="text-base font-normal mt-2">
                    {movie.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mt-16">
            <div className="flex gap-3 text-left">
              <div
                className="h-full w-1 bg-[#8D7DFF]"
                style={{ height: "auto" }}
              ></div>
              <h1 className="text-[32px] font-bold text-[#222222]">Songs</h1>
            </div>
          </div>

          <div className="pt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-5 gap-4">
            {songsData.map((song, index) => (
              <Link href={`/song-details/${song.slug}`} key={index}>
                <div
                  className={`md:border-b sm:border-[#999999] ${
                    index >= initialCards && !showAll ? "hidden sm:block" : ""
                  }`}
                >
                  <Songs
                    image={song.image}
                    title={song.title}
                    year={song.year}
                  />
                </div>
              </Link>
            ))}

            {songsData.length > initialCards && (
              <div
                className={`${showAll ? "pt-4" : "-mt-28 pt-4"} flex gap-2 justify-center font-semibold text-base text-[#8D7DFF] sm:hidden`}
                style={{ fontFamily: "Phudu" }}
              >
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="text-center"
                >
                  {showAll ? "View Less" : "View More"}
                </button>
                <Image
                  src={DropdownAngle}
                  alt="Dropdown Angle"
                  style={{
                    transform: showAll ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                  }}
                />
              </div>
            )}
          </div>
        </div>

        <RelatedNews relatedNewsData={relatedNewsData} />

        <div className="mt-16">
          <div className="flex gap-3 text-left">
            <div
              className="h-full w-1 bg-[#8D7DFF]"
              style={{ height: "auto" }}
            ></div>
            <h1 className="text-[32px] font-bold text-[#222222]">
              Related Video
            </h1>
          </div>

          <div className="flex flex-col mt-10">
            <div className="relative w-72 h-40 rounded-xl border-black border overflow-hidden">
              <Image
                src="/assets/images/video-1.png"
                className="w-full h-full object-cover"
                alt="Video Thumbnail"
                width={100}
                height={100}
              />
              <div className="absolute inset-0 flex justify-center items-center">
                <Image
                  src="/assets/images/play.png"
                  className="h-10 w-10"
                  alt="error_play"
                  width={10}
                  height={10}
                />
              </div>
            </div>

            <div className="text-[#424242] mt-2">
              <p className="text-xl font-semibold mt-1">
                You Don&apos;t Know Me
              </p>
              <p className="text-base mt-2">Youtube • 04:28</p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="">
            <div
              className="h-full w-1 bg-[#8D7DFF]"
              style={{ height: "auto" }}
            ></div>
            <h1 className="text-[32px] font-bold text-[#222222]">
              KATHRYN BERNARDO FANS ALSO VIEWED
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {actressData.slice(0, 4).map((actress: any, index: any) => (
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
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ActressPage;
