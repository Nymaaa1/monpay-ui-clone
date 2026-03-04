import Header from "@/components/Header";
import Hero from "@/components/Hero";
import APICards from "@/components/APICards";
import Partners from "@/components/Partners";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <APICards />
        <Partners />
      </main>
      <footer className="bg-muted/50 py-10 text-center text-sm text-muted-foreground border-t border-border/50">
        © 2024 MonPay. All rights reserved.
      </footer>
    </div>
  );
}
