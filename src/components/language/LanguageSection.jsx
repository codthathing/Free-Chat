import {Check} from "lucide-react";

export default function LanguageSection() {
  return (
    <section className={"flex-1 overflow-hidden flex p-6 md:pt-10 md:justify-center w-full"}>
      <div className={"w-full flex flex-col gap-y-5 lg:gap-y-4 md:w-[70%] lg:w-2/5"}>
        <h1 className={"hidden md:block text-heading-black font-semibold md:text-xl"}>Language</h1>
        <section className={"bg-white p-2.5 md:p-3.5 rounded-xl  flex flex-col divide-y divide-background-gray"}>
          <div className={"py-2.5 md:py-3.5 first:pt-0 last:pb-0 flex justify-between items-center"}>
            <div className={"flex flex-col"}>
              <h3 className={"capitalize text-sm md:text-base lg:text-sm"}>english</h3>
              <p className={"text-[9px] md:text-xs lg:text-[10px] text-charcoal-black font-light"}>English</p>
            </div>
            <div className={"w-6 h-6 md:w-7 md:h-7 lg:w-6 lg:h-6 rounded-full bg-periwinkle-purple flex items-center justify-center"}><Check className={"text-white size-4"} /></div>
          </div>
          {["spanish", "french", "german", "arabic", "hindi", "chinese"].map((text, index) => {
            return (
              <div key={index} className={"py-2.5 md:py-3.5 first:pt-0 last:pb-0 flex justify-between items-center"}>
                <div className={"flex flex-col"}>
                  <h3 className={"capitalize text-sm md:text-base lg:text-sm"}>{text}</h3>
                  <p className={"text-[9px] md:text-xs lg:text-[10px] text-charcoal-black font-light"}>हिन्दी</p>
                </div>
                <div className={"w-6 h-6 md:w-7 md:h-7 lg:w-6 lg:h-6 rounded-full border border-light-gray"} />
              </div>
            )
          })}
        </section>
      </div>
    </section>
  )
}