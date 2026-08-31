import type {
  ElementType,
} from "react"

import {
  Mail,
  MapPin,
  Phone,
  Globe2,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

interface ContactItem {
  title: string
  value: string
  secondary?: string
  href?: string
  secondaryHref?: string
  icon: ElementType
}

const contactItems: ContactItem[] = [
  {
    title:
      "Call Us",

    value:
      "+252 619 861935",

    secondary:
      "+252 613 233586",

    href:
      "tel:+252619861935",

    secondaryHref:
      "tel:+252613233586",

    icon:
      Phone,
  },

  {
    title:
      "Email Us",

    value:
      "info@efarmingsom.com",

    href:
      "mailto:info@efarmingsom.com",

    icon:
      Mail,
  },

  {
    title:
      "Visit Us",

    value:
      "KM5-Zoobe Road",

    secondary:
      "Hodan District, Mogadishu",

    icon:
      MapPin,
  },

  {
    title:
      "Website",

    value:
      "www.efarmingsom.com",

    href:
      "https://www.efarmingsom.com",

    icon:
      Globe2,
  },
]

function ContactInfo() {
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
              tracking-[0.02em]
              text-[#006B2D]

              sm:text-xs
            "
          >
            Get In Touch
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
            We&apos;re Here to Help
            You Move Agriculture Forward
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
            Whether you are a farmer,
            agribusiness, development
            organization, institution,
            or potential partner, our
            team is ready to connect
            and explore how we can work
            together.
          </p>
        </motion.div>

        {/* INFO CARDS */}
        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-4

            sm:mt-12
            sm:grid-cols-2

            lg:grid-cols-4
          "
        >
          {contactItems.map(
            (
              item,
              index
            ) => {
              const Icon =
                item.icon

              return (
                <motion.article
                  key={
                    item.title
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
                    rounded-[4px]
                    border
                    border-slate-200
                    bg-white
                    p-6
                    transition-colors
                    duration-300

                    hover:border-[#1FB51B]/50
                  "
                >
                  {/* ICON */}
                  <div
                    className="
                      flex
                      h-[52px]
                      w-[52px]
                      items-center
                      justify-center
                      rounded-[4px]
                      border
                      border-slate-200
                      bg-[#F7F8F7]
                      text-[#003F24]
                      transition-all
                      duration-300

                      group-hover:border-[#1FB51B]
                      group-hover:bg-[#1FB51B]
                      group-hover:text-white
                    "
                  >
                    <Icon
                      size={23}
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* TITLE */}
                  <h3
                    className="
                      mt-6
                      text-[18px]
                      font-semibold
                      text-[#111111]
                      transition-colors
                      duration-300

                      group-hover:text-[#1FB51B]
                    "
                  >
                    {item.title}
                  </h3>

                  {/* VALUE */}
                  {item.href ? (
                    <a
                      href={item.href}
                      target={
                        item.title ===
                        "Website"
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        item.title ===
                        "Website"
                          ? "noreferrer"
                          : undefined
                      }
                      className="
                        mt-3
                        block
                        break-words
                        text-[14px]
                        leading-6
                        text-[#5F6368]
                        transition-colors
                        duration-300

                        hover:text-[#1FB51B]
                      "
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p
                      className="
                        mt-3
                        text-[14px]
                        leading-6
                        text-[#5F6368]
                      "
                    >
                      {item.value}
                    </p>
                  )}

                  {/* SECONDARY */}
                  {item.secondary && (
                    item.secondaryHref ? (
                      <a
                        href={
                          item.secondaryHref
                        }
                        className="
                          mt-1
                          block
                          text-[14px]
                          leading-6
                          text-[#5F6368]
                          transition-colors
                          duration-300

                          hover:text-[#1FB51B]
                        "
                      >
                        {
                          item.secondary
                        }
                      </a>
                    ) : (
                      <p
                        className="
                          mt-1
                          text-[14px]
                          leading-6
                          text-[#5F6368]
                        "
                      >
                        {
                          item.secondary
                        }
                      </p>
                    )
                  )}
                </motion.article>
              )
            }
          )}
        </div>
      </div>
    </section>
  )
}

export default ContactInfo