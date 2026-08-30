import {
  ArrowUpRight,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

import {
  Link,
} from "react-router-dom"

function ProjectsCTA() {
  return (
    <section
      className="
        bg-[#003F24]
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
          }}
          transition={{
            duration: 0.7,
          }}
          className="
            flex
            flex-col
            items-start
            justify-between
            gap-8

            lg:flex-row
            lg:items-end
          "
        >
          {/* CONTENT */}
          <div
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
                border-[#74C947]
                bg-transparent
                px-4
                py-2
                text-[11px]
                font-medium
                text-white

                sm:text-xs
              "
            >
              Work With Us
            </span>

            <h2
              className="
                mt-6
                text-[34px]
                font-semibold
                leading-[1.08]
                tracking-[-0.035em]
                text-white

                sm:text-[42px]

                lg:text-[52px]
              "
            >
              Building Stronger
              Agricultural Communities
              Together
            </h2>

            <p
              className="
                mt-5
                max-w-[650px]
                text-[16px]
                leading-8
                text-white/70

                sm:text-[17px]
              "
            >
              We collaborate with farmers,
              institutions, agribusinesses,
              and development partners to
              expand practical agricultural
              solutions and create lasting
              impact across Somalia.
            </p>
          </div>

          {/* BUTTON */}
          <Link
            to="/contact"
            className="
              group
              inline-flex
              h-[48px]
              shrink-0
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
      </div>
    </section>
  )
}

export default ProjectsCTA