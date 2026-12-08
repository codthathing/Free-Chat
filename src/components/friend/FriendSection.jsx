import {SearchIcon, UserPlus} from "lucide-react";

export default function FriendSection() {
  return (
    <section className={"flex-1 overflow-hidden flex p-8 md:pt-10 md:justify-center w-full bg-background-gray"}>
      <div className={"w-full h-fit max-h-full flex flex-col gap-y-5 md:gap-y-6 lg:gap-y-5 md:w-[70%] lg:w-2/5 p-4 md:px-8 md:py-10 lg:py-7.5 lg:px-6 bg-white border border-light-gray rounded-2xl"}>
        <h1 className={"hidden md:block capitalize font-bold md:text-xl text-heading-black"}>add friend</h1>
        <section className={"flex gap-x-2 bg-input-gray items-center px-2.5 py-1 md:px-4 rounded-xl"}>
          <SearchIcon className={"size-5 text-medium-gray"} />
          <input type={"text"} className={"outline-none h-fit py-1.5 md:py-2 md:text-lg lg:text-base flex-1 text-charcoal-black"} name={"friend-search-input"} placeholder={"Search by username or phone"} />
        </section>
        <section className={"flex flex-col gap-y-4"}>
          <h3 className={"text-medium-gray text-sm first-letter:capitalize font-semibold md:text-base lg:text-sm"}>suggestions</h3>
          <div className={"flex flex-col divide-y divide-background-gray "}>
            {["nadia reed", "kate moreno", "joosh green"].map((text, index) => {
              return (
                <div key={index} className={"py-2.5 md:py-3.5 first:pt-0 last:pb-0 flex justify-between items-center"}>
                  <div className={"flex items-center gap-x-2"}>
                    <img src={"/display-picture.jpg"} alt={"User DP"} className={"w-8 h-8 md:w-10 md:h-10 lg:w-8 lg:h-8 rounded-full"} />
                    <div className={"flex flex-col"}>
                      <h3 className={"capitalize text-sm md:text-base lg:text-sm font-semibold"}>{text}</h3>
                      <p className={"text-[9px] md:text-xs lg:text-[10px] text-charcoal-black font-light"}>2 mutual friends</p>
                    </div>
                  </div>
                  <button type="button" className="flex items-center justify-center gap-x-2 capitalize border-none bg-periwinkle-purple px-2 py-1 md:px-5 md:py-1 lg:px-4 lg:py-1.5 text-white rounded-full text-xs md:text-xl lg:text-xs"><UserPlus className={"size-3 md:size-5 lg:size-4"} /><span>add</span></button>
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </section>
  )
}