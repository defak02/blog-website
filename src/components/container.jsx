export const Container = () => {
  return (
    <div className="bg-[#FDF9F1F2] p-10 flex flex-col justify-center items-center">
      <div className="border-b border-[#ECE8E0]  flex justify-between pb-5 w-full">
        <p className="text-base font-thin">
          VOLUME IV — ISSUE 18 — AUTUMN INQUIRIES
        </p>
        <p className="text-base font-thin">
          “Written with clarity, designed with restraint.”
        </p>
      </div>
      <div
        className="flex
      justify-between 
      p-20
      w-full"
      >
        <div className="w-230 flex flex-col gap-10 p-5 ">
          <div className="flex gap-3">
            <p className="text-[#A04028] text-xs">ARCHITECTURE & THOUGHT — </p>
            <p className="text-xs"> LEAD ESSAY</p>
          </div>
          <h1 className="text-6xl w-200">
            The Quiet Architecture of Solitude: Designing Spaces for
            Contemplation
          </h1>
          <p className="w-190 text-2xl h-23 text-[#444748]">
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
            className="w-110 h-140"
            src="data:image/jpeg;base64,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"
            alt=""
          />
          <p className="text-xs">
            Plate I. — Sanctuary of Saint-Pierre, Firminy.
          </p>
        </div>
      </div>
      <div className="flex justify-between border-b border-[#ECE8E0] pb-5 mt-5 w-full">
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

// export const //   <div className="pt-20  pb-20 border-t border-b border-[#ECE8E0]  w-full">
//   //     <div className="w-380 pl-10 flex flex-col gap-10">
//   //       <p className="text-[#A04028]">THE CURATORIAL INTENT</p>
//   //       <h1 className="text-7xl ">
//   //         “The Monograph is an independent publication exploring design,
//   //         culture, and enduring ideas. Written with clarity, designed with
//   //         restraint.”
//   //       </h1>
//   //       <p className="text-[#444748] text-3xl w-310">
//   //         In an era driven by volatile velocity, we practice deliberate
//   //         typographic pacing. Every quarterly issue and digital release is
//   //         typeset manually, reviewed over weeks, and preserved for lifetime
//   //         reference.
//   //       </p>
//   //     </div>
//   //   </div>

//   //   <div className="flex flex-col justify-between items-center gap-10 mt-20">
//   //     <p className="text-[#444748] text-1xl">CORRESPONDENCE</p>
//   //     <h1 className="text-6xl">The Reading Dispatch</h1>
//   //     <p className="text-[#444748] w-180 text-2xl flex items-start justify-start">
//   //       Receive selected unreleased essays, curatorial bibliographies, and
//   //       typography notes directly into your mailbox.
//   //     </p>
//   //     <div>
//   //       <input
//   //         className="border-b border-[#ECE8E0] mr-10 w-200 text-2xl pb-5"
//   //         type="text"
//   //         placeholder="Enter your email address"
//   //       />
//   //       <button className="border border-black rounded-xs p-5 text-lg w-50">
//   //         SUBSCRIBE
//   //       </button>
//   //     </div>
//   //     <p>DISPATCHED FORTNIGHTLY. NO SPAM, EVER.</p>
//   //   </div>
//   // </div> */}

/* export const cards = () => {
//   return (
//     <div className="flex gap-10 justify-center mb-20">
//       <div className="mt-20 flex flex-col gap-5">
//         <img
//           className="w-120 h-70"
//           src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRY_YzAFPfrzreo-KPbyfALTNwoFAg3ybTlm2xb-d2QT0k5Xlb2"
//           alt=""
//         />
//         <p className="text-[#444748]">DESIGN ᐧ 5 MIN</p>
//         <p className="text-4xl w-120">
//           On Deliberate Slowness in Modern Craftsmanship
//         </p>
//         <p className="text-xl w-120 font-normal text-[#444748]">
//           Why the refusal to accelerate manual precision yields objects that age
//           with…
//         </p>
//         <p className="text-[#444748] mt-5">ELENA ROSTOVA</p>
//       </div>
//       <div className="mt-20 flex flex-col gap-5">
//         <img
//           className="w-120 h-70"
//           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCu7JyiBtegTJt1gM5h0BX2-Sj09Cj4_gtGOQ4XspnVkwvNG8z8Un5s-BU&s=10"
//           alt=""
//         />

//         <p className="text-[#444748]">CULTURE ᐧ 8 MIN</p>
//         <p className="text-4xl w-120">
//           The Ephemeral Nature of Digital Archives
//         </p>
//         <p className="text-xl w-120 font-normal text-[#444748]">
//           Examining bit rot, ephemeral storage clouds, and our delicate
//           collective…
//         </p>
//         <p className="text-[#444748] mt-5">MARC CHEN</p>
//       </div>
//       <div className="mt-20 flex flex-col gap-5">
//         <img
//           className="w-120 h-70"
//           src="https://c1.wallpaperflare.com/preview/563/208/928/letters-typo-typography-comic-sans.jpg"
//           alt=""
//         />

//         <p className="text-[#444748]">VISUALS ᐧ 4 MIN</p>
//         <p className="text-4xl w-120">Typography as Ambient Atmosphere</p>
//         <p className="text-xl w-120 font-normal text-[#444748]">
//           How kerning, ligature weight, and leading construct the subconscious
//           acoustic…
//         </p>
//         <p className="text-[#444748] mt-5">ARIA LINDQVIST</p>
//       </div>
//       <div className="mt-20 flex flex-col gap-5">
//         <img
//           className="w-120 h-70"
//           src="https://media.istockphoto.com/id/104665657/photo/japanese-room-with-a-view.jpg?s=612x612&w=0&k=20&c=aKlihPjrvPuwOK1Mp3RBUky2LvUF_AFJDiwnDWxHNeo="
//           alt=""
//         />

//         <p className="text-[#444748]">TRAVEL ᐧ 6 MIN</p>
//         <p className="text-4xl w-120">Notes from a Hillside Studio in Kyoto</p>
//         <p className="text-xl w-120 font-normal text-[#444748]">
//           Reflections on timber joints, rainfall rhythm on copper gutters, and
//           finding…
//         </p>
//         <p className="text-[#444748] mt-5">JULIAN VANCE</p>
//       </div>
//     </div>
  )};
