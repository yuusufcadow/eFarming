import { motion } from "framer-motion"

import {
  ArrowUpRight,
} from "lucide-react"

import {
  Link,
} from "react-router-dom"

import {
  Autoplay,
  EffectFade,
  Pagination,
} from "swiper/modules"

import {
  Swiper,
  SwiperSlide,
} from "swiper/react"

import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/pagination"

import heroOne from "../assets/heroimage.jpg"
import heroTwo from "../assets/clean.jpg"
import heroThree from "../assets/heimage.webp"

interface HeroSlide {
  image: string
  badge: string
  title: string
  titleSecond: string
  description: string
  secondaryButton: string
  secondaryPath: string
}

const slides: HeroSlide[] = [
  {
    image: heroOne,

    badge:
      "Agriculture • Technology • Innovation",

    title:
      "Empowering Farmers",

    titleSecond:
      "Building a Better Future",

    description:
      "eFarming Somalia is a Somali-led AgriTech and agribusiness solutions company established in 2021, transforming agriculture through technology, innovation, farmer-centered services, and stronger market linkages.",

    secondaryButton:
      "Our Work",

    secondaryPath:
      "/projects",
  },

  {
    image: heroTwo,

    badge:
      "Digital Agriculture • Smart Farming",

    title:
      "Technology for",

    titleSecond:
      "Smarter Farming",

    description:
      "We connect farmers with digital-first agricultural solutions, practical training, quality inputs, advisory services, precision farming tools, financial access, and market opportunities designed to improve productivity and livelihoods.",

    secondaryButton:
      "Our Services",

    secondaryPath:
      "/services",
  },

  {
    image: heroThree,

    badge:
      "Climate-Smart • Inclusive • Sustainable",

    title:
      "Growing Today for",

    titleSecond:
      "Tomorrow's Generation",

    description:
      "Our climate-smart approach helps farmers build more resilient and productive livelihoods while expanding opportunities for women and youth and supporting sustainable food systems across farming communities in Somalia.",

    secondaryButton:
      "Our Initiatives",

    secondaryPath:
      "/initiatives",
  },
]

