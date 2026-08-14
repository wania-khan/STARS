import Image from "next/image";

interface SongProps {
    title: string;
    year: string | number;
    image?: any;
}

const Songs: React.FC<SongProps> = ({
  title, year, image
}) => {
  return (
    <div className="py-3 md:py-5">
      <div className="flex gap-4">
        <div className="flex items-center rounded-xl bg-[#F5F5F5] w-[183px] h-[103px] overflow-hidden">
          <div className="max-[410px]:w-full w-[183px] h-[103px] flex justify-center items-center">
            {image ? (
              <Image
                src={image}
                alt={title}
                width={183}
                height={103}
                className="rounded-xl max-[410px]:w-full"
              />
            ) : (
              <Image
                src="/assets/images/music.svg"
                alt="Music Icon"
                width={40}
                height={40}
                className="rounded-xl max-xs:w-6 object-center"
              />
            )}
          </div>
        </div>
        <div className="text-left">
          <p className="max-[374px]:max-w-[100px] max-[450px]:max-w-[140px] max-md:max-w-full max-[820px]:max-w-[159px] max-w-[184px] font-semibold text-xl leading-[25.2px]">
            {title}
          </p>
          <p className="text-base mt-1">{year}</p>
        </div>
      </div>
    </div>
  );
};

export default Songs;
