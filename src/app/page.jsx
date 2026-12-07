import { Contain2 } from "@/components/contain2";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { NewsCard } from "@/components/card";

export default function Home() {
  return (
    <div className="bg-[#FDF9F1]">
      <Header />
      <Container />
      <NewsCard />
      <Contain2 />
      <Footer />
    </div>
  );
}
