export const Cards = (props) => {
  return (
    <div className="w-[272px]">
      <img src="" alt="" className="mb-4" />
      <div>
        <span className="text-sm text-dray-500 text-[#444748]">
          {" "}
          DESIGN ᐧ 5 MIN{" "}
        </span>
      </div>

      <h2 className="font-sans text-2xl font-bold mb-2 text-">{props.title}</h2>
      <p> {props.desc}</p>
      <p>{props.name}</p>
    </div>
  );
};
