import type {
  ElementType,
} from "react"

import {
  BrainCircuit,
  Handshake,
  Leaf,
  Sprout,
  Users,
  Waypoints,
} from "lucide-react"

interface FeatureItem {
  title: string
  description: string
  icon: ElementType
}

const features: FeatureItem[] = [
  {
    title:
      "Farmer-Centered Solutions",

    description:
      "We put farmers at the center of everything we do, creating practical solutions that respond to real agricultural needs and strengthen sustainable livelihoods.",

    icon: Users,
  },

  {
    title:
      "Technology-Driven Agriculture",

    description:
      "We combine agriculture with digital technology, data, advisory tools, and innovative solutions that help farmers make smarter and more informed decisions.",

    icon: BrainCircuit,
  },

  {
    title:
      "Climate-Smart Farming",

    description:
      "We promote resilient and sustainable farming practices that help farmers adapt to environmental challenges while improving long-term productivity.",

    icon: Leaf,
  },

  {
    title:
      "Strong Market Linkages",

    description:
      "We connect farmers with buyers, suppliers, financial institutions, and agricultural markets to create stronger and more sustainable value chains.",

    icon: Waypoints,
  },

  {
    title:
      "Inclusive Opportunities",

    description:
      "We create opportunities for farmers, women, and youth through training, digital access, agribusiness development, and inclusive agricultural programs.",

    icon: Sprout,
  },

  {
    title:
      "Strategic Partnerships",

    description:
      "We work with trusted institutions and agricultural partners to expand innovation, strengthen services, and create greater impact across Somalia.",

    icon: Handshake,
  },
]

function WhyChooseUs() {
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
        {/* HEADER */}
        <div
          className="
            max-w-[820px]
          "
        >
          {/* BADGE */}
          <div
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
              text-[#474646]

              sm:text-xs
            "
          >
            Why Choose eFarming
          </div>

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
            Building Better  Agriculture<br/>
            Through Innovation.
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-5
              max-w-[720px]
              text-[16px]
              leading-7
              text-[#5F6368]

              sm:text-[17px]
              sm:leading-8
            "
          >
            We combine agricultural expertise,
            digital innovation, farmer-centered
            services, and strong partnerships to
            create practical solutions that improve
            productivity, market access, resilience,
            and sustainable livelihoods.
          </p>
        </div>

        {/* FEATURES */}
        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-4

            sm:mt-12

            md:grid-cols-2

            xl:grid-cols-3
          "
        >
          {features.map(
            (feature) => {
              const Icon =
                feature.icon

              return (
                <article
                  key={
                    feature.title
                  }
                  className="
                    group
                    rounded-[4px]
                    border
                    border-slate-200
                    bg-white
                    p-6
                    transition-all
                    duration-300

                    hover:border-[#1FB51B]/40

                    sm:p-7

                    lg:p-8
                  "
                >
                  {/* ICON */}
                  <div
                    className="
                      flex
                      h-[54px]
                      w-[54px]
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
                      size={24}
                      strokeWidth={
                        1.8
                      }
                    />
                  </div>

                  {/* TITLE */}
                  <h3
                    className="
                      mt-7
                      text-[20px]
                      font-semibold
                      leading-[1.3]
                      tracking-[-0.02em]
                      text-[#111111]
                      transition-colors
                      duration-300

                      group-hover:text-[#1FB51B]

                      sm:text-[21px]
                    "
                  >
                    {
                      feature.title
                    }
                  </h3>

                  {/* DESCRIPTION */}
                  <p
                    className="
                      mt-4
                      text-[15px]
                      leading-7
                      text-[#5F6368]

                      sm:text-[16px]
                    "
                  >
                    {
                      feature.description
                    }
                  </p>
                </article>
              )
            }
          )}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs