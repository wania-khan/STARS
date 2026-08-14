import Image from "next/image";
import Link from "next/link";
import React from "react";

interface CardProps {
  slug?: string;
  name: string;
  backgroundColor: string;
  image: string;
  age: string;
  profession: string;
  zodiac: any;
}

const Card: React.FC<CardProps> = ({
  slug,
  name,
  backgroundColor,
  image,
  age,
  profession,
  zodiac,
}) => {
  const linkHref =
    slug && typeof slug === "string" && slug.trim() !== ""
      ? `/people/${slug}`
      : "#";

  return (
    <Link href={linkHref} passHref>
      <div
        style={{ backgroundColor }}
        className="relative p-4 rounded-[24px] border-2 border-[#5E5E5E] flex flex-col items-start"
      >
        <Image
          src={image}
          alt={name}
          width={251}
          height={251}
          className="rounded-[20px] border border-[#404040] mb-4 object-cover w-full overflow-hidden"
        />
        <h2 className="text-xl sora capitalize font-bold">{name}</h2>
        <p className="pt-3.5 text-base sora text-[#424242]">
          {age} &#9642; {profession}
        </p>
        <Image
          src={zodiac}
          alt="Zodiac"
          width={24}
          height={24}
          className="w-6 h-6 absolute right-[18px] bottom-[18px] cursor-pointer"
        />
      </div>
    </Link>
  );
};

export default Card;
