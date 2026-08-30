import {
  motion,
} from "framer-motion"

interface StatItem {
  value: string
  label: string
}

const stats: StatItem[] = [
  {
    value: "2021",
    label: "Established",
  },
  {
    value: "10K+",
    label: "Farmers Empowered",
  },
  {
    value: "40K+",
    label: "Farmers Connected",
  },
  {
    value: "6+",
    label: "Regions Supported",
  },
]

function Stats() {
  return (
    <section
      className="
        border-y
        border-slate-200
        bg-[#FAFBFA]
        mb-20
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
          {stats.map(
            (
              item,
              index
            ) => (
              <motion.div
                key={item.label}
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
                  amount: 0.4,
                }}
                transition={{
                  duration: 0.55,
                  delay:
                    index * 0.07,
                }}
                className={`
                  flex
                  min-h-[120px]
                  flex-col
                  justify-center
                  py-6

                  sm:min-h-[140px]
                  sm:py-8

                  lg:px-8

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
                        lg:border-slate-200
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
                    text-[13px]
                    font-medium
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

export default Stats