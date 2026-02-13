import Header from "@/components/Header";
import Hero from "@/components/Hero";
import APICards from "@/components/APICards";
import Partners from "@/components/Partners";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <APICards />
        <Partners />
      </main>
      <footer className="bg-muted py-8 text-center text-sm text-muted-foreground">
        © 2024 MonPay. All rights reserved.
      </footer>
    </div>
  );
}
