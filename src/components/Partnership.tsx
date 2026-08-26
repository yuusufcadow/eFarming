import logo from "../assets/inbatagrovate.webp"
import gedsor from "../assets/geedsoor.webp"
import logos from "../assets/miromacaan.webp"

const partners = [
  logo,
  gedsor,
  logos,
]

function Partnership() {
  const repeatedPartners = [
    ...partners,
    ...partners,
    ...partners,
    ...partners,
    ...partners,
  ]

  return (
    <section
      className="
        bg-white
        py-4
      "
    >
      <div
        className="
          container
          mx-auto
          overflow-hidden
          px-4

          sm:px-6

          lg:px-8
        "
      >
        <div className="partner-loop">
          {/* FIRST GROUP */}
          <div
            className="
              partner-loop-group
              flex
              shrink-0
              items-center
              gap-3

              sm:gap-4
            "
          >
            {repeatedPartners.map((partner, index) => (
              <div
                key={`partner-a-${index}`}
                className="
                  flex
                  w-[110px]
                  shrink-0
                  items-center
                  justify-center

                  sm:w-[125px]

                  md:w-[140px]

                  lg:w-[150px]
                "
              >
                <img
                  src={partner}
                  alt="Partner"
                  className="
                    h-[36px]
                    w-[80px]
                    object-contain

                    sm:h-[40px]
                    sm:w-[90px]

                    md:h-[44px]
                    md:w-[100px]

                    lg:h-[46px]
                    lg:w-[105px]
                  "
                />
              </div>
            ))}
          </div>

          {/* SECOND GROUP */}
          <div
            aria-hidden="true"
            className="
              partner-loop-group
              flex
              shrink-0
              items-center
              gap-3

              sm:gap-4
            "
          >
            {repeatedPartners.map((partner, index) => (
              <div
                key={`partner-b-${index}`}
                className="
                  flex
                  w-[110px]
                  shrink-0
                  items-center
                  justify-center

                  sm:w-[125px]

                  md:w-[140px]

                  lg:w-[150px]
                "
              >
                <img
                  src={partner}
                  alt=""
                  className="
                    h-[36px]
                    w-[80px]
                    object-contain

                    sm:h-[40px]
                    sm:w-[90px]

                    md:h-[44px]
                    md:w-[100px]

                    lg:h-[46px]
                    lg:w-[105px]
                  "
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Partnership