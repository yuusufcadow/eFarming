import {
  useEffect,
  useState,
} from "react"

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react"

import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom"

import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6"

import logo from "../assets/logo.jpg"

interface NavItem {
  label: string
  path: string
}

const navLinks: NavItem[] = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About",
    path: "/about",
  },
  {
    label: "Services",
    path: "/services",
  },
  {
    label: "Projects",
    path: "/projects",
  },
  {
    label: "Impact",
    path: "/impact",
  },
]

export default function Navbar() {
  const [
    mobileOpen,
    setMobileOpen,
  ] = useState(false)

  const [
    scrolled,
    setScrolled,
  ] = useState(false)

  const location =
    useLocation()

  /* =========================
     SCROLL
  ========================== */
  useEffect(() => {
    const handleScroll =
      () => {
        setScrolled(
          window.scrollY > 30
        )
      }

    handleScroll()

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      }
    )

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      )
    }
  }, [])

  /* =========================
     CLOSE MOBILE ON ROUTE
  ========================== */
  useEffect(() => {
    setMobileOpen(
      false
    )
  }, [
    location.pathname,
  ])

  /* =========================
     BODY SCROLL LOCK
  ========================== */
  useEffect(() => {
    document.body.style.overflow =
      mobileOpen
        ? "hidden"
        : ""

    return () => {
      document.body.style.overflow =
        ""
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className="
          fixed
          left-0
          top-0
          z-50
          w-full
        "
      >
        {/* =========================
            TOP CONTACT BAR
        ========================== */}
        <div
          className={`
            hidden
            overflow-hidden
            bg-[#003f24]
            transition-all
            duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]

            md:block

            ${
              scrolled
                ? `
                  h-0
                  opacity-0
                `
                : `
                  h-[42px]
                  opacity-100
                `
            }
          `}
        >
          <div
            className="
              container
              mx-auto
              flex
              h-full
              items-center
              justify-between
              px-4

              sm:px-6

              lg:px-8
            "
          >
            {/* CONTACT INFORMATION */}
            <div
              className="
                flex
                items-center
                gap-5

                lg:gap-7
              "
            >
              {/* EMAIL */}
              <a
                href="mailto:info@efarmingsom.com"
                className="
                  flex
                  items-center
                  gap-2
                  text-[12px]
                  font-medium
                  text-white/90
                  transition-colors
                  duration-300

                  hover:text-white
                "
              >
                <Mail
                  size={15}
                  strokeWidth={1.8}
                />

                <span
                  className="
                    hidden

                    lg:inline
                  "
                >
                  info@efarmingsom.com
                </span>
              </a>

              {/* PHONE */}
              <a
                href="tel:+252619861935"
                className="
                  flex
                  items-center
                  gap-2
                  text-[12px]
                  font-medium
                  text-white/90
                  transition-colors
                  duration-300

                  hover:text-white
                "
              >
                <Phone
                  size={15}
                  strokeWidth={1.8}
                />

                <span>
                  +252 619 861935
                </span>
              </a>

              {/* LOCATION */}
              <div
                className="
                  hidden
                  items-center
                  gap-2
                  text-[12px]
                  font-medium
                  text-white/90

                  xl:flex
                "
              >
                <MapPin
                  size={15}
                  strokeWidth={1.8}
                />

                <span>
                  KM5-Zoobe Road,
                  Hodan District,
                  Mogadishu
                </span>
              </div>
            </div>

            {/* SOCIAL MEDIA */}
            <div
              className="
                flex
                items-center
                gap-2
              "
            >
              <a
                href="#"
                aria-label="Facebook"
                className="
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-[4px]
                  bg-[#006B2D]
                  text-white
                  transition-all
                  duration-300

                  hover:bg-[#003F24]
                "
              >
                <FaFacebookF
                  size={12}
                />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-[4px]
                  bg-[#006B2D]
                  text-white
                  transition-all
                  duration-300

                  hover:bg-[#003F24]
                "
              >
                <FaInstagram
                  size={13}
                />
              </a>

              <a
                href="#"
                aria-label="X"
                className="
                  flex
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-[4px]
                  bg-[#006B2D]
                  text-white
                  transition-all
                  duration-300

                  hover:bg-[#003F24]
                "
              >
                <FaXTwitter
                  size={12}
                />
              </a>
            </div>
          </div>
        </div>

        {/* =========================
            MAIN NAVBAR
        ========================== */}
        <div
          className="
            border-b
            border-slate-100
            bg-white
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
                h-[76px]
                grid-cols-[auto_1fr_auto]
                items-center
                gap-5

                lg:h-[82px]
                lg:gap-8
              "
            >
              {/* =========================
                  LOGO
              ========================== */}
              <Link
                to="/"
                className="
                  flex
                  shrink-0
                  items-center
                "
              >
                <img
                  src={logo}
                  alt="eFarming Somalia"
                  className="
                    h-[46px]
                    w-auto
                    object-contain

                    sm:h-[50px]

                    lg:h-[54px]
                  "
                />
              </Link>

              {/* =========================
                  DESKTOP NAVIGATION
              ========================== */}
              <nav
                className="
                  hidden
                  h-full
                  items-center
                  justify-center
                  gap-1

                  lg:flex
                "
              >
                {navLinks.map(
                  (
                    item
                  ) => (
                    <NavLink
                      key={
                        item.path
                      }
                      to={
                        item.path
                      }
                      end={
                        item.path ===
                        "/"
                      }
                      className={({
                        isActive,
                      }) => `
                        relative
                        flex
                        h-full
                        items-center
                        px-4
                        text-[14px]
                        font-medium
                        tracking-[-0.01em]
                        transition-colors
                        duration-300

                        after:absolute
                        after:bottom-0
                        after:left-1/2
                        after:h-[2px]
                        after:-translate-x-1/2
                        after:bg-[#1FB51B]
                        after:transition-all
                        after:duration-300

                        ${
                          isActive
                            ? `
                              text-[#1FB51B]
                              after:w-[28px]
                            `
                            : `
                              text-[#202124]
                              after:w-0

                              hover:text-[#1FB51B]
                              hover:after:w-[28px]
                            `
                        }
                      `}
                    >
                      {
                        item.label
                      }
                    </NavLink>
                  )
                )}
              </nav>

              {/* =========================
                  DESKTOP CTA
              ========================== */}
              <div
                className="
                  hidden
                  items-center
                  justify-end

                  lg:flex
                "
              >
                <Link
                  to="/contact"
                  className="
                    group
                    inline-flex
                    h-[46px]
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

                    hover:bg-[#006B2D]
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
              </div>

              {/* =========================
                  MOBILE MENU BUTTON
              ========================== */}
              <div
                className="
                  flex
                  justify-end

                  lg:hidden
                "
              >
                <button
                  type="button"
                  onClick={() =>
                    setMobileOpen(
                      true
                    )
                  }
                  aria-label="Open navigation"
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#1FB51B]/20
                    bg-[#1FB51B]/[0.06]
                    text-[#006B2D]
                    transition-all
                    duration-300

                    hover:border-[#1FB51B]
                    hover:bg-[#1FB51B]
                    hover:text-white
                  "
                >
                  <Menu
                    size={21}
                    strokeWidth={1.8}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =========================
          MOBILE BACKDROP
      ========================== */}
      <div
        onClick={() =>
          setMobileOpen(
            false
          )
        }
        className={`
          fixed
          inset-0
          z-[60]
          bg-black/30
          backdrop-blur-[2px]
          transition-all
          duration-500

          lg:hidden

          ${
            mobileOpen
              ? `
                visible
                opacity-100
              `
              : `
                invisible
                opacity-0
              `
          }
        `}
      />

      {/* =========================
          MOBILE DRAWER
      ========================== */}
      <aside
        className={`
          fixed
          right-0
          top-0
          z-[70]
          flex
          h-dvh
          w-[86%]
          max-w-[360px]
          flex-col
          bg-white
          shadow-[-16px_0_45px_rgba(0,0,0,0.14)]
          transition-transform
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]

          lg:hidden

          ${
            mobileOpen
              ? `
                translate-x-0
              `
              : `
                translate-x-full
              `
          }
        `}
      >
        {/* MOBILE HEADER */}
        <div
          className="
            flex
            h-[76px]
            shrink-0
            items-center
            justify-between
            border-b
            border-slate-100
            px-5
          "
        >
          <Link
            to="/"
            onClick={() =>
              setMobileOpen(
                false
              )
            }
          >
            <img
              src={logo}
              alt="eFarming Somalia"
              className="
                h-[46px]
                w-auto
                object-contain
              "
            />
          </Link>

          <button
            type="button"
            onClick={() =>
              setMobileOpen(
                false
              )
            }
            aria-label="Close navigation"
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              bg-[#1FB51B]/10
              text-[#006B2D]
              transition-all
              duration-300

              hover:bg-[#1FB51B]
              hover:text-white
            "
          >
            <X
              size={20}
              strokeWidth={1.8}
            />
          </button>
        </div>

        {/* =========================
            MOBILE LINKS
        ========================== */}
        <div
          className="
            flex
            flex-1
            flex-col
            overflow-y-auto
            px-5
            py-5
          "
        >
          <nav
            className="
              flex
              flex-col
            "
          >
            {navLinks.map(
              (
                item,
                index
              ) => (
                <NavLink
                  key={
                    item.path
                  }
                  to={
                    item.path
                  }
                  end={
                    item.path ===
                    "/"
                  }
                  onClick={() =>
                    setMobileOpen(
                      false
                    )
                  }
                  style={{
                    transitionDelay:
                      mobileOpen
                        ? `${index * 45}ms`
                        : "0ms",
                  }}
                  className={({
                    isActive,
                  }) => `
                    group
                    flex
                    items-center
                    justify-between
                    border-b
                    border-slate-100
                    py-[18px]
                    text-[16px]
                    font-medium
                    transition-all
                    duration-500

                    ${
                      mobileOpen
                        ? `
                          translate-x-0
                          opacity-100
                        `
                        : `
                          translate-x-6
                          opacity-0
                        `
                    }

                    ${
                      isActive
                        ? `
                          text-[#1FB51B]
                        `
                        : `
                          text-[#202124]

                          hover:text-[#1FB51B]
                        `
                    }
                  `}
                >
                  {
                    item.label
                  }

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.7}
                    className="
                      text-slate-300
                      transition-all
                      duration-300

                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5
                      group-hover:text-[#1FB51B]
                    "
                  />
                </NavLink>
              )
            )}
          </nav>

          {/* =========================
              MOBILE BOTTOM
          ========================== */}
          <div
            className="
              mt-auto
              pt-7
            "
          >
            <Link
              to="/contact"
              onClick={() =>
                setMobileOpen(
                  false
                )
              }
              className="
                group
                flex
                h-[48px]
                w-full
                items-center
                justify-center
                gap-2
                rounded-full
                bg-[#1FB51B]
                px-6
                text-[14px]
                font-semibold
                text-white
                transition-colors
                duration-300

                hover:bg-[#006B2D]
              "
            >
              Contact Us

              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
              />
            </Link>

            {/* SOCIAL ICONS ONLY */}
            <div
              className="
                mt-5
                flex
                items-center
                justify-center
                gap-2
              "
            >
              <a
                href="#"
                aria-label="Facebook"
                className="
                  flex
                  h-9
                  w-9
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
                <FaFacebookF
                  size={13}
                />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="
                  flex
                  h-9
                  w-9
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
                <FaInstagram
                  size={14}
                />
              </a>

              <a
                href="#"
                aria-label="X"
                className="
                  flex
                  h-9
                  w-9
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
                <FaXTwitter
                  size={13}
                />
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}