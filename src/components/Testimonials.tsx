import {
  useRef,
} from "react"

import {
  ArrowLeft,
  ArrowRight,
  Quote,
  Star,
  UserRound,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

import type {
  Swiper as SwiperType,
} from "swiper"

import {
  Autoplay,
  Pagination,
} from "swiper/modules"

import {
  Swiper,
  SwiperSlide,
} from "swiper/react"

import "swiper/css"
import "swiper/css/pagination"

interface TestimonialItem {
  name: string
  role: string
  location: string
  quote: string
}

const testimonials: TestimonialItem[] = [
  {
    name:
      "Ahmed Hassan",

    role:
      "Tomato Farmer",

    location:
      "Lower Shabelle",

    quote:
      "eFarming's smart irrigation support has helped me improve crop production while using water more efficiently. It has made a real difference in how I manage my farm.",
  },

  {
    name:
      "ZamZam Abdi",

    role:
      "Vegetable Farmer",

    location:
      "Bay Region",

    quote:
      "The market access support connected me with better opportunities for selling my produce. I can understand the market better and plan my farming activities with more confidence.",
  },

  {
    name:
      "Ismail Adan",

    role:
      "Farmer",

    location:
      "Galgaduud",

    quote:
      "The agricultural training introduced me to improved farming practices and practical techniques that have helped me manage production more effectively.",
  },

  {
    name:
      "Yusuf Ibrahim",

    role:
      "Grain Farmer",

    location:
      "Bakool",

    quote:
      "Access to timely agricultural and weather information helps me make better decisions about planting, farm management, and protecting my crops.",
  },

  {
    name:
      "Faarah Gedi",

    role:
      "Cooperative Leader",

    location:
      "Jubbaland",

    quote:
      "Working through stronger farmer networks has improved our access to agricultural inputs and created better opportunities for farmers in our community.",
  },

  {
    name:
      "Hassan Nur",

    role:
      "Fruit Grower",

    location:
      "Hirshabelle",

    quote:
      "The agricultural advisory support has helped me identify crop problems earlier and make better decisions to protect production and reduce unnecessary losses.",
  },
]

function ClientTestimonials() {
  const swiperRef =
    useRef<SwiperType | null>(
      null
    )

  return (
    <section
      className="
        bg-[#F5F8F5]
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
            gap-10

            lg:grid-cols-[0.72fr_1.28fr]
            lg:items-center
            lg:gap-14

            xl:gap-20
          "
        >
          {/* =========================
              LEFT CONTENT
          ========================== */}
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
              Client Testimonials
            </span>

            {/* TITLE */}
            <h2
              className="
                mt-6
                text-[36px]
                font-semibold
                leading-[1.08]
                tracking-[-0.035em]
                text-[#111111]

                sm:text-[44px]

                md:text-[48px]

                lg:text-[52px]
              "
            >
              What Our Clients
              Say About eFarming
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-5
                max-w-[540px]
                text-[16px]
                leading-8
                text-[#5F6368]

                sm:text-[17px]
              "
            >
              Hear from farmers and
              agricultural communities
              benefiting from practical
              support, technology,
              training, market access,
              and stronger agricultural
              services.
            </p>

            {/* IMPACT */}
            <div
              className="
                mt-8
                flex
                items-end
                gap-3
              "
            >
              <span
                className="
                  text-[42px]
                  font-semibold
                  leading-none
                  tracking-[-0.05em]
                  text-[#1FB51B]

                  sm:text-[50px]
                "
              >
                10K+
              </span>

              <span
                className="
                  pb-1
                  text-[14px]
                  font-medium
                  text-[#202124]

                  sm:text-[15px]
                "
              >
                Farmers Empowered
              </span>
            </div>
          </motion.div>

          {/* =========================
              RIGHT TESTIMONIAL
          ========================== */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30,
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
              duration: 0.7,
              ease: [
                0.22,
                1,
                0.36,
                1,
              ],
            }}
            className="
              min-w-0
            "
          >
            {/* =========================
                SWIPER
            ========================== */}
            <Swiper
              modules={[
                Autoplay,
                Pagination,
              ]}
              onSwiper={(
                swiper
              ) => {
                swiperRef.current =
                  swiper
              }}
              loop
              speed={700}
              autoplay={{
                delay: 5500,
                disableOnInteraction:
                  false,
                pauseOnMouseEnter:
                  true,
              }}
              pagination={{
                clickable: true,
              }}
              className="
                testimonial-swiper

                [&_.swiper-pagination]:!relative
                [&_.swiper-pagination]:!bottom-auto
                [&_.swiper-pagination]:!mt-6
                [&_.swiper-pagination]:!flex
                [&_.swiper-pagination]:!w-auto
                [&_.swiper-pagination]:!items-center
                [&_.swiper-pagination]:!justify-start

                [&_.swiper-pagination-bullet]:!m-0
                [&_.swiper-pagination-bullet]:!mr-2
                [&_.swiper-pagination-bullet]:!h-[7px]
                [&_.swiper-pagination-bullet]:!w-[7px]
                [&_.swiper-pagination-bullet]:!rounded-full
                [&_.swiper-pagination-bullet]:!bg-[#1FB51B]
                [&_.swiper-pagination-bullet]:!opacity-25
                [&_.swiper-pagination-bullet]:!transition-all
                [&_.swiper-pagination-bullet]:!duration-300

                [&_.swiper-pagination-bullet-active]:!w-[26px]
                [&_.swiper-pagination-bullet-active]:!opacity-100
              "
            >
              {testimonials.map(
                (
                  testimonial
                ) => (
                  <SwiperSlide
                    key={
                      testimonial.name
                    }
                    className="
                      h-auto
                    "
                  >
                    <article
                      className="
                        relative
                        flex
                        min-h-[410px]
                        flex-col
                        rounded-[4px]
                        border
                        border-slate-200
                        bg-white
                        p-6

                        sm:min-h-[430px]
                        sm:p-8

                        lg:p-9

                        xl:p-10
                      "
                    >
                      {/* =========================
                          USER
                      ========================== */}
                      <div
                        className="
                          flex
                          items-center
                          gap-4
                        "
                      >
                        {/* USER ICON */}
                        <div
                          className="
                            flex
                            h-[64px]
                            w-[64px]
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            border
                            border-[#1FB51B]/20
                            bg-[#1FB51B]/[0.07]
                            text-[#006B2D]

                            sm:h-[70px]
                            sm:w-[70px]
                          "
                        >
                          <UserRound
                            size={29}
                            strokeWidth={1.6}
                          />
                        </div>

                        {/* CLIENT INFORMATION */}
                        <div>
                          <h3
                            className="
                              text-[18px]
                              font-semibold
                              leading-tight
                              text-[#111111]

                              sm:text-[20px]
                            "
                          >
                            {
                              testimonial.name
                            }
                          </h3>

                          <p
                            className="
                              mt-2
                              text-[13px]
                              text-[#6B7280]

                              sm:text-[14px]
                            "
                          >
                            {
                              testimonial.role
                            }

                            <span
                              className="
                                mx-1.5
                                text-slate-300
                              "
                            >
                              •
                            </span>

                            {
                              testimonial.location
                            }
                          </p>
                        </div>
                      </div>

                      {/* DIVIDER */}
                      <div
                        className="
                          my-7
                          h-px
                          w-full
                          bg-slate-200

                          sm:my-8
                        "
                      />

                      {/* =========================
                          RATING
                      ========================== */}
                      <div
                        className="
                          flex
                          items-start
                          justify-between
                          gap-5
                        "
                      >
                        <div
                          className="
                            flex
                            items-center
                            gap-1
                          "
                        >
                          {Array.from({
                            length: 5,
                          }).map(
                            (
                              _,
                              index
                            ) => (
                              <Star
                                key={
                                  index
                                }
                                size={16}
                                strokeWidth={
                                  1.5
                                }
                                className="
                                  fill-[#1FB51B]
                                  text-[#1FB51B]
                                "
                              />
                            )
                          )}
                        </div>

                        <Quote
                          size={42}
                          strokeWidth={
                            1.3
                          }
                          className="
                            text-[#1FB51B]/20

                            sm:h-12
                            sm:w-12
                          "
                        />
                      </div>

                      {/* =========================
                          QUOTE
                      ========================== */}
                      <blockquote
                        className="
                          mt-6
                          max-w-[780px]
                          text-[17px]
                          font-normal
                          leading-8
                          tracking-[-0.01em]
                          text-[#34383D]

                          sm:text-[18px]
                          sm:leading-9

                          lg:text-[19px]
                        "
                      >
                        “
                        {
                          testimonial.quote
                        }
                        ”
                      </blockquote>
                    </article>
                  </SwiperSlide>
                )
              )}
            </Swiper>

            {/* =========================
                BOTTOM CONTROLS
            ========================== */}
            <div
              className="
                mt-5
                flex
                items-center
                justify-end
                gap-2

                sm:mt-6
              "
            >
              {/* PREVIOUS */}
              <button
                type="button"
                onClick={() =>
                  swiperRef.current?.slidePrev()
                }
                aria-label="Previous testimonial"
                className="
                  flex
                  h-[46px]
                  w-[46px]
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-slate-300
                  bg-transparent
                  text-[#003F24]
                  transition-all
                  duration-300

                  hover:border-[#1FB51B]
                  hover:bg-[#1FB51B]
                  hover:text-white
                "
              >
                <ArrowLeft
                  size={18}
                  strokeWidth={1.7}
                />
              </button>

              {/* NEXT */}
              <button
                type="button"
                onClick={() =>
                  swiperRef.current?.slideNext()
                }
                aria-label="Next testimonial"
                className="
                  flex
                  h-[46px]
                  w-[46px]
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-slate-300
                  bg-transparent
                  text-[#003F24]
                  transition-all
                  duration-300

                  hover:border-[#1FB51B]
                  hover:bg-[#1FB51B]
                  hover:text-white
                "
              >
                <ArrowRight
                  size={18}
                  strokeWidth={1.7}
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ClientTestimonials