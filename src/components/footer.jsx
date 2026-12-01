import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";

export const Footer = () => {
  return (
    <div className="bg-[#F7F3EC] p-10">
      <div className="flex gap-10 justify-around pt-20 pb-20 b border-b  border-[#ECE8E0] ">
        <div className="w-140 flex flex-col gap-5">
          <h1 className="text-4xl">The Monograph</h1>
          <p className="w-110 text-[#444748] text-lg">
            An independent editorial quarterly exploring long-form architectural
            essays, continental criticism, and contemporary aesthetics.
          </p>
        </div>
        <div className="flex gap-5 flex-col">
          <h1 className="text-[#444748]">CURATED INQUIRIES</h1>
          <div className="flex gap-2 flex-wrap w-100">
            <p className="bg-[#E6E2DB] rounded-xs text-[#444748] flex justify-center  items-center p-2 text-lg">
              Architectural Theory
            </p>
            <p className="bg-[#E6E2DB] rounded-xs text-[#444748] flex justify-center items-center p-2 text-lg">
              Continental Philosophy
            </p>
            <p className="bg-[#E6E2DB] rounded-xs text-[#444748] flex justify-center items-center p-2 text-lg">
              Print Culture
            </p>
            <p className="bg-[#E6E2DB] rounded-xs text-[#444748] flex justify-center items-center p-2 text-lg">
              Typography
            </p>
            <p className="bg-[#E6E2DB] rounded-xs text-[#444748] flex justify-center items-center p-2 text-lg">
              Spatial Poetics
            </p>
          </div>
        </div>

        <div className="flex  flex-col gap-10">
          <h1 className="text-[#444748]">THE READING DISPATCH</h1>
          <p className="text-[#444748] w-100">
            Bi-weekly long-form selections and archival marginalia delivered to
            your inbox.
          </p>
          <div
            className="flex items-center gap-1 mt-[-30]
          "
          >
            <input
              className="bg-[#FFFFFF] w-70 h-10 border border-[#C4C7C7] rounded-xs p-5"
              type="text"
              placeholder=" Your email address"
            />
            <button className=" text-[#ffffff] bg-black h-10 w-30 p-5 flex justify-center items-center flex-row">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-between p-15">
        <p className="text-[#444748]">
          © 2025 The Monograph Publishing Group. All rights reserved.
        </p>
        <div
          className="flex gap-5
"
        >
          <p className="text-[#444748]">Colophon</p>
          <p className="text-[#444748]">Index</p>
          <p className="text-[#444748]">Syndication</p>
        </div>
      </div>
    </div>
  );
};
