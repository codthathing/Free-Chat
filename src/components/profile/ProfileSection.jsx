import {PencilIcon} from "lucide-react";

export default function ProfileSection() {
  return (
    <section className={"flex-1 overflow-x-auto flex p-8 md:pt-10 md:justify-center w-full bg-background-gray"}>
      <div className={"w-full h-fit max-h-fit flex flex-col gap-y-5 md:gap-y-6 lg:gap-y-5 md:w-[70%] lg:w-2/5 p-4 md:px-8 md:py-10 lg:py-7.5 lg:px-6 bg-white border border-light-gray rounded-2xl"}>
        <h1 className={"hidden md:block capitalize font-bold md:text-xl text-heading-black self-center"}>edit profile</h1>
        <div className="relative self-center">
          <img src={"/display-picture.jpg"} className={`w-25 h-25 rounded-full`} alt="Display Picture" />
          <div className="bg-charcoal-black absolute right-0 bottom-0.5 w-8 h-8 flex items-center justify-center rounded-full border-2 border-input-gray"><PencilIcon className="text-white size-3.5"/></div>
        </div>
        <section className={"flex flex-col gap-y-2"}>
          <h3 className={"text-medium-gray text-sm first-letter:capitalize font-semibold md:text-base lg:text-sm"}>name</h3>
          <input type={"text"} className={"bg-input-gray outline-none p-2.5 md:py-3 md:px-4 md:text-lg lg:text-base rounded-xl capitalize text-charcoal-black"} name={"full-name-input"} value={"Alexander Kirk"} placeholder={"full name"} />
        </section>
        <section className={"flex flex-col gap-y-2"}>
          <h3 className={"text-medium-gray text-sm first-letter:capitalize font-semibold md:text-base lg:text-sm"}>username</h3>
          <input type={"text"} className={"bg-input-gray outline-none p-2.5 md:py-3 md:px-4 md:text-lg lg:text-base rounded-xl capitalize text-charcoal-black"} name={"username-input"} value={"@alexander"} placeholder={"username"} />
        </section>
        <section className={"flex flex-col gap-y-2"}>
          <h3 className={"text-medium-gray text-sm first-letter:capitalize font-semibold md:text-base lg:text-sm"}>bio</h3>
          <textarea className={"bg-input-gray resize-none h-30 outline-none p-2.5 md:py-3 md:px-4 md:text-lg lg:text-base rounded-xl capitalize text-charcoal-black"} name={"bio-input"} value={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos error autem sit."} placeholder={"About you"} />
        </section>
        <section className={"flex flex-col gap-y-2"}>
          <h3 className={"text-medium-gray text-sm first-letter:capitalize font-semibold md:text-base lg:text-sm"}>phone</h3>
          <input type={"number"} className={"bg-input-gray outline-none p-2.5 md:py-3 md:px-4 md:text-lg lg:text-base rounded-xl capitalize text-charcoal-black"} name={"phone-input"} value={"+1 202 555 0134"} placeholder={"Phone Number"} />
        </section>
        <button type={"button"} className={"bg-charcoal-black text-white text-sm capitalize font-semibold w-full py-3 md:py-3.5 lg:text-sm md:text-base rounded-2xl mt-3 lg:mt-5"}>save changes</button>
      </div>
    </section>
  )
}