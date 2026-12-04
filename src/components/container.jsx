export const Container = () => {
  return (
    <div className="bg-[#FDF9F1F2] w-[1280] m-auto flex flex-col justify-center items-center  g">
      <div className="border-b border-[#ECE8E0]  flex justify-between pb-5 w-full">
        <p className="text-base font-thin">
          VOLUME IV — ISSUE 18 — AUTUMN INQUIRIES
        </p>
        <p className="text-sm  text-[#444748]">
          “Written with clarity, designed with restraint.”
        </p>
      </div>
      <div
        className="flex
      gap-30
      mt-20
      w-[128} 
      m-auto"
      >
        <div className="w-150 flex flex-col gap-10 p-5 ">
          <div className="flex gap-3">
            <p className="text-[#A04028] text-xs">ARCHITECTURE & THOUGHT — </p>
            <p className="text-xs"> LEAD ESSAY</p>
          </div>
          <h1 className="text-4xl ">
            The Quiet Architecture of Solitude: Designing Spaces for
            Contemplation
          </h1>
          <p className="w-170 text-2xl h-23 text-[#444748]">
            An exploration of how intentional silence, daylight, and unadorned
            surfaces shape our capacity for deep reflection in an increasingly
            noisy world.
          </p>
          <div className="flex justify-between border-t border-[#ECE8E0] pt-3">
            <p className="text-xs">
              JULIAN VANCE  ·  OCT 14, 2024  ·  7 MIN READ
            </p>
            <p className="text-xs">READ ESSAY →</p>
          </div>
        </div>
        <div>
          <img
            className="w-130 h-140"
            src="data:image/jpeg;base64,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"
            alt=""
          />
          <p className="text-xs">
            Plate I. — Sanctuary of Saint-Pierre, Firminy.
          </p>
        </div>
      </div>
      <div className="flex justify-between border-b border-[#ECE8E0] pb-5 mt-20 w-full">
        <p className="text-sm flex items-center">INDEX CATEGORIES</p>
        <div className="flex gap-5">
          <p className="border-b border-black">ALL</p>
          <p className="text-[#444748]"> DESIGN SYSTEMS</p>
          <p className="text-[#444748]">ARCHITECTURE</p>
          <p className="text-[#444748]">PHILOSOPY</p>
          <p className="text-[#444748]">CULUTRE</p>
          <p className="text-[#444748]">OBSERVATIONS</p>
        </div>
      </div>
      <div className="flex justify-between border-b border-[#ECE8E0] pb-5 mt-20 w-full">
        <h2 className="text-3xl">Curated Monographs</h2>

        <p className="text-xs text-[#444748]">4 READINGS</p>
      </div>
    </div>
  );
};
