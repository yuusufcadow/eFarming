import type {
  ElementType,
} from "react"

import {
  BarChart3,
  GraduationCap,
  Leaf,
  Network,
  Sprout,
  Store,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

interface ImpactItem {
  number: string
  value: string
  title: string
  description: string
  icon: ElementType
}

const impactAreas: ImpactItem[] = [
  {
    number: "01",

    value: "40%",

    title:
      "Productivity Improvement",

    description:
      "Supporting farmers with quality inputs, agricultural knowledge, improved practices, and technology-driven services that contribute to stronger farm productivity.",

    icon:
      BarChart3,
  },

  {
    number: "02",

    value: "21K+",

    title:
      "Market Access",

    description:
      "Connecting farmers with buyers, produce markets, agribusiness partners, and value-chain opportunities that help strengthen agricultural incomes and market participation.",

    icon:
      Store,
  },

  {
    number: "03",

    value: "15K+",

    title:
      "Digital Advisory Reach",

    description:
      "Expanding access to digital agricultural advisory, information, weather insights, and technology-enabled support for farmers.",

    icon:
      Network,
  },

  {
    number: "04",

    value: "1K+",

    title:
      "Youth & Women Supported",

    description:
      "Creating inclusive opportunities through training, agribusiness development, entrepreneurship, and agricultural capacity building for women and young people.",

    icon:
      GraduationCap,
  },

  {
    number: "05",

    value: "20+",

    title:
      "Agri-SMEs Supported",

    description:
      "Helping agricultural enterprises strengthen their capacity, improve operations, and participate more effectively within the agricultural ecosystem.",

    icon:
      Sprout,
  },

  {
    number: "06",

    value: "6+",

    title:
      "Climate-Smart Regions",

    description:
      "Supporting climate-smart and sustainable farming practices across multiple regions to strengthen resilience and long-term agricultural development.",

    icon:
      Leaf,
  },
]

function ImpactAreas() {
  return (
    <section
      className="
        bg-white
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
        {/* HEADER */}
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
            amount: 0.3,
          }}
          transition={{
            duration: 0.65,
          }}
          className="
            max-w-[820px]
          "
        >
          {/* BADGE */}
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
              tracking-[0.02em]
              text-[#006B2D]

              sm:text-xs
            "
          >
            Measurable Impact
          </span>

          {/* TITLE */}
          <h2
            className="
              mt-6
              text-[34px]
              font-semibold
              leading-[1.1]
              tracking-[-0.035em]
              text-[#111111]

              sm:text-[42px]

              md:text-[48px]

              lg:text-[54px]
            "
          >
            Creating Sustainable
            Agricultural Impact
            Across Somalia
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-5
              max-w-[740px]
              text-[16px]
              leading-8
              text-[#5F6368]

              sm:text-[17px]
            "
          >
            Our farmer-centered solutions
            create impact across productivity,
            market access, digital agriculture,
            inclusive agribusiness, enterprise
            development, and climate-smart
            farming.
          </p>
        </motion.div>

        {/* CARDS */}
        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-4

            sm:mt-12

            md:grid-cols-2

            xl:grid-cols-3
          "
        >
          {impactAreas.map(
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
                    min-h-[380px]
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
                  {/* TOP */}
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
                      {item.number}
                    </span>
                  </div>

                  {/* METRIC */}
                  <p
                    className="
                      mt-7
                      text-[36px]
                      font-semibold
                      leading-none
                      tracking-[-0.045em]
                      text-[#1FB51B]

                      sm:text-[40px]
                    "
                  >
                    {item.value}
                  </p>

                  {/* TITLE */}
                  <h3
                    className="
                      mt-4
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
                    {item.title}
                  </h3>

                  {/* DESCRIPTION */}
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
                    {item.description}
                  </p>

                  {/* BOTTOM LINE */}
                  <div
                    className="
                      mt-auto
                      pt-7
                    "
                  >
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

export default ImpactAreas