"use client";
import Layout from "@/layout/Layout";
import React, { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function ContactUs() {
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    try {
      if (recaptchaRef.current) {
        recaptchaRef.current.reset(); 
        const token = await recaptchaRef.current.executeAsync();
        console.log("Token is: ", token);
        if (token) {
          alert("Form submitted");
        } else {
          alert("Error getting token");
        }
      } else {
        alert("reCAPTCHA reference is not set");
      }
    } catch (error) {
      console.error("Error in handleClick: ", error);
    }
  };

  const onChange = (value: string | null) => {
    console.log("Captcha value:", value);
  };

  const asyncScriptOnLoad = () => {
    console.log("Google reCAPTCHA loaded just fine");
  };

  return (
    <Layout>
      <div className="bg-[#F5F5F5] border-b border-[#888888] w-full max-2xl:min-h-[17.9vh] flex justify-center">
        <div className="mt-28 lg:mt-44 max-w-[1200px] w-full px-0 max-xl:px-10 max-lg:px-0 flex flex-col justify-between items-center lg:items-start">
          <h1 className="font-bold text-[46px] leading-[56.35px] text-[#222222] pb-12">
            CONTACT US
          </h1>
        </div>
      </div>

      <div className="max-w-[1200px] min-h-[59.8vh] px-4 mx-auto flex flex-col lg:flex-row justify-end items-start">
        <div className="bg-white lg:-mt-32 w-full lg:w-[590px] lg:border lg:border-b-[3px] lg:border-r-[3px] lg:border-t lg:border-l lg:border-[#222222] lg:rounded-xl">
          <div className="pt-2">
            <form className="flex flex-col xs:px-4 pt-6 xs:-mb-3 sora">
              <label className="font-semibold text-base leading-5 text-[#424242]">
                Full Name
              </label>
              <input
                className="mt-2 border border-[#5D5D5D] bg-[#F5F5F5] py-3 px-4 rounded-lg text-[#424242]"
                placeholder="Enter your name..."
              />

              <label className="mt-4 font-semibold text-base leading-5 text-[#424242]">
                Email
              </label>
              <input
                className="mt-2 border border-[#5D5D5D] bg-[#F5F5F5] py-3 px-4 rounded-lg text-[#424242]"
                placeholder="example@mail.com"
              />

              <label className="mt-4 font-semibold text-base leading-5 text-[#424242]">
                Is this related to an existing Ppopstars URL?
              </label>
              <div className="flex gap-6 mt-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="related"
                    value="Yes"
                    className="mr-2"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="related"
                    value="No"
                    className="mr-2"
                  />
                  No
                </label>
              </div>

              <label className="mt-4 font-semibold text-base leading-5 text-[#424242]">
                Description
              </label>
              <textarea
                rows={4}
                className="mt-2 border border-[#5D5D5D] bg-[#F5F5F5] py-3 px-4 rounded-lg text-[#424242]"
                placeholder="Enter description..."
              />

              <div className="flex xs:justify-between xs:items-center mt-4 mb-8 px-1 max-xs:flex-col">
                <div className="recaptcha-wrapper mt-4 flex items-start">
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    size="normal" 
                    sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                    onChange={onChange}
                    asyncScriptOnLoad={asyncScriptOnLoad}
                  />
                </div>

                <div className="xs:ml-4 max-xs:flex max-xs:justify-center mt-4 xs:mt-8">
                  <button
                    onClick={handleClick}
                    className="bg-[#8D7DFF] max-xs:w-full max-lg:w-full cursor-pointer rounded-full border-2 border-[#222222] py-[14px] px-12 text-white text-xl font-semibold leading-6">
                    Submit
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .grecaptcha-badge {
          position: static !important;
          transform: translateY(-50%);
        }
      `}</style>
    </Layout>
  );
}
