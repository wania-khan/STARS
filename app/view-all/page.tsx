import Layout from "@/layout/Layout";
import Image from "next/image";
import actressData from "../constants/actressData.json";

export default function ViewAll() {
  return (
    <Layout>
      <main className="flex min-h-[calc(100vh-80px)] gap-0 flex-col items-center p-2 pt-[134px]">
        <h1 className="mb-[33px] max-w-[1200px] text-[2.125rem] leading-[100%] font-bold w-full  uppercase">
          All Actresses
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
          {actressData.map((actress, index) => (
            <a
            key={index}
              href={`people/${actress.slug}`}>
              <div
                key={index}
                style={{ backgroundColor: actress.backgroundColor }}
                className="px-[14px] py-[16px] rounded-[24px] border-2 border-[#5E5E5E] flex flex-col items-start"
              >
                <Image
                  src={actress.image}
                  alt={actress.name}
                  width={251}
                  height={251}
                  className="rounded-[20px] border border-[#404040] max-w-full overflow-hidden"
                />
                <h2 className="pt-4 text-xl capitalize font-bold">{actress.name}</h2>
                <p className="pt-2.5 text-sm">{actress.profession}</p>
              </div>
            </a>
          ))}
        </div>
      </main>
    </Layout>
  );
}
