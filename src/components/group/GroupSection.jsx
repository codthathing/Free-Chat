import {CameraIcon, CheckIcon, SearchIcon} from "lucide-react"

export default function GroupSection() {
  return (
    <section className={"flex-1 overflow-hidden flex p-8 md:pt-10 md:justify-center w-full bg-background-gray"}>
      <div className={"w-full h-fit max-h-full flex flex-col gap-y-5 md:gap-y-6 lg:gap-y-5 md:w-[70%] lg:w-2/5 p-4 md:px-8 md:py-10 lg:py-7.5 lg:px-6 bg-white border border-light-gray rounded-2xl"}>
        <h1 className={"hidden md:block capitalize font-bold md:text-xl text-heading-black"}>create group</h1>
        <section className={"flex gap-x-4 items-center"}>
          <div className={"w-15 h-15 rounded-full bg-input-gray flex items-center justify-center"}><CameraIcon className={"size-6 text-medium-gray"} /></div>
          <input type={"text"} className={"bg-input-gray outline-none h-fit p-2.5 md:py-3 md:px-4 md:text-lg lg:text-base flex-1 rounded-xl capitalize text-charcoal-black"} name={"group-name-input"} placeholder={"group name"} />
        </section>
        <section className={"flex gap-x-2 bg-input-gray items-center px-2.5 py-1 md:px-4 rounded-xl"}>
          <SearchIcon className={"size-5 text-medium-gray"} />
          <input type={"text"} className={"outline-none h-fit py-1.5 md:py-2 md:text-lg lg:text-base flex-1 capitalize text-charcoal-black"} name={"contact-search-input"} placeholder={"search contacts"} />
        </section>
        <section className={"flex gap-x-6 snap-x snap-mandatory scroll-smooth overflow-x-auto no-scrollbar"}>
          {["john doe", "alex kirk", "sarah lin"].map((text, index) => {
            return (
              <div key={index} className="flex flex-col items-center snap-center shrink-0">
                <div className="relative">
                  <img src={"/display-picture.jpg"} className={`w-10 h-10 rounded-full mb-0.5`} alt="Display Picture" />
                  <div className="bg-periwinkle-purple absolute -right-1.5 top-0.5 w-3.5 h-3.5 flex items-center justify-center rounded-full border border-input-gray"><CheckIcon size={12} className="text-white"/></div>
                </div>
                <p className={"text-xs text-charcoal-black capitalize font-medium"}>{text}</p>
              </div>
            )
          })}
        </section>
        <section className={"flex flex-col divide-y divide-background-gray mt-3 lg:mt-5"}>
          {["john doe", "alex kirk", "sarah lin"].map((text, index) => {
            return (
              <div key={index} className={"py-2.5 md:py-3.5 first:pt-0 last:pb-0 flex justify-between items-center"}>
                <div className={"flex items-center gap-x-2"}>
                  <img src={"/display-picture.jpg"} alt={"User DP"} className={"w-8 h-8 md:w-10 md:h-10 lg:w-8 lg:h-8 rounded-full"} />
                  <h3 className={"capitalize text-sm md:text-base lg:text-sm"}>{text}</h3>
                </div>
                <div className={"w-6 h-6 md:w-7 md:h-7 lg:w-6 lg:h-6 rounded-full border border-light-gray"} />
              </div>
            )
          })}
        </section>
        <button type={"button"} className={"bg-charcoal-black text-white text-sm capitalize font-semibold w-full py-3 md:py-3.5 lg:text-sm md:text-base rounded-2xl mt-3 lg:mt-5"}>create group</button>
      </div>
    </section>
  )
}