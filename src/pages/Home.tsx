import Header from "@/components/Header";
import Hero from "@/components/Hero";
import APICards from "@/components/APICards";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <APICards />
        <Partners />
      </main>
      <Footer />
    </div>
  );
}
