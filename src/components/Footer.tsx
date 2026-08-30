import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6"

import {
  Link,
} from "react-router-dom"

import logo from "../assets/logo.jpg"

const footerLinks = [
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
  {
    label: "Contact",
    path: "/contact",
  },
]

const serviceLinks = [
  "Agro Inputs & Farm Supplies",
  "Farmer Capacity Building",
  "Market Linkages",
  "Agricultural Advisory",
  "Agri-FinTech Solutions",
  "Soil & Crop Health Services",
]

function Footer() {
  const currentYear =
    new Date().getFullYear()

  return (
    <footer
      className="
        bg-[#003F24]
        text-white
      "
    >
      {/* =====================================
          TOP CTA
      ====================================== */}
      <div
        className="
          border-b
          border-white/10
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
              flex
              flex-col
              gap-7
              py-10

              sm:py-12

              lg:flex-row
              lg:items-center
              lg:justify-between
            "
          >
            {/* CONTENT */}
            <div
              className="
                max-w-[720px]
              "
            >
              <span
                className="
                  inline-flex
                  items-center
                  rounded-full
                  border
                  border-[#74C947]
                  bg-transparent
                  px-4
                  py-2
                  text-[11px]
                  font-medium
                  tracking-[0.02em]
                  text-white

                  sm:text-xs
                "
              >
                Grow With eFarming
              </span>

              <h2
                className="
                  mt-5
                  text-[28px]
                  font-semibold
                  leading-[1.15]
                  tracking-[-0.03em]
                  text-white

                  sm:text-[34px]

                  lg:text-[40px]
                "
              >
                Building a Stronger Future
                for Somali Agriculture
              </h2>
            </div>

            {/* CTA */}
            <Link
              to="/contact"
              className="
                group
                inline-flex
                h-[48px]
                w-fit
                shrink-0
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
        </div>
      </div>

      {/* =====================================
          MAIN FOOTER
      ====================================== */}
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
            py-12

            sm:py-14

            md:grid-cols-2

            lg:grid-cols-[1.35fr_0.7fr_1fr_1fr]
            lg:gap-12
            lg:py-16
          "
        >
          {/* =====================================
              BRAND
          ====================================== */}
          <div>
            <Link
              to="/"
              className="
                inline-flex
                items-center
              "
            >
              <div
                className="
                  overflow-hidden
                  rounded-[4px]
                  bg-white
                  px-3
                  py-2
                "
              >
                <img
                  src={logo}
                  alt="eFarming Somalia"
                  className="
                    h-[50px]
                    w-auto
                    object-contain
                  "
                />
              </div>
            </Link>

            <p
              className="
                mt-6
                max-w-[390px]
                text-[15px]
                leading-7
                text-white/65
              "
            >
              eFarming Somalia is a
              Somali-led AgriTech and
              agribusiness solutions company
              transforming agriculture through
              technology, innovation,
              farmer-centered services, and
              stronger market linkages.
            </p>

            {/* SOCIAL MEDIA */}
            <div
              className="
                mt-6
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
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/15
                  text-white
                  transition-all
                  duration-300

                  hover:border-[#1FB51B]
                  hover:bg-[#1FB51B]
                "
              >
                <FaFacebookF
                  size={14}
                />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/15
                  text-white
                  transition-all
                  duration-300

                  hover:border-[#1FB51B]
                  hover:bg-[#1FB51B]
                "
              >
                <FaInstagram
                  size={15}
                />
              </a>

              <a
                href="#"
                aria-label="X"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/15
                  text-white
                  transition-all
                  duration-300

                  hover:border-[#1FB51B]
                  hover:bg-[#1FB51B]
                "
              >
                <FaXTwitter
                  size={14}
                />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/15
                  text-white
                  transition-all
                  duration-300

                  hover:border-[#1FB51B]
                  hover:bg-[#1FB51B]
                "
              >
                <FaLinkedinIn
                  size={14}
                />
              </a>
            </div>
          </div>

          {/* =====================================
              QUICK LINKS
          ====================================== */}
          <div>
            <h3
              className="
                text-[16px]
                font-semibold
                text-white
              "
            >
              Quick Links
            </h3>

            <nav
              className="
                mt-6
                flex
                flex-col
                items-start
                gap-3
              "
            >
              {footerLinks.map(
                (item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="
                      text-[14px]
                      text-white/65
                      transition-colors
                      duration-300

                      hover:text-[#74C947]
                    "
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>
          </div>

          {/* =====================================
              SERVICES
          ====================================== */}
          <div>
            <h3
              className="
                text-[16px]
                font-semibold
                text-white
              "
            >
              Our Services
            </h3>

            <div
              className="
                mt-6
                flex
                flex-col
                gap-3
              "
            >
              {serviceLinks.map(
                (service) => (
                  <Link
                    key={service}
                    to="/services"
                    className="
                      text-[14px]
                      leading-6
                      text-white/65
                      transition-colors
                      duration-300

                      hover:text-[#74C947]
                    "
                  >
                    {service}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* =====================================
              CONTACT
          ====================================== */}
          <div>
            <h3
              className="
                text-[16px]
                font-semibold
                text-white
              "
            >
              Get In Touch
            </h3>

            <div
              className="
                mt-6
                flex
                flex-col
                gap-5
              "
            >
              {/* PHONE */}
              <div
                className="
                  flex
                  items-start
                  gap-3
                "
              >
                <div
                  className="
                    mt-0.5
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/15
                    text-[#74C947]
                  "
                >
                  <Phone
                    size={15}
                    strokeWidth={1.8}
                  />
                </div>

                <div
                  className="
                    flex
                    flex-col
                    gap-1
                  "
                >
                  <a
                    href="tel:+252619861935"
                    className="
                      text-[14px]
                      text-white/70
                      transition-colors
                      duration-300

                      hover:text-white
                    "
                  >
                    +252 619 861935
                  </a>

                  <a
                    href="tel:+252613233586"
                    className="
                      text-[14px]
                      text-white/70
                      transition-colors
                      duration-300

                      hover:text-white
                    "
                  >
                    +252 613 233586
                  </a>
                </div>
              </div>

              {/* EMAIL */}
              <a
                href="mailto:info@efarmingsom.com"
                className="
                  group
                  flex
                  items-start
                  gap-3
                "
              >
                <div
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/15
                    text-[#74C947]
                  "
                >
                  <Mail
                    size={15}
                    strokeWidth={1.8}
                  />
                </div>

                <span
                  className="
                    pt-2
                    text-[14px]
                    text-white/70
                    transition-colors
                    duration-300

                    group-hover:text-white
                  "
                >
                  info@efarmingsom.com
                </span>
              </a>

              {/* LOCATION */}
              <div
                className="
                  flex
                  items-start
                  gap-3
                "
              >
                <div
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/15
                    text-[#74C947]
                  "
                >
                  <MapPin
                    size={15}
                    strokeWidth={1.8}
                  />
                </div>

                <p
                  className="
                    pt-1
                    text-[14px]
                    leading-6
                    text-white/70
                  "
                >
                  KM5-Zoobe Road,
                  <br />
                  Hodan District,
                  <br />
                  Mogadishu, Somalia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================
          BOTTOM FOOTER
      ====================================== */}
      <div
        className="
          border-t
          border-white/10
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
              flex
              flex-col
              gap-3
              py-5

              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <p
              className="
                text-[12px]
                text-white/50
              "
            >
              © {currentYear} eFarming Somalia.
              All rights reserved.
            </p>

            <div
              className="
                flex
                items-center
                gap-5
              "
            >
              <Link
                to="/privacy"
                className="
                  text-[12px]
                  text-white/50
                  transition-colors
                  duration-300

                  hover:text-white
                "
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className="
                  text-[12px]
                  text-white/50
                  transition-colors
                  duration-300

                  hover:text-white
                "
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer