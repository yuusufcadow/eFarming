import {
  CloudSun,
  Leaf,
  MapPinned,
  Sprout,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

const items = [
  {
    icon: Leaf,

    title:
      "Sustainable Farming",

    description:
      "Promoting environmentally responsible practices that strengthen long-term agricultural productivity.",
  },

  {
    icon: Sprout,

    title:
      "Modern Production",

    description:
      "Supporting modern farming approaches and improved production systems for farmers.",
  },

  {
    icon: MapPinned,

    title:
      "Regional Expansion",

    description:
      "Extending climate-smart agricultural solutions across multiple regions in Somalia.",
  },

  {
    icon: CloudSun,

    title:
      "Climate Resilience",

    description:
      "Helping farming communities build resilience against changing environmental conditions.",
  },
]

function ClimateSmart() {
  return (
    <section
      className="
        bg-[#F7F9F7]
        py-16

        sm:py-20

        lg:py-24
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
            gap-10

            lg:grid-cols-[0.9fr_1.1fr]
            lg:items-center
            lg:gap-20
          "
        >
          {/* CONTENT */}
          <motion.div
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
            }}
            transition={{
              duration: 0.65,
            }}
          >
            <span
              className="
                inline-flex
                items-center
                rounded-full
                border
                border-[#1FB51B]
                bg-transparent
                px-4
                py-2
                text-[11px]
                font-medium
                text-[#006B2D]

                sm:text-xs
              "
            >
              Climate-Smart Agriculture
            </span>

            <h2
              className="
                mt-6
                text-[34px]
                font-semibold
                leading-[1.1]
                tracking-[-0.035em]
                text-[#111111]

                sm:text-[42px]

                lg:text-[52px]
              "
            >
              Building More Resilient
              and Sustainable Farms
            </h2>

            <p
              className="
                mt-5
                max-w-[600px]
                text-[16px]
                leading-8
                text-[#5F6368]

                sm:text-[17px]
              "
            >
              eFarming supports the
              expansion of climate-smart
              agriculture by helping
              farmers adopt improved
              production methods,
              sustainable practices, and
              modern agricultural
              solutions.
            </p>
          </motion.div>

          {/* CARDS */}
          <div
            className="
              grid
              gap-4

              sm:grid-cols-2
            "
          >
            {items.map(
              (
                item,
                index
              ) => {
                const Icon =
                  item.icon

                return (
                  <motion.article
                    key={
                      item.title
                    }
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.55,
                      delay:
                        index * 0.05,
                    }}
                    className="
                      group
                      rounded-[4px]
                      border
                      border-slate-200
                      bg-white
                      p-6
                      transition-colors
                      duration-300

                      hover:border-[#1FB51B]/50
                    "
                  >
                    <div
                      className="
                        flex
                        h-12
                        w-12
                        items-center
                        justify-center
                        rounded-[4px]
                        bg-[#F5F7F5]
                        text-[#003F24]
                        transition-all
                        duration-300

                        group-hover:bg-[#1FB51B]
                        group-hover:text-white
                      "
                    >
                      <Icon
                        size={22}
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3
                      className="
                        mt-5
                        text-[18px]
                        font-semibold
                        text-[#111111]
                        transition-colors
                        duration-300

                        group-hover:text-[#1FB51B]
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                        mt-3
                        text-[14px]
                        leading-7
                        text-[#5F6368]
                      "
                    >
                      {
                        item.description
                      }
                    </p>
                  </motion.article>
                )
              }
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ClimateSmart