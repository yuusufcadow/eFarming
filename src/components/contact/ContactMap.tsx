import {
  ArrowUpRight,
  MapPin,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

function ContactMap() {
  return (
    <section
      className="
        bg-white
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
       

        {/* MAP AREA */}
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
            amount: 0.15,
          }}
          transition={{
            duration: 0.65,
          }}
          className="
            mt-10
            grid
            overflow-hidden
            rounded-[4px]
            border
            border-slate-200

            lg:grid-cols-[0.72fr_1.28fr]
          "
        >
          {/* LOCATION INFO */}
          <div
            className="
              flex
              flex-col
              justify-between
              bg-[#003F24]
              p-7

              sm:p-8

              lg:p-10
            "
          >
            <div>
              <div
                className="
                  flex
                  h-[52px]
                  w-[52px]
                  items-center
                  justify-center
                  rounded-[4px]
                  bg-[#1FB51B]
                  text-white
                "
              >
                <MapPin
                  size={23}
                  strokeWidth={1.8}
                />
              </div>

              <h3
                className="
                  mt-7
                  text-[28px]
                  font-semibold
                  leading-[1.2]
                  text-white
                "
              >
                eFarming Somalia
              </h3>

              <p
                className="
                  mt-4
                  text-[15px]
                  leading-7
                  text-white/70
                "
              >
                KM5-Zoobe Road
                <br />
                Hodan District
                <br />
                Mogadishu, Somalia
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=KM5+Zoobe+Road+Hodan+Mogadishu+Somalia"
              target="_blank"
              rel="noreferrer"
              className="
                group
                mt-8
                inline-flex
                h-[48px]
                w-fit
                items-center
                justify-center
                gap-2
                rounded-full
                bg-[#1FB51B]
                px-6
                text-[14px]
                font-semibold
                text-white
                transition-all
                duration-300

                hover:bg-white
                hover:text-[#003F24]
              "
            >
              Get Directions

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
            </a>
          </div>

          {/* MAP */}
          <div
            className="
              min-h-[420px]
              bg-[#F7F8F7]

              lg:min-h-[520px]
            "
          >
            <iframe
              title="eFarming Somalia location"
              src="https://www.google.com/maps?q=KM5%20Zoobe%20Road%20Hodan%20Mogadishu%20Somalia&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="
                h-full
                min-h-[420px]
                w-full
                border-0

                lg:min-h-[520px]
              "
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactMap