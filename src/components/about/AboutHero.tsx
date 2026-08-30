import {
  motion,
} from "framer-motion"

import aboutImage from "../../assets/heroimage.jpg"

function AboutHero() {
  return (
    <section
      className="
        relative
        min-h-[410px]
        w-full
        overflow-hidden

        sm:min-h-[440px]

        lg:min-h-[570px]
      "
    >
      {/* =========================
          BACKGROUND IMAGE
      ========================== */}
      <div
        className="
          absolute
          inset-0
        "
      >
        <img
          src={aboutImage}
          alt="eFarming Somalia agriculture"
          className="
            h-full
            w-full
            object-cover
            object-center
          "
        />
      </div>

      {/* =========================
          DARK GREEN OVERLAY
      ========================== */}
      <div
        className="
          absolute
          inset-0
          bg-[#003F24]/70
        "
      />

      {/* =========================
          LEFT GRADIENT
      ========================== */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-[#002A18]/85
          via-[#003F24]/55
          to-[#003F24]/20
        "
      />

      {/* =========================
          CONTENT
      ========================== */}
      <div
        className="
          container
          relative
          z-10
          mx-auto
          flex
          min-h-[410px]
          items-center
          px-4

          sm:min-h-[440px]
          sm:px-6

          lg:min-h-[570px]
          lg:px-8
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 28,
          }}
          animate={{
            opacity: 1,
            y: 0,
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
            w-full
            max-w-[1100px]
          "
        >
          {/* =========================
              TITLE
          ========================== */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.08,
            }}
            className="
              text-[40px]
              font-semibold
              leading-[1.05]
              tracking-[-0.04em]
              text-white

              sm:text-[48px]

              md:text-[56px]

              lg:text-[62px]
            "
          >
            About Us
          </motion.h1>

          {/* =========================
              DESCRIPTION
          ========================== */}
          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.16,
            }}
            className="
              mt-5
              max-w-[1000px]
              text-[16px]
              font-normal
              leading-8
              text-white/85

              sm:text-[17px]

              lg:text-[18px]
              lg:leading-9
            "
          >
            Learn more about eFarming Somalia,
            our mission, vision, and commitment
            to transforming Somali agriculture.
            Since 2021, we have combined
            technology, innovation, agricultural
            expertise, farmer-centered services,
            and stronger market linkages to help
            farmers improve productivity, build
            resilient livelihoods, and create a
            more sustainable agricultural future.
          </motion.p>

          {/* =========================
              BOTTOM LINE
          ========================== */}
          <motion.div
            initial={{
              opacity: 0,
              scaleX: 0,
            }}
            animate={{
              opacity: 1,
              scaleX: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.25,
            }}
            className="
              mt-8
              flex
              w-full
              origin-left
              items-center
            "
          >
            {/* ACTIVE LINE */}
            <div
              className="
                h-[2px]
                w-[90px]
                shrink-0
                bg-[#74C947]

                sm:w-[110px]
              "
            />

            {/* REST OF LINE */}
            <div
              className="
                h-px
                flex-1
                bg-white/40
              "
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutHero