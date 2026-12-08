import {LogOut} from "lucide-react";

export default function LogoutPage() {
  return (
    <main className={"fixed h-dvh w-full top-0 left-0 flex justify-center items-center bg-black/40"}>
      <div className={"bg-white rounded-xl p-6 flex flex-col items-center gap-y-5 w-4/5 md:w-2/5 lg:w-[17.5%]"}>
        <div className={"w-10 h-10 md:w-13 md:h-14 lg:w-14 lg:h-10 rounded-full flex items-center justify-center bg-coral/10"}><LogOut className={"text-coral size-5 md:size-6 lg:size-5"} /></div>
        <div className={"flex flex-col gap-y-0.5 items-center"}>
          <h1 className={"font-bold first-letter:capitalize md:text-xl lg:text-lg text-charcoal-black"}>log out?</h1>
          <p className={"text-sm md:text-base lg:text-sm text-charcoal-black text-center"}>You&#39;ll need to sign in again to access your chats.</p>
        </div>
        <div className={"flex flex-col gap-y-1.5 w-full"}>
          <button className={"capitalize outline-none border-none bg-coral text-white w-full py-1.75 md:py-2 lg:py-1.75 text-base md:text-lg lg:text-base rounded-xl"}>log out</button>
          <button className={"capitalize outline-none border border-soft-lavender bg-transparent text-charcoal-black w-full py-1.75 md:py-2 lg:py-1.75 text-base md:text-lg lg:text-base rounded-xl"}>cancel</button>
        </div>
      </div>
    </main>
  )
}