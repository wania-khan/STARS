import { useEffect } from "react";
import Image from "next/image";

const Modal = ({
  showModal,
  setShowModal,
  actressImage,
  actressName,
}: {
  showModal: boolean;
  setShowModal: (state: boolean) => void;
  actressImage: string;
  actressName: string;
}) => {
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showModal]);

  if (!showModal) return null;

  return (
    <div className="px-4 sm:px-0 fixed inset-0 flex justify-center items-center z-50">
      <div
        className="absolute inset-0 bg-black opacity-50"
        onClick={() => setShowModal(false)}
      ></div>
      <div className="bg-white w-full max-w-[590px] p-3 sm:p-6 rounded-lg shadow-lg z-10 border-t border-l border-b-[3px] border-r-[3px] border-[#222222]">
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-4 items-center">
            <div className="w-max border rounded-lg border-[#222222]">
              <Image
                src={actressImage}
                alt="Actress Image"
                width={75}
                height={75}
                className="rounded-lg"
              />
            </div>
            <h5
              className="max-w-[175px] sm:max-w-[240px] font-bold text-lg sm:text-2xl leading-[36px] text-[#222222]"
              style={{ fontFamily: "Sora" }}
            >
              What&apos;s new with {actressName}
            </h5>
          </div>
          <button
            onClick={() => setShowModal(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <Image
              src="/assets/images/close.svg"
              alt="Close"
              width={24}
              height={24}
            />
          </button>
        </div>
        <textarea
          rows={7}
          placeholder="Suggest an update..."
          className="font-normal text-lg border border-[#5D5D5D] w-full p-2 rounded mb-4 leading-[22px] placeholder-[#424242] bg-[#F5F5F5] resize-none"
          style={{ fontFamily: "Sora" }}
        ></textarea>
        <div className="flex gap-3 justify-end items-center">
          <button
            onClick={() => setShowModal(false)}
            className="py-3 sm:py-3.5 px-[32px] sm:px-12 font-semibold text-base sm:text-xl border-2 rounded-full border-[#222222] text-[#222222]"
          >
            Cancel
          </button>
          <button className="py-3 sm:py-3.5 px-[32px] sm:px-12 font-semibold text-base sm:text-xl border-2 rounded-full border-[#222222] text-white bg-[#8D7DFF]">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
