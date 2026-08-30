import {
  motion,
} from "framer-motion"

import {
  Check,
} from "lucide-react"

import agricultureImage from "../../assets/clean.jpg"

const highlights = [
  "Farmer-centered agricultural solutions",
  "Digital-first advisory and innovation",
  "Market access and stronger value chains",
  "Climate-smart and sustainable agriculture",
]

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

function WhoWeAre() {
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
        <div
          className="
            grid
            gap-10

            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-16
          "
        >
          {/* IMAGE */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="
              overflow-hidden
              rounded-[4px]
            "
          >
            <img
              src={agricultureImage}
              alt="Farmers and agriculture"
              className="
                aspect-[4/4.4]
                h-full
                w-full
                object-cover
              "
            />
          </motion.div>

          {/* CONTENT */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className="
              flex
              flex-col
              justify-center
            "
          >
            {/* BADGE */}
            <span
              className="
                inline-flex
                w-fit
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
              Who We Are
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

                lg:text-[52px]
              "
            >
              A Farmer-Centered
              Ecosystem Built for
              Agricultural Growth
            </h2>

            <p
              className="
                mt-6
                text-[16px]
                leading-8
                text-[#5F6368]

                sm:text-[17px]
              "
            >
              Our integrated ecosystem
              connects farmers, input
              suppliers, markets,
              financial institutions,
              agribusiness partners,
              and technology-driven
              services.
            </p>

            <p
              className="
                mt-4
                text-[16px]
                leading-8
                text-[#5F6368]

                sm:text-[17px]
              "
            >
              Through digital-first
              solutions, continuous
              farmer support, training,
              advisory services, and
              market access, eFarming
              Somalia works to improve
              productivity, strengthen
              agricultural value chains,
              and create sustainable
              livelihoods.
            </p>

            {/* HIGHLIGHTS */}
            <div
              className="
                mt-7
                space-y-3
              "
            >
              {highlights.map(
                (item) => (
                  <div
                    key={item}
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <span
                      className="
                        flex
                        h-6
                        w-6
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#1FB51B]
                        text-white
                      "
                    >
                      <Check
                        size={13}
                        strokeWidth={2}
                      />
                    </span>

                    <span
                      className="
                        text-[15px]
                        font-medium
                        text-[#252525]
                      "
                    >
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WhoWeAre