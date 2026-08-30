import type {
  ElementType,
} from "react"

import {
  ArrowUpRight,
  CloudSun,
  GraduationCap,
  Network,
  Sprout,
  Store,
  Users,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

import {
  Link,
} from "react-router-dom"

import projectOne from "../../assets/grenwork.webp"
import projectTwo from "../../assets/heimage.webp"
import projectThree from "../../assets/heroimage.jpg"

interface ProjectItem {
  number: string
  title: string
  description: string
  metric: string
  metricLabel: string
  image: string
  icon: ElementType
}

const projects: ProjectItem[] = [
  {
    number: "01",

    title:
      "Smart Farming Infrastructure",

    description:
      "Supporting modern smart farming and greenhouse infrastructure while providing technical assistance, practical training, and stronger farming capacity.",

    metric:
      "150+",

    metricLabel:
      "Smart Farming Infrastructure",

    image:
      projectOne,

    icon:
      Sprout,
  },

  {
    number: "02",

    title:
      "Climate-Smart Agriculture Expansion",

    description:
      "Expanding climate-smart agricultural practices that strengthen resilience, improve productivity, and support more sustainable production systems.",

    metric:
      "6+",

    metricLabel:
      "Regions Reached",

    image:
      projectTwo,

    icon:
      CloudSun,
  },

  {
    number: "03",

    title:
      "Digital Agriculture Connectivity",

    description:
      "Connecting farmers with digital advisory, agricultural information, weather insights, market information, and technology-enabled support.",

    metric:
      "40K+",

    metricLabel:
      "Farmers Connected",

    image:
      projectThree,

    icon:
      Network,
  },

  {
    number: "04",

    title:
      "Integrated Farmer Empowerment",

    description:
      "Supporting farmers with quality inputs, practical training, agricultural advisory, financial access, and stronger market opportunities.",

    metric:
      "10K+",

    metricLabel:
      "Farmers Empowered",

    image:
      projectOne,

    icon:
      Users,
  },

  {
    number: "05",

    title:
      "Market & Value Chain Access",

    description:
      "Connecting farmers with buyers, markets, agribusiness networks, and opportunities that strengthen participation across agricultural value chains.",

    metric:
      "25K+",

    metricLabel:
      "Market Opportunities",

    image:
      projectTwo,

    icon:
      Store,
  },

  {
    number: "06",

    title:
      "Youth & Women Agribusiness Growth",

    description:
      "Supporting youth and women through agricultural entrepreneurship, practical training, capacity building, and inclusive agribusiness opportunities.",

    metric:
      "6+",

    metricLabel:
      "Regions Supported",

    image:
      projectThree,

    icon:
      GraduationCap,
  },
]

function ProjectsGrid() {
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
            Strategic Impact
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
            Projects Creating Real
            Agricultural Impact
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
            Our strategic projects combine
            technology, infrastructure,
            agricultural knowledge, market
            opportunities, and inclusive
            support to strengthen farmers
            and agricultural communities.
          </p>
        </motion.div>

        {/* PROJECTS GRID */}
        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-5

            sm:mt-12

            md:grid-cols-2

            xl:grid-cols-3
          "
        >
          {projects.map(
            (
              project,
              index
            ) => {
              const Icon =
                project.icon

              return (
                <motion.article
                  key={
                    project.title
                  }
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
                    duration: 0.6,
                    delay:
                      index * 0.05,
                  }}
                  className="
                    group
                    flex
                    h-full
                    flex-col
                    overflow-hidden
                    rounded-[4px]
                    border
                    border-slate-200
                    bg-white
                    transition-colors
                    duration-300

                    hover:border-[#1FB51B]/60
                  "
                >
                  {/* =========================
                      IMAGE
                  ========================== */}
                  <div
                    className="
                      relative
                      aspect-[16/10]
                      w-full
                      overflow-hidden
                      bg-[#F5F7F5]
                    "
                  >
                    <img
                      src={
                        project.image
                      }
                      alt={
                        project.title
                      }
                      className="
                        h-full
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        ease-out

                        group-hover:scale-[1.04]
                      "
                    />

                    {/* IMAGE OVERLAY */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-[#003F24]/25
                        via-transparent
                        to-transparent
                      "
                    />

                    {/* NUMBER */}
                    <span
                      className="
                        absolute
                        right-4
                        top-4
                        inline-flex
                        h-9
                        min-w-9
                        items-center
                        justify-center
                        rounded-full
                        bg-white
                        px-3
                        text-[11px]
                        font-semibold
                        text-[#006B2D]
                      "
                    >
                      {project.number}
                    </span>
                  </div>

                  {/* =========================
                      CONTENT
                  ========================== */}
                  <div
                    className="
                      flex
                      flex-1
                      flex-col
                      p-6

                      sm:p-7
                    "
                  >
                    {/* ICON */}
                    <div
                      className="
                        flex
                        h-[50px]
                        w-[50px]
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
                        size={22}
                        strokeWidth={1.8}
                      />
                    </div>

                    {/* TITLE */}
                    <h3
                      className="
                        mt-6
                        text-[21px]
                        font-semibold
                        leading-[1.3]
                        tracking-[-0.025em]
                        text-[#111111]
                        transition-colors
                        duration-300

                        group-hover:text-[#1FB51B]

                        sm:text-[23px]
                      "
                    >
                      {project.title}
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
                        project.description
                      }
                    </p>

                    {/* BOTTOM */}
                    <div
                      className="
                        mt-auto
                        pt-7
                      "
                    >
                      <div
                        className="
                          h-px
                          w-full
                          bg-slate-200
                        "
                      />

                      <div
                        className="
                          mt-5
                          flex
                          items-end
                          justify-between
                          gap-4
                        "
                      >
                        {/* METRIC */}
                        <div>
                          <p
                            className="
                              text-[28px]
                              font-semibold
                              leading-none
                              tracking-[-0.04em]
                              text-[#1FB51B]
                            "
                          >
                            {
                              project.metric
                            }
                          </p>

                          <p
                            className="
                              mt-2
                              text-[11px]
                              font-medium
                              leading-5
                              text-[#6B7280]
                            "
                          >
                            {
                              project.metricLabel
                            }
                          </p>
                        </div>

                        {/* LINK */}
                        <Link
                          to="/contact"
                          aria-label={`Learn more about ${project.title}`}
                          className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            border
                            border-slate-200
                            text-[#006B2D]
                            transition-all
                            duration-300

                            hover:border-[#1FB51B]
                            hover:bg-[#1FB51B]
                            hover:text-white
                          "
                        >
                          <ArrowUpRight
                            size={17}
                            strokeWidth={1.8}
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            }
          )}
        </div>
      </div>
    </section>
  )
}

export default ProjectsGrid