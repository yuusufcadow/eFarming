import {
  motion,
} from "framer-motion"

const sdgs = [
  {
    number: "01",
    title:
      "No Poverty",
  },

  {
    number: "02",
    title:
      "Zero Hunger",
  },

  {
    number: "05",
    title:
      "Gender Equality",
  },

  {
    number: "08",
    title:
      "Decent Work & Economic Growth",
  },

  {
    number: "13",
    title:
      "Climate Action",
  },

  {
    number: "17",
    title:
      "Partnerships for the Goals",
  },
]

function SDGs() {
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
              text-[#006B2D]

              sm:text-xs
            "
          >
            Sustainable Development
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
            Supporting the Sustainable
            Development Goals
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-5
              max-w-[720px]
              text-[16px]
              leading-8
              text-[#5F6368]

              sm:text-[17px]
            "
          >
            Our agricultural programs and
            partnerships contribute to global
            development priorities by supporting
            food security, livelihoods, inclusion,
            climate resilience, economic growth,
            and stronger partnerships.
          </p>
        </motion.div>

        {/* SDG GRID */}
        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-4

            sm:grid-cols-2

            lg:grid-cols-3
          "
        >
          {sdgs.map(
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
                    index * 0.05,
                }}
                className="
                  group
                  flex
                  min-h-[150px]
                  items-center
                  gap-5
                  rounded-[4px]
                  border
                  border-slate-200
                  bg-white
                  p-6
                  transition-all
                  duration-300

                  hover:border-[#1FB51B]/50
                "
              >
                {/* NUMBER */}
                <div
                  className="
                    flex
                    h-[64px]
                    w-[64px]
                    shrink-0
                    items-center
                    justify-center
                    rounded-[4px]
                    bg-[#F5F7F5]
                    text-[22px]
                    font-semibold
                    text-[#006B2D]
                    transition-all
                    duration-300

                    group-hover:bg-[#1FB51B]
                    group-hover:text-white
                  "
                >
                  {item.number}
                </div>

                {/* CONTENT */}
                <div>
                  <p
                    className="
                      text-[11px]
                      font-medium
                      uppercase
                      tracking-[0.1em]
                      text-[#1FB51B]
                    "
                  >
                    SDG {item.number}
                  </p>

                  <h3
                    className="
                      mt-2
                      text-[18px]
                      font-semibold
                      leading-[1.3]
                      text-[#111111]
                      transition-colors
                      duration-300

                      group-hover:text-[#1FB51B]
                    "
                  >
                    {item.title}
                  </h3>
                </div>
              </motion.article>
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default SDGs