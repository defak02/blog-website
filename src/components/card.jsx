import { newsData } from "@/data/newsData";

export function NewsCard() {
  return (
    <div className="flex flex-wrap gap-6 p-6">
      {newsData.map((item, index) => (
        <div key={index} className="w-[272px]">
          <img src={item.image} className="w-full h-36 object-cover mb-4" />

          <p className="text-xs text-gray-500">
            {item.category} · {item.time}
          </p>

          <h2 className="font-serif text-xl mb-2">{item.title}</h2>

          <p className="text-sm text-gray-500 mb-4">{item.desc}</p>

          <p className="text-xs">{item.author}</p>
        </div>
      ))}
    </div>
  );
}
