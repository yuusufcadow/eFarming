import {
  motion,
} from "framer-motion"

function ServicesIntro() {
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

            ease: [
              0.22,
              1,
              0.36,
              1,
            ],
          }}
          className="
            max-w-[830px]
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
              tracking-[0.02em]
              text-[#006B2D]

              sm:text-xs
            "
          >
            What We Do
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

              md:text-[48px]

              lg:text-[54px]
            "
          >
            End-to-End Solutions
            for Modern Agriculture
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-5
              max-w-[740px]
              text-[16px]
              leading-8
              text-[#5F6368]

              sm:text-[17px]
            "
          >
            Our services connect farmers
            with the tools, knowledge,
            technology, financial services,
            and markets they need to improve
            productivity, strengthen
            livelihoods, and build more
            sustainable agricultural
            businesses.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesIntro