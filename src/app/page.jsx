import { Cards } from "@/components/card";
import { Contain2 } from "@/components/contain2";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";

import { Header } from "@/components/header";

export default function Home() {
  return (
    <div className="bg-[#FDF9F1]">
      <Header />
      <Container />
      <div>
        <Cards />
      </div>

      <Contain2 />
      <Footer />
    </div>
  );
}
