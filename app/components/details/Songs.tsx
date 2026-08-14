import Image from 'next/image';
import React from 'react';

const Songs = ({ songsData, songsToDisplay, showAll, toggleShowMore, isSmallScreen }: any) => {
  return (
    <>
      {/* Hero Section: Songs */}
      <div className="mt-16">
        <div className="flex gap-3 text-left">
          <div className="h-full w-1 bg-[#8D7DFF]" style={{ height: 'auto' }}></div>
          <h1 className="text-[32px] font-bold text-[#222222]">Songs</h1>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-lg:px-8 max-md:px-0 max-sm:align-middle">
        {songsData.slice(0, songsToDisplay).map((song: any, index: any) => (
          <div
            key={index}
            className="pb-4 md:border-b sm:border-[#999999]">
            <div className="flex gap-4">
              <div
                className="flex items-center border border-[#222222] rounded-xl bg-[#F5F5F5] w-[180px] h-[100px] max-xs:w-32 overflow-hidden">
                <div className="w-44 h-24 flex justify-center items-center">
                  {song.image ? (
                    <Image
                      src={song.image}
                      alt={song.title}
                      width={180}
                      height={100}
                      className="rounded relative object-fill max-xs:h-28 "
                    />
                  ) : (
                    <Image
                      src="/assets/images/music.png"
                      alt="Music Icon"
                      width={40}
                      height={40}
                      className="rounded max-xs:w-6 object-center"
                    />
                  )}
                </div>
              </div>
              {/* Song title and year */}
              <div className="text-left">
                <p className="font-semibold text-xl leading-[25.2px]">{song.title}</p>
                <p className="text-base mt-1">{song.year}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View More / View Less */}
      {isSmallScreen && (
        <div className="mt-6 w-full flex justify-center">
          <button
            onClick={toggleShowMore}
            className="flex items-center gap-2 text-[#8D7DFF] text-base font-semibold uppercase">
            {showAll ? (
              <>
                View Less
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-4 h-4 flex items-center"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M5 15l7-7 7 7"
                  />
                </svg>
              </>
            ) : (
              <>
                View More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-4 h-4 flex items-center"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </>
            )}
          </button>
        </div>
      )}
    </>
  );
};

export default Songs;