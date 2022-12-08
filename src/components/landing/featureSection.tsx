import React from "react";
import { Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

const data: number[] = [1, 2, 3, 4];

const LandingPageFeatureSection = () => {
  return (
    <section
      id="features"
      className="bg-[#152A4E] bg-no-repeat bg-ellipses pt-20 
      md:pt-40 xl:pt-60 pb-32"
    >
      {/* About CEO */}
      <div className="w-4/5 mx-auto">
        <h2
          className="text-[#E3EBFA] font-bold text-2xl md:text-5xl xl:text-[65px] 
          leading-10 md:leading-[70px] xl:leading-[119px] xl:w-[1010px]"
        >
          The Official Training platform for{" "}
          <span className="text-[#23A2F7]">Math League</span>
        </h2>
        <div className="flex flex-col items-center justify-start mt-24">
          <img src="images/landing-page/images/ceo.png" alt="Math Pro" />

          <p
            className="font-semibold text-[#E3EBFA] text-center text-base 
            md:text-[42px] leading-8 md:leading-[60px] xl:leading-[103px] xl:ml-16 mt-5"
          >
            CEO, Head coach of Math League :
          </p>
        </div>

        <div className="relative">
          <div className="swiper-container">
            <Swiper
              modules={[Pagination]}
              slidesPerView={1}
              pagination={{
                clickable: true,
              }}
            >
              {data.map((i) => {
                return (
                  <SwiperSlide key={i}>
                    <p
                      className="mt-16 xl:mt-24 text-[#E3EBFA] leading-6 md:leading-10 xl:leading-[64px] 
                      text-sm md:text-2xl xl:text-[32px] font-medium"
                    >
                      Wow this is great ”
                    </p>
                    <p className="text-[#E3EBFA] mb-5 md:mb-0 text-base md:text-2xl xl:text-[37px] font-semibold text-right mt-16 xl:mt-[200px]">
                      -Matt McEgg
                    </p>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            className="bg-[#23A2F7] rounded-[74px] h-20 w-52 md:h-[110px] 
            md:w-[438px] font-semibold text-2xl md:text-[34px] text-[#152A4E] mt-32"
          >
            Start learning
          </button>
        </div>
      </div>

      {/* Features */}
      <div>
        <h2
          className="text-[#E3EBFA] font-bold text-4xl md:text-5xl xl:text-[65px] leading-[119px] 
          text-center mt-20 md:mt-48 xl:mt-72"
        >
          Features
        </h2>

        {/* Feature 1 */}
        <div className="xl:flex items-center justify-between">
          <div className="xl:w-1/2">
            <div
              className="bg-[#23A2F7] rounded-tr-[72px] rounded-br-[72px] h-12 md:h-20 xl:h-32 
              w-56 md:w-[400px] xl:w-[669px] mt-16 xl:mt-32"
            >
              <p
                className="text-[#152A4E] text-base md:text-3xl xl:text-5xl leading-[48px] 
                md:leading-[80px] xl:leading-[119px] font-semibold text-center"
              >
                Unlimited Math Problems
              </p>
            </div>
            <div className="flex justify-center xl:justify-end">
              <div className="w-4/5">
                <p
                  className=" text-[#E3EBFA] leading-8 md:leading-10 xl:leading-[64px] 
                  text-base md:text-2xl xl:text-4xl font-normal mt-8 md:mt-12 xl:mt-16"
                >
                  Create or import an infinite number of ranges for every
                  conceivable pre-flop scenario, including raise first in,
                  responding to 3bets, etc.
                </p>
              </div>
            </div>
          </div>
          <div className="xl:w-1/2 flex justify-end">
            <div className="mt-12 md:mt-20 xl:mt-80 mr-5 md:mr-10">
              <img
                src="images/landing-page/images/featureMobile1.png"
                alt="mobile picture"
                className="bg-smallEllipses bg-no-repeat bg-center bg-contain xl:bg-auto"
              />
            </div>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between mt-20 xl:mt-0">
          <div className="xl:w-1/2 order-2 xl:order-1 flex justify-start">
            <div className="w-4/5 mt-12 md:mt-20 xl:mt-80 ml-5 md:ml-10">
              <img
                src="images/landing-page/images/featureMobile2.png"
                alt="mobile picture"
                className="bg-smallEllipses bg-no-repeat bg-center bg-contain xl:bg-auto"
              />
            </div>
          </div>

          <div className="xl:w-1/2 order-1 xl:order-2 flex flex-col items-end">
            <div
              className="bg-[#23A2F7] rounded-tl-[72px] rounded-bl-[72px] h-12 md:h-20 xl:h-32 
              w-56 md:w-[400px] xl:w-[669px] mt-16 xl:mt-32"
            >
              <p
                className="text-[#152A4E] text-base md:text-3xl xl:text-5xl leading-[48px] 
                md:leading-[80px] xl:leading-[119px] font-semibold text-center"
              >
                Math Problems for All
              </p>
            </div>
            <div className="flex justify-center xl:justify-start">
              <div className="w-4/5">
                <p
                  className=" text-[#E3EBFA] leading-8 md:leading-10 xl:leading-[64px] 
                  text-base md:text-2xl xl:text-4xl font-normal mt-8 md:mt-12 xl:mt-16"
                >
                  Don't want to build your own ranges? We’ve got you covered!
                  Take your pre-flop confidence to a new level and drill
                  thousands of scenarios.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="xl:flex items-center justify-between mt-20 xl:mt-0">
          <div className="xl:w-1/2">
            <div
              className="bg-[#23A2F7] rounded-tr-[72px] rounded-br-[72px] h-12 md:h-20 xl:h-32 
              w-56 md:w-[400px] xl:w-[669px] mt-16 xl:mt-32"
            >
              <p
                className="text-[#152A4E] text-base md:text-3xl xl:text-5xl leading-[48px] 
                md:leading-[80px] xl:leading-[119px] font-semibold text-center"
              >
                Unlimited training
              </p>
            </div>
            <div className="flex justify-center xl:justify-end">
              <div className="w-4/5">
                <p
                  className=" text-[#E3EBFA] leading-8 md:leading-10 xl:leading-[64px] 
                  text-base md:text-2xl xl:text-4xl font-normal mt-8 md:mt-12 xl:mt-16"
                >
                  Zero Limits on Questions or Sessions - with a Subscription.
                  Train as much as you want based on your own ranges or the
                  RangeTrainer.app Library of mental math problems.
                </p>
              </div>
            </div>
          </div>
          <div className="xl:w-1/2 flex justify-center xl:justify-end md:pr-10">
            <div className="mt-12 md:mt-20 xl:mt-80 mr-5 md:mr-10">
              <img
                src="images/landing-page/images/featureMobile3.png"
                alt="mobile picture"
                className="bg-smallEllipses bg-no-repeat bg-center bg-contain xl:bg-auto"
              />
            </div>
          </div>
        </div>

        <button className="text-[#E3EBFA] mt-40 text-[30px] font-medium mx-auto flex items-center">
          Read more
          <svg
            className="ml-2"
            width="21"
            height="22"
            viewBox="0 0 21 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 10.9946H19"
              stroke="#9FA3AB"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.5625 2L19 10.9944L11.5625 19.9888"
              stroke="#9FA3AB"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default LandingPageFeatureSection;