export default function Home() {
  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#003F24]
      "
    >
      <section
        className="
          relative
          h-screen
          min-h-[680px]
          w-full
        "
      >
        <Swiper
          modules={[
            Autoplay,
            EffectFade,
            Pagination,
          ]}
          effect="fade"
          fadeEffect={{
            crossFade: true,
          }}
          loop
          speed={1200}
          autoplay={{
            delay: 6000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          className="
            h-full
            w-full

            [&_.swiper-pagination]:!bottom-8

            [&_.swiper-pagination-bullet]:!mx-[5px]
            [&_.swiper-pagination-bullet]:!h-[9px]
            [&_.swiper-pagination-bullet]:!w-[9px]
            [&_.swiper-pagination-bullet]:!bg-white
            [&_.swiper-pagination-bullet]:!opacity-40
            [&_.swiper-pagination-bullet]:!transition-all
            [&_.swiper-pagination-bullet]:!duration-300

            [&_.swiper-pagination-bullet-active]:!bg-[#74C947]
            [&_.swiper-pagination-bullet-active]:!opacity-100
          "
        >
          {slides.map((slide) => (
            <SwiperSlide
              key={slide.title}
              className="
                relative
                h-full
                w-full
              "
            >
              {({ isActive }) => (
                <div
                  className="
                    relative
                    h-full
                    w-full
                  "
                >
                  {/* =========================
                      BACKGROUND IMAGE
                  ========================== */}
                  <div
                    className="
                      absolute
                      inset-0
                      overflow-hidden
                    "
                  >
                    <motion.img
                      src={slide.image}
                      alt={`${slide.title} ${slide.titleSecond}`}
                      initial={{
                        scale: 1.06,
                      }}
                      animate={{
                        scale:
                          isActive
                            ? 1
                            : 1.06,
                      }}
                      transition={{
                        duration: 7,
                        ease: "easeOut",
                      }}
                      className="
                        h-full
                        w-full
                         object-cover object-[10%_40%]
                      "
                    />

                    {/* Green overlay */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-[#003F24]/50
                      "
                    />

                    {/* Stronger left area for text */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-r
                        from-[#002A18]/90
                        via-[#003F24]/60
                        to-[#003F24]/10
                      "
                    />

                    {/* Top / bottom depth */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-b
                        from-black/15
                        via-transparent
                        to-black/30
                      "
                    />
                  </div>

                  {/* =========================
                      HERO CONTENT
                  ========================== */}
                  <div
                    className="
                      container
                      relative
                      z-10
                      mx-auto
                      flex
                      h-full
                      items-center
                      px-4
                      pt-[80px]

                      sm:px-6

                      lg:px-8
                    "
                  >
                    <div
                      className="
                        flex
                        w-full
                        flex-col
                        items-start
                        text-left

                        md:w-[86%]

                        lg:w-[76%]

                        xl:w-[70%]
                      "
                    >
                      {/* BADGE */}
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 18,
                        }}
                        animate={{
                          opacity:
                            isActive
                              ? 1
                              : 0,

                          y:
                            isActive
                              ? 0
                              : 18,
                        }}
                        transition={{
                          duration: 0.6,
                          delay: 0.15,
                        }}
                        className="
                          inline-flex
                          items-center
                          rounded-full
                          border
                          border-[#74C947]/80
                          bg-white/[0.06]
                          px-4
                          py-2
                          text-[11px]
                          font-medium
                          tracking-[0.02em]
                          text-white
                          backdrop-blur-md

                          sm:text-xs
                        "
                      >
                        {slide.badge}
                      </motion.div>

                      {/* =========================
                          TITLE
                      ========================== */}
                      <motion.h1
                        initial={{
                          opacity: 0,
                          y: 35,
                        }}
                        animate={{
                          opacity:
                            isActive
                              ? 1
                              : 0,

                          y:
                            isActive
                              ? 0
                              : 35,
                        }}
                        transition={{
                          duration: 0.8,
                          delay: 0.25,
                          ease: [
                            0.22,
                            1,
                            0.36,
                            1,
                          ],
                        }}
                        className="
                          mt-6
                          text-[42px]
                          font-semibold
                          leading-[1.04]
                          tracking-[-0.045em]
                          text-white

                          sm:text-[54px]

                          md:text-[62px]

                          lg:text-[68px]

                          xl:text-[74px]
                        "
                      >
                        {slide.title}

                        <br />

                        {slide.titleSecond}
                      </motion.h1>

                      {/* =========================
                          DESCRIPTION
                      ========================== */}
                      <motion.p
                        initial={{
                          opacity: 0,
                          y: 25,
                        }}
                        animate={{
                          opacity:
                            isActive
                              ? 1
                              : 0,

                          y:
                            isActive
                              ? 0
                              : 25,
                        }}
                        transition={{
                          duration: 0.7,
                          delay: 0.4,
                        }}
                        className="
                          mt-6
                          max-w-[700px]
                          text-[16px]
                          font-normal
                          leading-[1.8]
                          text-white/85

                          sm:text-[17px]

                          md:text-[18px]

                          lg:text-[18px]
                          lg:leading-[1.85]
                        "
                      >
                        {slide.description}
                      </motion.p>

                      {/* =========================
                          BUTTONS
                      ========================== */}
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 20,
                        }}
                        animate={{
                          opacity:
                            isActive
                              ? 1
                              : 0,

                          y:
                            isActive
                              ? 0
                              : 20,
                        }}
                        transition={{
                          duration: 0.7,
                          delay: 0.52,
                        }}
                        className="
                          mt-8
                          flex
                          flex-wrap
                          items-center
                          gap-3
                        "
                      >
                        {/* ABOUT US
                            Always first
                            Always primary
                        */}
                        <Link
                          to="/about"
                          className="
                            group
                            inline-flex
                            h-[48px]
                            min-w-[150px]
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
                          About Us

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

                        {/* SECONDARY
                            Changes per slide
                        */}
                        <Link
                          to={slide.secondaryPath}
                          className="
                            group
                            inline-flex
                            h-[48px]
                            min-w-[150px]
                            items-center
                            justify-center
                            gap-2
                            rounded-full
                            border
                            border-white/70
                            bg-transparent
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
                          {slide.secondaryButton}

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
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </main>
  )
}