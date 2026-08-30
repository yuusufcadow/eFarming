import {
  ArrowUpRight,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

import {
  Link,
} from "react-router-dom"

import futureImage from "../assets/indicidual.png"

function LookingAhead() {
  return (
    <section
      className="
        bg-[#003F24]
        py-16

        sm:py-20

        lg:py-24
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
            items-center
            gap-10

            lg:grid-cols-2
            lg:gap-16
          "
        >
          {/* CONTENT */}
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
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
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
                border-[#74C947]
                bg-transparent
                px-4
                py-2
                text-[11px]
                font-medium
                tracking-[0.02em]
                text-white

                sm:text-xs
              "
            >
              Looking Ahead
            </span>

            {/* TITLE */}
            <h2
              className="
                mt-6
                max-w-[680px]
                text-[34px]
                font-semibold
                leading-[1.1]
                tracking-[-0.035em]
                text-white

                sm:text-[42px]

                md:text-[48px]

                lg:text-[52px]
              "
            >
              Building a More Resilient
              Agricultural Future for
              Somalia
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-6
                max-w-[650px]
                text-[16px]
                leading-8
                text-white/75

                sm:text-[17px]
              "
            >
              eFarming Somalia continues to
              advance modern agriculture
              through digital solutions,
              climate-smart farming,
              stronger market access, and
              inclusive agribusiness
              development.
            </p>

            <p
              className="
                mt-4
                max-w-[650px]
                text-[16px]
                leading-8
                text-white/75

                sm:text-[17px]
              "
            >
              Our focus is to strengthen
              farmers, improve productivity,
              expand opportunities for women
              and youth, and build an
              agricultural ecosystem that is
              more sustainable, connected,
              and prepared for the future.
            </p>

            {/* BUTTON */}
            <Link
              to="/contact"
              className="
                group
                mt-8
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

                hover:border-white
                hover:bg-white
                hover:text-[#003F24]
              "
            >
              Contact Us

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
          </motion.div>

          {/* IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              x: 35,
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
              duration: 0.8,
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
              src={futureImage}
              alt="Future of agriculture in Somalia"
              className="
                aspect-[4/3]
                h-full
                w-full
                object-cover
              "
            />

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
        </div>
      </div>
    </section>
  )
}

export default LookingAhead