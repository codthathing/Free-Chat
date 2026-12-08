import {ChevronRight, SearchIcon, Shield, ShieldQuestion} from "lucide-react";

export default function HelpSection() {
  return (
    <section className={"flex-1 overflow-hidden flex p-6 md:pt-10 md:justify-center w-full"}>
      <div className={"w-full flex flex-col gap-y-5 lg:gap-y-4 md:w-[70%] lg:w-2/5"}>
        <h1 className={"hidden md:block text-heading-black font-semibold md:text-xl"}>Help</h1>
        <section className={"flex gap-x-2 bg-white items-center px-2.5 py-1 md:px-4 rounded-xl"}>
          <SearchIcon className={"size-5 text-medium-gray"} />
          <input type={"text"} className={"outline-none h-fit py-1.5 md:py-2 md:text-lg lg:text-base flex-1 text-charcoal-black"} name={"help-input"} placeholder={"Search help articles"} />
        </section>
        <section className={"flex flex-col gap-y-4"}>
          <h3 className={"text-medium-gray text-sm uppercase font-semibold md:text-base lg:text-sm"}>get support</h3>
          <div className={"flex flex-col divide-y divide-background-gray bg-white p-2.5 md:p-3.5 rounded-xl"}>
            {["contact us", "Terms & Privacy Policy", "app info"].map((text, index) => {
              return (
                <div key={index} className={"py-2.5 md:py-3.5 first:pt-0 last:pb-0 flex justify-between items-center"}>
                  <div className={"flex items-center gap-x-2"}>
                    <div className={"w-8 h-8 md:w-10 md:h-10 lg:w-8 lg:h-8 rounded-xl flex items-center justify-center bg-emerald-green/10"}><Shield className={"size-4 md:size-5 lg:size-4 text-emerald-green"} /></div>
                    <div className={"flex flex-col"}>
                      <h3 className={"first-letter:capitalize text-sm md:text-base lg:text-sm"}>{text}</h3>
                      <p className={"text-[9px] md:text-xs lg:text-[10px] text-charcoal-black font-light"}>Version 2.4.1</p>
                    </div>
                  </div>
                  <ChevronRight className={"size-4 md:size-6 lg:size-5 text-light-gray"} />
                </div>
              )
            })}
          </div>
        </section>
        <section className={"flex flex-col gap-y-4"}>
          <h3 className={"text-medium-gray text-sm uppercase font-semibold md:text-base lg:text-sm"}>faq</h3>
          <div className={"flex flex-col divide-y divide-background-gray bg-white p-2.5 md:p-3.5 rounded-xl"}>
            {["How do I create a group?", "How do I change my privacy settings?", "How do I block someone?", "How do I recover deleted messages?"].map((text, index) => {
              return (
                <div key={index} className={"py-2.5 md:py-3.5 first:pt-0 last:pb-0 flex justify-between items-center"}>
                  <div className={"flex items-center gap-x-2"}>
                    <ShieldQuestion className={"size-4 md:size-5 lg:size-4 text-medium-gray"} />
                    <h3 className={"first-letter:capitalize text-sm md:text-base lg:text-sm"}>{text}</h3>
                  </div>
                  <ChevronRight className={"size-4 md:size-6 lg:size-5 text-light-gray"} />
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </section>
  )
}