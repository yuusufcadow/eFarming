import {
  motion,
} from "framer-motion"

import {
  ArrowUpRight,
} from "lucide-react"

import {
  Link,
} from "react-router-dom"

import {
  services,
} from "../../components/data/services"

function ServicesGrid() {
  return (
    <section
      className="
        bg-[#F8FAF8]
        py-16

        sm:py-20

        lg:py-24

        xl:py-28
      "
    >
      <div
        className="
          container
          mx-auto
          px-4

          sm:px-6

          lg:px-8
        "
      >
        <div
          className="
            grid
            grid-cols-1
            gap-4

            md:grid-cols-2

            xl:grid-cols-3
          "
        >
          {services.map(
            (
              service,
              index
            ) => {
              const Icon =
                service.icon

              return (
                <motion.article
                  key={
                    service.title
                  }
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 0.6,
                    delay:
                      index * 0.05,
                  }}
                  className="
                    group
                    flex
                    min-h-[390px]
                    flex-col
                    rounded-[4px]
                    border
                    border-slate-200
                    bg-white
                    p-6
                    transition-all
                    duration-500

                    hover:border-[#003F24]
                    hover:bg-[#003F24]

                    sm:p-7

                    lg:p-8
                  "
                >
                  {/* =========================
                      TOP
                  ========================== */}
                  <div
                    className="
                      flex
                      items-start
                      justify-between
                      gap-5
                    "
                  >
                    {/* ICON */}
                    <div
                      className="
                        flex
                        h-[54px]
                        w-[54px]
                        shrink-0
                        items-center
                        justify-center
                        rounded-[4px]
                        border
                        border-slate-200
                        bg-[#F7F8F7]
                        text-[#003F24]
                        transition-all
                        duration-300

                        group-hover:border-[#1FB51B]
                        group-hover:bg-[#1FB51B]
                        group-hover:text-white
                      "
                    >
                      <Icon
                        size={24}
                        strokeWidth={1.8}
                      />
                    </div>

                    {/* NUMBER */}
                    <span
                      className="
                        text-[11px]
                        font-medium
                        tracking-[0.12em]
                        text-slate-400
                        transition-colors
                        duration-300

                        group-hover:text-[#74C947]
                      "
                    >
                      {service.number}
                    </span>
                  </div>

                  {/* =========================
                      TITLE
                  ========================== */}
                  <h3
                    className="
                      mt-7
                      text-[21px]
                      font-semibold
                      leading-[1.3]
                      tracking-[-0.02em]
                      text-[#111111]
                      transition-colors
                      duration-300

                      group-hover:text-white

                      sm:text-[22px]
                    "
                  >
                    {service.title}
                  </h3>

                  {/* =========================
                      DESCRIPTION
                  ========================== */}
                  <p
                    className="
                      mt-4
                      text-[15px]
                      leading-7
                      text-[#5F6368]
                      transition-colors
                      duration-300

                      group-hover:text-white/70

                      sm:text-[16px]
                    "
                  >
                    {service.description}
                  </p>

                  {/* =========================
                      BOTTOM
                  ========================== */}
                  <div
                    className="
                      mt-auto
                      pt-7
                    "
                  >
                    {/* DIVIDER */}
                    <div
                      className="
                        h-px
                        w-full
                        bg-slate-200
                        transition-colors
                        duration-300

                        group-hover:bg-white/15
                      "
                    />

                    {/* =========================
                        LEARN MORE / CONTACT
                    ========================== */}
                    <Link
                      to="/contact"
                      className="
                        group/link
                        mt-4
                        inline-flex
                        h-[44px]
                        items-center
                        justify-center
                        gap-2
                        rounded-full
                        bg-transparent
                        px-0
                        text-[14px]
                        font-semibold
                        text-[#006B2D]
                        transition-all
                        duration-300

                        group-hover:bg-white
                        group-hover:px-5
                        group-hover:text-[#003F24]
                      "
                    >
                      {/* DEFAULT */}
                      <span
                        className="
                          group-hover:hidden
                        "
                      >
                        Learn More
                      </span>

                      {/* CARD HOVER */}
                      <span
                        className="
                          hidden
                          group-hover:inline
                        "
                      >
                        Contact Us
                      </span>

                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.8}
                        className="
                          transition-transform
                          duration-300

                          group-hover:translate-x-0.5
                          group-hover:-translate-y-0.5
                        "
                      />
                    </Link>
                  </div>
                </motion.article>
              )
            }
          )}
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid