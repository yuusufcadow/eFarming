import type {
  FormEvent,
} from "react"

import {
  useState,
} from "react"

import {
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react"

import {
  motion,
} from "framer-motion"

function ContactForm() {
  const [
    status,
    setStatus,
  ] = useState("")

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false)

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    const form =
      event.currentTarget

    const accessKey =
      import.meta.env
        .VITE_WEB3FORMS_ACCESS_KEY

    if (!accessKey) {
      setStatus(
        "Web3Forms access key is missing."
      )

      return
    }

    try {
      setIsSubmitting(true)

      setStatus(
        "Sending..."
      )

      const formData =
        new FormData(form)

      formData.append(
        "access_key",
        accessKey
      )

      formData.append(
        "subject",
        "New eFarming Website Enquiry"
      )

      formData.append(
        "from_name",
        "eFarming Somalia Website"
      )

      const response =
        await fetch(
          "https://api.web3forms.com/submit",
          {
            method:
              "POST",

            body:
              formData,
          }
        )

      const data =
        await response.json()

      if (data.success) {
        setStatus(
          "Thank you. Your message has been sent successfully."
        )

        form.reset()
      } else {
        setStatus(
          data.message ||
            "Something went wrong. Please try again."
        )
      }
    } catch {
      setStatus(
        "Unable to send your message. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className="
        bg-[#F8FAF8]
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
        <div
          className="
            grid
            gap-10

            lg:grid-cols-[0.75fr_1.25fr]
            lg:gap-16

            xl:gap-20
          "
        >
          {/* LEFT */}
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
              amount: 0.25,
            }}
            transition={{
              duration: 0.65,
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
              Send a Message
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

                lg:text-[50px]
              "
            >
              Let&apos;s Start a
              Conversation
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-5
                max-w-[520px]
                text-[16px]
                leading-8
                text-[#5F6368]

                sm:text-[17px]
              "
            >
              Tell us how we can support
              you. Our team can assist
              with agricultural services,
              projects, partnerships,
              farmer programs, technology,
              market access, and
              agribusiness opportunities.
            </p>

            {/* SMALL POINTS */}
            <div
              className="
                mt-7
                space-y-3
              "
            >
              {[
                "Agricultural services and farmer support",
                "Project and partnership enquiries",
                "Technology and market solutions",
              ].map(
                (item) => (
                  <div
                    key={item}
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.8}
                      className="
                        shrink-0
                        text-[#1FB51B]
                      "
                    />

                    <span
                      className="
                        text-[14px]
                        font-medium
                        text-[#333333]

                        sm:text-[15px]
                      "
                    >
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
          </motion.div>

          {/* FORM */}
          <motion.form
            onSubmit={
              handleSubmit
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
              duration: 0.65,
              delay: 0.08,
            }}
            className="
              rounded-[4px]
              border
              border-slate-200
              bg-white
              p-6

              sm:p-7

              lg:p-8
            "
          >
            {/* ROW */}
            <div
              className="
                grid
                gap-5

                sm:grid-cols-2
              "
            >
              {/* NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="
                    text-[13px]
                    font-semibold
                    text-[#222222]
                  "
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your full name"
                  className="
                    mt-2
                    h-[52px]
                    w-full
                    rounded-[4px]
                    border
                    border-slate-200
                    bg-white
                    px-4
                    text-[14px]
                    text-[#111111]
                    outline-none
                    transition-colors
                    duration-300

                    placeholder:text-slate-400

                    focus:border-[#1FB51B]
                  "
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="
                    text-[13px]
                    font-semibold
                    text-[#222222]
                  "
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Your email address"
                  className="
                    mt-2
                    h-[52px]
                    w-full
                    rounded-[4px]
                    border
                    border-slate-200
                    bg-white
                    px-4
                    text-[14px]
                    text-[#111111]
                    outline-none
                    transition-colors
                    duration-300

                    placeholder:text-slate-400

                    focus:border-[#1FB51B]
                  "
                />
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="
                    text-[13px]
                    font-semibold
                    text-[#222222]
                  "
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Your phone number"
                  className="
                    mt-2
                    h-[52px]
                    w-full
                    rounded-[4px]
                    border
                    border-slate-200
                    bg-white
                    px-4
                    text-[14px]
                    text-[#111111]
                    outline-none
                    transition-colors
                    duration-300

                    placeholder:text-slate-400

                    focus:border-[#1FB51B]
                  "
                />
              </div>

              {/* SUBJECT */}
              <div>
                <label
                  htmlFor="enquiry"
                  className="
                    text-[13px]
                    font-semibold
                    text-[#222222]
                  "
                >
                  Enquiry Type
                </label>

                <select
                  id="enquiry"
                  name="enquiry"
                  required
                  defaultValue=""
                  className="
                    mt-2
                    h-[52px]
                    w-full
                    rounded-[4px]
                    border
                    border-slate-200
                    bg-white
                    px-4
                    text-[14px]
                    text-[#111111]
                    outline-none
                    transition-colors
                    duration-300

                    focus:border-[#1FB51B]
                  "
                >
                  <option
                    value=""
                    disabled
                  >
                    Select enquiry
                  </option>

                  <option
                    value="Agricultural Services"
                  >
                    Agricultural Services
                  </option>

                  <option
                    value="Farmer Support"
                  >
                    Farmer Support
                  </option>

                  <option
                    value="Projects"
                  >
                    Projects
                  </option>

                  <option
                    value="Partnership"
                  >
                    Partnership
                  </option>

                  <option
                    value="Agribusiness"
                  >
                    Agribusiness
                  </option>

                  <option
                    value="General Enquiry"
                  >
                    General Enquiry
                  </option>
                </select>
              </div>
            </div>

            {/* MESSAGE */}
            <div
              className="
                mt-5
              "
            >
              <label
                htmlFor="message"
                className="
                  text-[13px]
                  font-semibold
                  text-[#222222]
                "
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="Tell us how we can help..."
                className="
                  mt-2
                  w-full
                  resize-none
                  rounded-[4px]
                  border
                  border-slate-200
                  bg-white
                  p-4
                  text-[14px]
                  leading-7
                  text-[#111111]
                  outline-none
                  transition-colors
                  duration-300

                  placeholder:text-slate-400

                  focus:border-[#1FB51B]
                "
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={
                isSubmitting
              }
              className="
                group
                mt-6
                inline-flex
                h-[48px]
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

                hover:border-[#006B2D]
                hover:bg-[#006B2D]

                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {isSubmitting
                ? "Sending..."
                : "Send Message"}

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
            </button>

            {/* STATUS */}
            {status && (
              <p
                className={`
                  mt-4
                  text-[13px]
                  leading-6

                  ${
                    status.includes(
                      "successfully"
                    )
                      ? "text-[#006B2D]"
                      : status ===
                          "Sending..."
                        ? "text-[#5F6368]"
                        : "text-red-600"
                  }
                `}
              >
                {status}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default ContactForm