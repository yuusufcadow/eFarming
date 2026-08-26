import {
  useEffect,
  useState,
} from "react"

import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react"

import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom"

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
    label: "Initiatives",
    path: "/initiatives",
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

  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(
        window.scrollY > 10
      )
    }

    handleScroll()

    window.addEventListener(
      "scroll",
      handleScroll
    )

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      )
    }
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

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
      {/* NAVBAR */}
      <header
        className={`
          fixed
          left-0
          top-0
          z-50
          w-full
          bg-white
          transition-all
          duration-300

          ${
            scrolled
              ? `
                border-b
                border-slate-100
                shadow-[0_4px_20px_rgba(0,0,0,0.04)]
              `
              : `
                border-b
                border-transparent
              `
          }
        `}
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
              gap-6

              lg:h-[80px]
            "
          >
            {/* LOGO */}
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
                "
              />
            </Link>

            {/* DESKTOP NAV */}
            <nav
              className="
                hidden
                items-center
                justify-center
                gap-1

                lg:flex
              "
            >
              {navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({
                    isActive,
                  }) => `
                    relative
                    px-4
                    py-3
                    text-[15px]
                    font-medium
                    tracking-[-0.01em]
                    transition-colors
                    duration-300

                    ${
                      isActive
                        ? `
                          text-[#1FB51B]
                        `
                        : `
                          text-[#374151]
                          hover:text-[#1FB51B]
                        `
                    }
                  `}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* DESKTOP BUTTON */}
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
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-[#1FB51B]
                  px-6
                  py-3.5
                  text-sm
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

            {/* MOBILE BUTTON */}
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
                  setMobileOpen(true)
                }
                aria-label="Open navigation"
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
                <Menu
                  size={21}
                  strokeWidth={1.8}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE BACKDROP */}
      <div
        onClick={() =>
          setMobileOpen(false)
        }
        className={`
          fixed
          inset-0
          z-[60]
          bg-[#002A18]/40
          backdrop-blur-[3px]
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

      {/* MOBILE DRAWER */}
      <aside
        className={`
          fixed
          right-0
          top-0
          z-[70]
          flex
          h-dvh
          w-[88%]
          max-w-[380px]
          flex-col
          bg-white
          shadow-[-20px_0_60px_rgba(0,0,0,0.10)]
          transition-transform
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]

          lg:hidden

          ${
            mobileOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* MOBILE HEADER */}
        <div
          className="
            flex
            h-[78px]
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
              setMobileOpen(false)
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
              setMobileOpen(false)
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

        {/* MOBILE CONTENT */}
        <div
          className="
            flex
            flex-1
            flex-col
            overflow-y-auto
            px-5
            pb-6
            pt-6
          "
        >
          <p
            className="
              mb-3
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.16em]
              text-slate-400
            "
          >
            Menu
          </p>

          <nav className="flex flex-col">
            {navLinks.map(
              (
                item,
                index
              ) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() =>
                    setMobileOpen(false)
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
                    py-[17px]
                    transition-all
                    duration-500

                    ${
                      mobileOpen
                        ? `
                          translate-x-0
                          opacity-100
                        `
                        : `
                          translate-x-8
                          opacity-0
                        `
                    }

                    ${
                      isActive
                        ? "text-[#1FB51B]"
                        : "text-[#263238]"
                    }
                  `}
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-4
                    "
                  >
                    <span
                      className="
                        w-5
                        text-[10px]
                        font-medium
                        text-slate-300
                      "
                    >
                      {String(
                        index + 1
                      ).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <span
                      className="
                        text-[16px]
                        font-medium
                        tracking-[-0.015em]
                      "
                    >
                      {item.label}
                    </span>
                  </div>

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

          {/* MOBILE CONTACT */}
          <div className="mt-auto pt-8">
            <Link
              to="/contact"
              onClick={() =>
                setMobileOpen(false)
              }
              className="
                group
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-full
                bg-[#1FB51B]
                px-6
                py-3.5
                text-sm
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

            <p
              className="
                mt-4
                text-center
                text-[11px]
                text-slate-400
              "
            >
              Helping Farmers Win
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}