import type {
  ElementType,
} from "react"

import {
  motion,
} from "framer-motion"

import {
  Leaf,
  Lightbulb,
  Sprout,
  Users,
} from "lucide-react"

interface PrincipleItem {
  title: string
  description: string
  icon: ElementType
}

const principles: PrincipleItem[] = [
  {
    title:
      "Farmer First",

    description:
      "We prioritize the needs, voices, and dignity of farmers in everything we do.",

    icon:
      Users,
  },

  {
    title:
      "Innovation with Impact",

    description:
      "We believe in using smart technology and data to solve real agricultural problems.",

    icon:
      Lightbulb,
  },

  {
    title:
      "Inclusivity",

    description:
      "We ensure equitable access for women, youth, and marginalized communities.",

    icon:
      Sprout,
  },

  {
    title:
      "Sustainability",

    description:
      "We promote climate-smart and environmentally sound farming practices.",

    icon:
      Leaf,
  },
]

function Principles() {
  return (
    <section
      className="
        bg-white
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
            max-w-[760px]
          "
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
            Our Principles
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
            The Principles That
            Guide Everything We Do
          </h2>

          <p
            className="
              mt-5
              max-w-[700px]
              text-[16px]
              leading-8
              text-[#5F6368]

              sm:text-[17px]
            "
          >
            Our principles guide how we
            support farmers, build
            agricultural solutions,
            create opportunities, and
            contribute to sustainable
            agricultural development.
          </p>
        </motion.div>

        {/* CARDS */}
        <div
          className="
            mt-10
            grid
            gap-4

            sm:grid-cols-2

            lg:grid-cols-4
          "
        >
          {principles.map(
            (
              principle,
              index
            ) => {
              const Icon =
                principle.icon

              return (
                <motion.article
                  key={
                    principle.title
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
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.6,
                    delay:
                      index * 0.06,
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
                  {/* ICON */}
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-[4px]
                      border
                      border-slate-200
                      bg-[#F5F7F5]
                      text-[#006B2D]
                      transition-all
                      duration-300

                      group-hover:border-[#1FB51B]
                      group-hover:bg-[#1FB51B]
                      group-hover:text-white
                    "
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* NUMBER */}
                  <p
                    className="
                      mt-6
                      text-[11px]
                      font-medium
                      tracking-[0.12em]
                      text-slate-400
                    "
                  >
                    {String(
                      index + 1
                    ).padStart(
                      2,
                      "0"
                    )}
                  </p>

                  {/* TITLE */}
                  <h3
                    className="
                      mt-3
                      text-[20px]
                      font-semibold
                      leading-[1.3]
                      text-[#111111]
                      transition-colors
                      duration-300

                      group-hover:text-[#1FB51B]
                    "
                  >
                    {
                      principle.title
                    }
                  </h3>

                  {/* DESCRIPTION */}
                  <p
                    className="
                      mt-3
                      text-[15px]
                      leading-7
                      text-[#5F6368]
                    "
                  >
                    {
                      principle.description
                    }
                  </p>
                </motion.article>
              )
            }
          )}
        </div>
      </div>
    </section>
  )
}

export default Principles