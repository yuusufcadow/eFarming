import {
  motion,
} from "framer-motion"

const impactStats = [
  {
    value: "10K+",
    label:
      "Farmers Empowered",
  },

  {
    value: "40K+",
    label:
      "Farmers Digitally Connected",
  },

  {
    value: "150+",
    label:
      "Smart Farming Infrastructure",
  },

  {
    value: "6+",
    label:
      "Regions Supported",
  },
]

function ImpactStats() {
  return (
    <section
      className="
        border-y
        border-slate-200
        bg-[#FAFBFA]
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
            grid-cols-2

            lg:grid-cols-4
          "
        >
          {impactStats.map(
            (
              item,
              index
            ) => (
              <motion.div
                key={item.label}
                initial={{
                  opacity: 0,
                  y: 18,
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
                  duration: 0.55,
                  delay:
                    index * 0.06,
                }}
                className={`
                  py-7

                  sm:py-9

                  lg:px-7
                  lg:py-10

                  ${
                    index % 2 !== 0
                      ? `
                        border-l
                        border-slate-200
                      `
                      : ""
                  }

                  ${
                    index >= 2
                      ? `
                        border-t
                        border-slate-200
                      `
                      : ""
                  }

                  lg:border-t-0

                  ${
                    index !== 0
                      ? `
                        lg:border-l
                      `
                      : `
                        lg:border-l-0
                      `
                  }
                `}
              >
                <p
                  className="
                    text-[32px]
                    font-semibold
                    leading-none
                    tracking-[-0.04em]
                    text-[#1FB51B]

                    sm:text-[38px]

                    lg:text-[42px]
                  "
                >
                  {item.value}
                </p>

                <p
                  className="
                    mt-3
                    max-w-[190px]
                    text-[13px]
                    font-medium
                    leading-5
                    text-[#5F6368]

                    sm:text-[14px]
                  "
                >
                  {item.label}
                </p>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default ImpactStats