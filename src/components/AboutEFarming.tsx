import {
  ArrowUpRight,
  Check,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

import {
  Link,
} from "react-router-dom"

import aboutImage from "../assets/about.jpg"

const highlights = [
  "Somali-led AgriTech company",
  "Digital-first agricultural solutions",
  "Climate-smart agriculture",
]

function AboutEFarming() {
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
        <div
          className="
            grid
            items-center
            gap-10

            lg:grid-cols-[0.95fr_1.05fr]
            lg:gap-16

            xl:gap-20
          "
        >
          {/* =========================
              IMAGE
          ========================== */}
          <motion.div
            initial={{
              opacity: 0,
              x: -35,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.75,
              ease: [
                0.22,
                1,
                0.36,
                1,
              ],
            }}
            className="
              relative
              overflow-hidden
              rounded-[4px]
            "
          >
            <img
              src={aboutImage}
              alt="eFarming Somalia agriculture"
              className="
                aspect-[4/4.4]
                h-full
                w-full
                object-cover

                sm:aspect-[4/3.8]

                lg:aspect-[4/4.5]
              "
            />

            {/* IMAGE OVERLAY */}
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-[#003F24]/30
                via-transparent
                to-transparent
              "
            />

           
          </motion.div>

          {/* =========================
              CONTENT
          ========================== */}
          <motion.div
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
              duration: 0.75,
              ease: [
                0.22,
                1,
                0.36,
                1,
              ],
            }}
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
              About eFarming
            </span>

            {/* TITLE */}
            <h2
              className="
                mt-6
                text-[34px]
                font-semibold
                leading-[1.08]
                tracking-[-0.035em]
                text-[#111111]

                sm:text-[42px]

                md:text-[48px]

                lg:text-[52px]

                xl:text-[56px]
              "
            >
              Transforming Agriculture
              Through Technology,
              Innovation & Opportunity
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-6
                max-w-[720px]
                text-[16px]
                leading-8
                text-[#5F6368]

                sm:text-[17px]
              "
            >
              eFarming Somalia is a Somali-led
              AgriTech and agribusiness solutions
              company established in 2021. We work
              to transform Somali agriculture by
              connecting farmers with technology,
              knowledge, quality agricultural
              services, stronger markets, and
              sustainable farming opportunities.
            </p>

            <p
              className="
                mt-4
                max-w-[720px]
                text-[16px]
                leading-8
                text-[#5F6368]

                sm:text-[17px]
              "
            >
              Our approach combines digital
              agriculture, farmer capacity
              building, market linkages,
              agricultural advisory services,
              climate-smart practices, and
              innovative agribusiness solutions
              designed around the real needs of
              farmers and farming communities.
            </p>

            {/* =========================
                HIGHLIGHTS
            ========================== */}
            <div
              className="
                mt-7
                grid
                gap-x-6
                gap-y-3

                sm:grid-cols-2
              "
            >
              {highlights.map((item) => (
                <div
                  key={item}
                  className="
                    flex
                    items-start
                    gap-3
                  "
                >
                  <span
                    className="
                      mt-0.5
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
                      text-[14px]
                      font-medium
                      leading-6
                      text-[#252525]

                      sm:text-[15px]
                    "
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* =========================
                BUTTON
            ========================== */}
            <div
              className="
                mt-8
                flex
                flex-wrap
                items-center
                gap-3
              "
            >
              <Link
                to="/services"
                className="
                  group
                  inline-flex
                  h-[48px]
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  border
                  border-[#1FB51B]
                  bg-[#1FB51B]
                  px-6
                  text-[14px]
                  font-semibold
                  text-white
                  transition-all
                  duration-300

                  hover:border-[#006B2D]
                  hover:bg-[#006B2D]
                "
              >
                Our Services

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  className="
                    transition-transform
                    duration-300

                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />
              </Link>

              <Link
                to="/projects"
                className="
                  group
                  inline-flex
                  h-[48px]
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  border
                  border-[#1FB51B]
                  bg-transparent
                  px-6
                  text-[14px]
                  font-semibold
                  text-[#006B2D]
                  transition-all
                  duration-300

                  hover:bg-[#1FB51B]
                  hover:text-white
                "
              >
                Our Projects

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  className="
                    transition-transform
                    duration-300

                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutEFarming