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
                  y: 18,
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
                    index * 0.06,
                }}
                className={`
                  py-7

                  sm:py-9

                  lg:px-7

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
                    text-[30px]
                    font-semibold
                    tracking-[-0.03em]
                    text-[#1FB51B]

                    sm:text-[36px]
                  "
                >
                  {item.value}
                </p>

                <p
                  className="
                    mt-1
                    text-[13px]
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