import {
  motion,
} from "framer-motion"

import {
  Lightbulb,
  Sprout,
} from "lucide-react"

const reveal = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.7,

      ease: [
        0.22,
        1,
        0.36,
        1,
      ] as const,
    },
  },
}

function MissionVision() {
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
        {/* HEADER */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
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
            How We Do It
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
            Our Mission &
            Vision for Somali
            Agriculture
          </h2>
        </motion.div>

        {/* CARDS */}
        <div
          className="
            mt-10
            grid
            gap-4

            md:grid-cols-2
          "
        >
          {/* MISSION */}
          <motion.article
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="
              group
              rounded-[4px]
              border
              border-slate-200
              bg-white
              p-7
              transition-colors
              duration-300

              hover:border-[#1FB51B]/50

              lg:p-9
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
                text-[#006B2D]
                transition-all
                duration-300

                group-hover:bg-[#1FB51B]
                group-hover:text-white
              "
            >
              <Sprout
                size={23}
                strokeWidth={1.8}
              />
            </div>

            <h3
              className="
                mt-7
                text-[26px]
                font-semibold
                text-[#111111]
                transition-colors
                duration-300

                group-hover:text-[#1FB51B]
              "
            >
              Our Mission
            </h3>

            <p
              className="
                mt-4
                text-[16px]
                leading-8
                text-[#5F6368]
              "
            >
              To empower Somali
              farmers through
              technology-driven and
              data-informed solutions,
              providing access to
              quality agri-inputs,
              personalized advisory,
              financial services,
              direct market linkages,
              and capacity building.
            </p>
          </motion.article>

          {/* VISION */}
          <motion.article
            initial={{
              opacity: 0,
              y: 30,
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
              duration: 0.7,
              delay: 0.08,
            }}
            className="
              group
              rounded-[4px]
              border
              border-slate-200
              bg-white
              p-7
              transition-colors
              duration-300

              hover:border-[#1FB51B]/50

              lg:p-9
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
                text-[#006B2D]
                transition-all
                duration-300

                group-hover:bg-[#1FB51B]
                group-hover:text-white
              "
            >
              <Lightbulb
                size={23}
                strokeWidth={1.8}
              />
            </div>

            <h3
              className="
                mt-7
                text-[26px]
                font-semibold
                text-[#111111]
                transition-colors
                duration-300

                group-hover:text-[#1FB51B]
              "
            >
              Our Vision
            </h3>

            <p
              className="
                mt-4
                text-[16px]
                leading-8
                text-[#5F6368]
              "
            >
              To become Somalia's
              leading AgriTech and
              agribusiness solutions
              company, delivering
              end-to-end support and
              digital-first solutions
              that make agriculture
              profitable, sustainable,
              and attractive for future
              generations.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

export default MissionVision