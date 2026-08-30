import {
  motion,
} from "framer-motion"

import {
  serviceApproach,
} from "../../components/data/services"

function ServiceApproach() {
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

            lg:grid-cols-[0.8fr_1.2fr]
            lg:items-start
            lg:gap-20
          "
        >
          {/* =========================
              LEFT
          ========================== */}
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
              Our Approach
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

                lg:text-[50px]
              "
            >
              Supporting Farmers
              Across the Entire
              Agricultural Journey
            </h2>

            <p
              className="
                mt-5
                max-w-[560px]
                text-[16px]
                leading-8
                text-[#5F6368]

                sm:text-[17px]
              "
            >
              Our farmer-centered approach
              combines practical support,
              agricultural knowledge,
              technology, and stronger
              connections across the
              agricultural value chain.
            </p>
          </motion.div>

          {/* =========================
              RIGHT
          ========================== */}
          <div
            className="
              grid
              gap-x-8
              gap-y-8

              sm:grid-cols-2
            "
          >
            {serviceApproach.map(
              (
                item,
                index
              ) => (
                <motion.article
                  key={
                    item.number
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
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.55,

                    delay:
                      index * 0.06,
                  }}
                  className="
                    border-t
                    border-slate-200
                    pt-5
                  "
                >
                  {/* NUMBER */}
                  <span
                    className="
                      text-[11px]
                      font-semibold
                      tracking-[0.12em]
                      text-[#1FB51B]
                    "
                  >
                    {
                      item.number
                    }
                  </span>

                  {/* TITLE */}
                  <h3
                    className="
                      mt-3
                      text-[18px]
                      font-semibold
                      leading-[1.3]
                      text-[#111111]

                      sm:text-[19px]
                    "
                  >
                    {
                      item.title
                    }
                  </h3>

                  {/* DESCRIPTION */}
                  <p
                    className="
                      mt-3
                      text-[14px]
                      leading-7
                      text-[#5F6368]

                      sm:text-[15px]
                    "
                  >
                    {
                      item.description
                    }
                  </p>
                </motion.article>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceApproach