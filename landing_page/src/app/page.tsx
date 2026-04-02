import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Workflow from "@/components/Workflow";
import Demo from "@/components/Demo";
import Impact from "@/components/Impact";
import Footer from "@/components/Footer";
import { Camera } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen selection:bg-gray-100 selection:text-green-900 pb-20 md:pb-0">
      <Navbar />
      <Hero />
      <Problem />
      <div id="how">
        <Workflow />
      </div>
      <Demo />
      <Impact />
      <Footer />

      {/* Sticky Mobile CTA: Always Ready to Check */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden animate-in fade-in slide-in-from-bottom-10 duration-700 delay-1000">
         <a 
          href="#demo" 
          className="h-20 w-full bg-[#056637] text-white flex items-center justify-center gap-4 rounded-3xl shadow-2xl border-4 border-[#86EFAC]/20 active:scale-95 transition-transform"
         >
            <Camera size={32} />
            <span className="text-xl font-black uppercase tracking-widest">CHECK PAPER NOW</span>
         </a>
      </div>
    </main>
  );
}

export const metadata = {
  title: "Kisan Vakil — AI Legal Intelligence for Bharat’s Farmers",
  description: "AI-powered legal intelligence system for Bharat’s farmers and agricultural documents. Understand your contract before you sign.",
};
