import Image from 'next/image';

const RelatedNews = ({ relatedNewsData } : any) => {
  return (
    <div className="mt-16">
      <div className="flex gap-3 text-left">
        <div className="h-full w-1 bg-[#8D7DFF]" style={{ height: 'auto' }}></div>
        <h1 className="text-[32px] font-bold text-[#222222]">Related News</h1>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-md:justify-items-center">
        {relatedNewsData.map((news : any, index : any) => (
          <div key={index} className="flex flex-col justify-between max-md:justify-center max-md:justify-items-center overflow-hidden max-md:w-full max-md:h-full">
            <div className="relative w-full h-44 max-md:w-full max-md:h-full overflow-hidden">
              <Image 
                src={news.image} 
                alt={news.title} 
                width={100}
                height={100}
                className="w-full h-full object-cover rounded-md"
              />
            </div>

            {/* News Title */}
            <div className="mt-3 text-[#424242]">
              <p className="font-semibold text-2xl lg:text-xl leading-tight line-clamp-2">{news.title}</p>
              <p className="text-xl lg:text-base mt-2">{news.source}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedNews;