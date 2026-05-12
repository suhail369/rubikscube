import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import GuidesSection from "./components/GuidesSection.jsx";
import GuideTabs from "./components/GuideTabs.jsx";
import Footer from "./components/Footer.jsx";

const slugToTab = {
  home: "home",
  "": "home",
  333: "333",
  "333speedcubing": "333",
  "333oll": "333",
  "333beginners": "333",
  "333pllrec": "333",
  "333coll": "333",
  "333ell": "333",
  "333blindfold-m2op": "333",
  "333blindfold": "333",
  222: "222",
  "2x2x2": "222",
  "2x2x2cll": "222",
  "222eg1": "222",
  "222fl": "222",
  "222bld": "222",
  pro: "pro",
  procubeskills: "pro",
  promeguajuan: "pro",
  promegajuan: "pro",
  prodrew: "pro",
  promeph: "pro",
  procyocll: "pro",
  procolphil: "pro",
  proohwest: "pro",
  promegaodd: "pro",
  bigcubes: "bigcubes",
  "4x4x4": "bigcubes",
  k4: "bigcubes",
  "5x5x5": "bigcubes",
  mega: "mega",
  megaminx: "mega",
  square1: "mega",
  skewb: "mega",
  pyraminx: "mega",
  mastermorphix: "mega",
  bonus: "bonusstuff",
  bonusstuff: "bonusstuff",
};

function tabFromHash() {
  const slug = window.location.hash.replace("#", "");
  return slugToTab[slug] ?? "home";
}

export default function App() {
  const [activeTab, setActiveTab] = useState(() =>
    typeof window === "undefined" ? "home" : tabFromHash(),
  );

  useEffect(() => {
    const onHashChange = () => setActiveTab(tabFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const showHome = activeTab === "home";

  const contentClass = useMemo(
    () =>
      [
        "mx-auto w-full max-w-[960px] border-x border-b border-[#cccccc]",
        "rounded-b-[10px] bg-gradient-to-b from-[#e9e9e9] from-0% via-white via-[3%] to-white",
        "px-4 pb-[10px] pt-[15px] shadow-[0_4px_5px_rgba(0,0,0,0.5)]",
        "sm:px-[29px]",
      ].join(" "),
    [],
  );

  return (
    <div className="min-h-screen bg-[#f0f0f0] bg-[url('/images/header2k10.jpg')] bg-[length:1600px_546px] bg-top bg-no-repeat text-[16px] leading-6 text-black [font-family:'Lucida_Grande','Trebuchet_MS',Verdana,sans-serif]">
      <div className="mx-auto min-h-[310px] max-w-[960px]" />
      <Header activeTab={activeTab} />

      <main className={contentClass}>
        {showHome ? (
          <>
            <Hero />
            <GuidesSection />
          </>
        ) : (
          <GuideTabs activeTab={activeTab} />
        )}
        <div className="clear-both p-[5px]" />
      </main>

      <Footer />
    </div>
  );
}
