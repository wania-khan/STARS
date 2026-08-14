"use client";
import React from "react";
import { useParams } from "next/navigation";
import Layout from "@/layout/Layout";
import Image from "next/image";
import actressData from "../../constants/actressData.json";
import { songsData, songDetails } from "../../constants/index";
import Songs from "../../components/common/Songs";
import Link from "next/link";

export default function Page() {
  const { slug } = useParams();

  const song = songsData.find((song: any) => song.slug === slug);

  if (!song) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-screen">
          <h1 className="text-2xl font-bold">Song not found</h1>
        </div>
      </Layout>
    );
  }

  const filteredActressData = actressData.filter(
    (actress: any) => actress.zodiac === "Libra"
  );

  return (
    <Layout>
      <div className="pb-8 sm:pb-[60px] pt-28 sm:pt-[140px] border-b border-[#888888] bg-[#F5F5F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-0">
          <div className="flex max-lg:flex-col justify-between">
            <div className="flex justify-center lg:justify-start">
              <div className="pine-image w-[492px] max-[470px]:h-[193px] h-[300px] flex justify-center">
                <Image
                  src={song.image}
                  alt="Green Zoidic"
                  width={492}
                  height={277}
                />
              </div>
            </div>
            <div className="pt-8 sm:pt-10 lg:pt-0">
              <h2
                className="font-bold text-[32px] sm:text-[46px] sm:leading-[58px] text-[#222222]"
                style={{ fontFamily: "Sora" }}
              >
                {song.title}
              </h2>
              <div className="pt-4 sm:pt-5 grid gap-3 xl:gap-5 max-[530px]:grid-cols-1 grid-cols-2">
                <div className="w-full lg:w-[250px] xl:w-[285px] bg-white p-4 border-r-[3px] border-l border-t border-b-[3px] border-[#222222] rounded-xl">
                  <p
                    className="text-base font-normal text-[#464646]"
                    style={{ fontFamily: "Sora" }}
                  >
                    Album
                  </p>
                  <p
                    className="pt-1 text-xl max-sm:text-base font-semibold text-[#424242]"
                    style={{ fontFamily: "Sora" }}
                  >
                    {song.album}
                  </p>
                </div>
                <div className="w-full lg:w-[250px] xl:w-[285px] bg-white p-4 border-r-[3px] border-l border-t border-b-[3px] border-[#222222] rounded-xl">
                  <p
                    className="text-base font-normal text-[#464646]"
                    style={{ fontFamily: "Sora" }}
                  >
                    Released
                  </p>
                  <p
                    className="pt-1 text-xl max-sm:text-base font-semibold text-[#424242]"
                    style={{ fontFamily: "Sora" }}
                  >
                    {song.released}
                  </p>
                </div>
                <div className="w-full lg:w-[250px] xl:w-[285px] bg-white p-4 border-r-[3px] border-l border-t border-b-[3px] border-[#222222] rounded-xl">
                  <p
                    className="text-base font-normal text-[#464646]"
                    style={{ fontFamily: "Sora" }}
                  >
                    Artist
                  </p>
                  <p
                    className="pt-1 text-xl max-sm:text-base font-semibold text-[#424242]"
                    style={{ fontFamily: "Sora" }}
                  >
                    {song.artist}
                  </p>
                </div>
                <div className="w-full lg:w-[250px] xl:w-[285px] bg-white p-4 border-r-[3px] border-l border-t border-b-[3px] border-[#222222] rounded-xl">
                  <p
                    className="text-base font-normal text-[#464646]"
                    style={{ fontFamily: "Sora" }}
                  >
                    Popularity
                  </p>
                  <p
                    className="pt-1 text-xl max-sm:text-base font-semibold text-[#424242]"
                    style={{ fontFamily: "Sora" }}
                  >
                    {song.popularity}
                  </p>
                </div>
              </div>
              <div className="flex justify-center lg:justify-start">
                <button className="max-[530px]:w-full mt-3 sm:mt-10 rounded-full border-2 border-black bg-[#8D7DFF] flex items-center justify-center py-4 px-[72px] gap-2 w-56">
                  <p className="text-xl font-semibold text-white">Vote</p>
                  <Image
                    src="/assets/images/heart.png"
                    alt="heart"
                    width={32}
                    height={32}
                    className="w-8 h-8"
                  />
                </button>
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
            {song.songAboutDescription}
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
            {song.songTriviaDescription}
          </p>
        </div>

        <div>
          <div className="pt-10 sm:pt-[60px] flex gap-3 items-center">
            <div className="w-1 max-[536px]:h-[72px] h-9 bg-[#8D7DFF]"></div>
            <h1 className="font-bold text-[32px] leading-[39.2px] text-[#222222]">
              OTHER SONGS BY KATHRYN BERNANDO
            </h1>
          </div>

          <div className="pt-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-5">
            {songsData.slice(0, 6).map((song: any, index: any) => (
              <Link key={index} href={`/song-details/${song.slug}`}>
                <div className="md:border-b sm:border-[#999999]">
                  <Songs
                    key={index}
                    image={song.image}
                    title={song.title}
                    year={song.year}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
