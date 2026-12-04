export const Contain2 = () => {
  return (
    <div className="bg-[#FDF9F1] p-10 flex flex-col justify-center items-center w-[1280] m-auto">
      <div className="pt-20  pb-20 border-t border-b border-[#ECE8E0]  w-full">
        <div className="w-250 pl-10 flex flex-col gap-10">
          <p className="text-[#A04028]">THE CURATORIAL INTENT</p>
          <h1 className="text-5xl ">
            “The Monograph is an independent publication exploring design,
            culture, and enduring ideas. Written with clarity, designed with
            restraint.”
          </h1>
          <p className="text-[#444748] text-3xl w-280">
            In an era driven by volatile velocity, we practice deliberate
            typographic pacing. Every quarterly issue and digital release is
            typeset manually, reviewed over weeks, and preserved for lifetime
            reference.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between items-center gap-10 mt-20">
        <p className="text-[#444748] text-1xl">CORRESPONDENCE</p>
        <h1 className="text-6xl">The Reading Dispatch</h1>
        <p className="text-[#444748] w-180 text-2xl flex items-start justify-start">
          Receive selected unreleased essays, curatorial bibliographies, and
          typography notes directly into your mailbox.
        </p>
        <div>
          <input
            className="border-b border-[#ECE8E0] mr-10 w-200 text-2xl pb-5"
            type="text"
            placeholder="Enter your email address"
          />
          <button className="border border-black rounded-xs p-5 text-lg w-50">
            SUBSCRIBE
          </button>
        </div>
        <p>DISPATCHED FORTNIGHTLY. NO SPAM, EVER.</p>
      </div>
    </div>
  );
};
