import {ChevronLeftIcon} from "lucide-react";
import HelpSection from "../components/help/HelpSection.jsx";
import {useNavigate} from "react-router-dom";

export default function HelpPage() {
  const navigate = useNavigate();

  return (
    <main className={"flex flex-col h-dvh bg-background-gray"}>
      <header className={"bg-white p-4 flex gap-x-3 items-center text-heading-black md:hidden"}>
        <ChevronLeftIcon className={"size-6 font-extrabold"} onClick={() => navigate(-1)} />
        <h1 className={"capitalize font-bold"}>help</h1>
      </header>
      <HelpSection />
    </main>
  )
}