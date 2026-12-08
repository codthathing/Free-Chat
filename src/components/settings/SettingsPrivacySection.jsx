import {ChevronRight, Shield} from "lucide-react";
import SettingsPrivacyToggle from "./SettingsPrivacyToggle.jsx";

export default function SettingsPrivacySection() {
  return (
    <section className={"flex-1 overflow-hidden flex p-6 md:pt-10 md:justify-center w-full"}>
      <div className={"w-full flex flex-col gap-y-5 lg:gap-y-4 md:w-[70%] lg:w-2/5"}>
        <h1 className={"hidden md:block text-heading-black font-semibold md:text-xl"}>Settings & Privacy</h1>
        <div className={"flex justify-between items-center bg-white px-3 py-4 rounded-xl"}>
          <div className={"flex items-center gap-x-2"}>
            <img src={"/display-picture.jpg"} alt={"User DP"} className={"w-12.5 h-12.5 md:w-13 md:h-13 lg:w-12.5 lg:h-12.5 rounded-full"} />
            <div className={"flex flex-col gap-y-0"}>
              <p className={"text-charcoal-black text-sm md:text-lg lg:text-base font-bold"}>Alexander Kirk</p>
              <span className={"text-sm md:text-base lg:text-sm text-charcoal-black font-light"}>@alexander</span>
            </div>
          </div>
          <ChevronRight className={"size-4 md:size-6 lg:size-5 text-light-gray"} />
        </div>
        <section className={"flex flex-col gap-y-4"}>
          <h3 className={"text-medium-gray text-sm uppercase font-semibold md:text-base lg:text-sm"}>account</h3>
          <div className={"flex flex-col divide-y divide-background-gray bg-white p-2.5 md:p-3.5 rounded-xl"}>
            {["privacy", "security", "Blocked contacts"].map((text, index) => {
              return (
                <div key={index} className={"py-2.5 md:py-3.5 first:pt-0 last:pb-0 flex justify-between items-center"}>
                  <div className={"flex items-center gap-x-2"}>
                    <div className={"w-8 h-8 md:w-10 md:h-10 lg:w-8 lg:h-8 rounded-xl flex items-center justify-center bg-emerald-green/10"}><Shield className={"size-4 md:size-5 lg:size-4 text-emerald-green"} /></div>
                    <div className={"flex flex-col"}>
                      <h3 className={"first-letter:capitalize text-sm md:text-base lg:text-sm font-semibold"}>{text}</h3>
                      <p className={"text-[9px] md:text-xs lg:text-[10px] text-charcoal-black font-light"}>Two-step verification</p>
                    </div>
                  </div>
                  <ChevronRight className={"size-4 md:size-6 lg:size-5 text-light-gray"} />
                </div>
              )
            })}
          </div>
        </section>
        <section className={"flex flex-col gap-y-4"}>
          <h3 className={"text-medium-gray text-sm uppercase font-semibold md:text-base lg:text-sm"}>preferences</h3>
          <div className={"flex flex-col divide-y divide-background-gray bg-white p-2.5 md:p-3.5 rounded-xl"}>
            {["notifications", "dark mode"].map((text, index) => {
              return (
                <div key={index} className={"py-2.5 md:py-3.5 first:pt-0 last:pb-0 flex justify-between items-center"}>
                  <div className={"flex items-center gap-x-2"}>
                    <div className={"w-8 h-8 md:w-10 md:h-10 lg:w-8 lg:h-8 rounded-xl flex items-center justify-center bg-emerald-green/10"}><Shield className={"size-4 md:size-5 lg:size-4 text-emerald-green"} /></div>
                    <h3 className={"first-letter:capitalize text-sm md:text-base lg:text-sm font-semibold"}>{text}</h3>
                  </div>
                  <SettingsPrivacyToggle checked={true} onChange={() => {}} label="Dark mode" />
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </section>
  )
}