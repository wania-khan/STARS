import React from "react";


export default function PrivacyPolicy() {
  return (
    <div>
      <div className="pt-[124px] sm:pt-32 pb-[60px] bg-[#F5F5F5] border-b border-[#888888]">
        <h1 className="font-bold text-[46px] text-center text-[#222222]">
          TERMS & PRIVACY POLICY
        </h1>
      </div>

      <div className="pt-8 sm:pt-20 max-w-[1200px] mx-auto">
        <div className="max-w-[985px] px-4 sm:px-10 lg:px-0 lg:ml-[93px] xl:ml-[136px]">
          <div>
            <div className="flex gap-3 items-center">
              <div className="w-1 h-7 lg:h-9 bg-[#8D7DFF]"></div>
              <h2 className="font-bold text-[28px] lg:text-[32px] leading-[39.2px] text-[#222222]">
                1. Introduction
              </h2>
            </div>
            <p className="pt-5 sm:pt-4 font-normal text-base sm:text-lg lg:text-xl lg:leading-[30px] text-[#424242]">
              Welcome to [Your Website Name]. By accessing or using our website,
              you agree to be bound by these Terms of Service and our Privacy
              Policy. If you do not agree with any of these terms, you are
              prohibited from using or accessing this site.
            </p>
          </div>

          <div className="pt-8 sm:pt-10">
            <div className="flex gap-3 items-center">
              <div className="w-1 h-7 lg:h-9 bg-[#8D7DFF]"></div>
              <h2 className="font-bold text-[28px] lg:text-[32px] leading-[39.2px] text-[#222222]">
                2. Eligibility
              </h2>
            </div>
            <p className="pt-5 sm:pt-4 font-normal text-base sm:text-lg lg:text-xl lg:leading-[30px] text-[#424242]">
              You must be at least 13 years old to use this website. By using
              the website, you represent that you meet this age requirement.
            </p>
          </div>

          <div className="pt-8 sm:pt-10">
            <div className="flex gap-3 items-center">
              <div className="w-1 max-[339px]:h-[72px] h-7 lg:h-9 bg-[#8D7DFF]"></div>
              <h2 className="font-bold text-[28px] lg:text-[32px] leading-[39.2px] text-[#222222]">
                3. Use of the Website
              </h2>
            </div>
            <p className="pt-5 sm:pt-4 font-normal text-base sm:text-lg lg:text-xl lg:leading-[30px] text-[#424242]">
              You agree to use the website only for lawful purposes and in
              accordance with these Terms.
            </p>

            <p className="pt-8 sm:pt-10 font-normal text-base sm:text-lg lg:text-xl lg:leading-[30px] text-[#424242]">
              You agree not to:
            </p>
            <div className="pl-4 font-normal text-base sm:text-lg lg:text-xl lg:leading-[30px] text-[#424242]">
              <div className="w-fit flex gap-2 max-[861px]:items-start items-center">
                <div className="max-[861px]:pt-2.5 w-max"><div className="w-1.5 h-1.5 bg-[#424242]"></div></div>
                <p>
                  Engage in any activity that disrupts or interferes with the
                  website or its security features.
                </p>
              </div>
              <div className="flex gap-2 max-[464px]:items-start items-center">
              <div className="max-[464px]:pt-2.5 w-max"><div className="w-1.5 h-1.5 bg-[#424242]"></div></div>
                <p>Attempt to access unauthorized areas of the website.</p>
              </div>
              <div className="flex gap-2 max-[630px]:items-start items-center">
              <div className="max-[630px]:pt-2.5 w-max"><div className="w-1.5 h-1.5 bg-[#424242]"></div></div>
                <p>
                  Use any automated means to access the website, such as bots or
                  crawlers.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 sm:pt-10">
            <div className="flex gap-3 items-center">
              <div className="w-1 max-[417px]:h-[72px] h-7 lg:h-9 bg-[#8D7DFF]"></div>
              <h2 className="font-bold text-[28px] lg:text-[32px] leading-[39.2px] text-[#222222]">
                4. User-Generated Content
              </h2>
            </div>
            <div className="pl-4 text-base sm:text-lg lg:text-xl lg:leading-[30px]">
              <div className="pt-5 sm:pt-4 flex gap-2">
              <div className="pt-3 w-max"><div className="w-1.5 h-1.5 bg-[#424242]"></div></div>
                <p>
                  If you submit or post any content on the website, you grant
                  [Your Website Name] a non-exclusive, royalty-free, worldwide
                  license to use, reproduce, modify, and distribute your
                  content.
                </p>
              </div>
              <div className="flex gap-2">
              <div className="pt-3 w-max"><div className="w-1.5 h-1.5 bg-[#424242]"></div></div>
                <p>
                  You agree that you will not post any content that is unlawful,
                  harmful, defamatory, or infringing on others rights.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 sm:pt-10">
            <div className="flex gap-3 items-center">
              <div className="w-1 max-[358px]:h-[72px] h-7 lg:h-9 bg-[#8D7DFF]"></div>
              <h2 className="font-bold text-[28px] lg:text-[32px] leading-[39.2px] text-[#222222]">
                5. Intellectual Property
              </h2>
            </div>
            <p className="pt-5 sm:pt-4 font-normal text-base sm:text-lg lg:text-xl lg:leading-[30px] text-[#424242]">
              All content on this website, including text, images, logos, and
              designs, is the property of [Your Website Name] and is protected
              by copyright and trademark laws. You may not use any content from
              this website without prior written permission.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}