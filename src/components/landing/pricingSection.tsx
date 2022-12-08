import React from 'react'
import Basic from '../../json/landingPage/basic.json';
import Premium from '../../json/landingPage/premium.json';
import Regular from '../../json/landingPage/regular.json';

const BenefitItems = ({items}:any) => {
  return (
    <>
      {
        items.map((item: {text: string}, i: number) => {
          return (
            <li key={i} className={'leading-5 text-[#6B6F76] font-normal flex items-center '+ (i === 0 ? 'mt-6' : 'mt-3')}>
              <svg width="17" height="13" viewBox="0 0 17 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.62749 7.93163L1.6275 7.93163L5.32559 11.5396C5.75991 11.9634 6.45973 11.9649 6.89587 11.543L15.9737 2.76263C16.418 2.33291 16.4195 1.62845 15.977 1.19681C15.5427 0.773089 14.843 0.771577 14.4068 1.19342L14.4068 1.19343L6.11576 9.21282L3.20115 6.36928C3.20115 6.36927 3.20115 6.36927 3.20114 6.36927C2.76683 5.94553 2.06701 5.94402 1.63087 6.36588C1.1866 6.79561 1.18508 7.49999 1.62749 7.93163Z" fill="#23A2F7" stroke="#23A2F7"/>
              </svg>
              <p className='ml-5'>{item.text}</p>
            </li>
          )
        })
      }
    </>
  )
}

const LandingPagePricingSection = () => {
  return (
    <section id='pricing' className='bg-[#F9F9F9]'>
      <div className='mx-auto w-4/5 pt-[130px] pb-[200px]'>
        <h3 className='text-[#6B6F76] flex items-center justify-center xl:justify-start font-montserrat leading-8 md:leading-[80px] font-semibold text-base md:text-[28px]'>
            <svg width="42" height="2" viewBox="0 0 42 2" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line y1="1" x2="42" y2="1" stroke="#4C5056" strokeWidth="2"/>
            </svg> &nbsp;
            A PLAN FOR EVERYONE
        </h3>
        
          <h2 className='text-[#6B6F76] font-montserrat mt-6 md:mt-0 leading-8 md:leading-[80px] font-extrabold text-2xl md:text-[40px] text-center xl:text-left'>
            Perfectly affordable plans for everyone
        </h2>
        
        <div className='flex flex-col items-center md:flex-row justify-center xl:justify-start flex-wrap md:items-center mt-20 gap-y-16 2xl:gap-y-0 gap-x-16'>
          
          {/* Plan 1 */}
          <div className='w-full sm:w-[320px] h-[495px] bg-white shadow-[0_80px_120px_rgba(107,111,118,0.2)] rounded-[28px] pt-7 pl-7 pr-10 pb-8 relative'>
            <div className='flex relative'>
              <input type={'radio'} className='appearance-none rounded-full h-8 w-8 border-[#E5E5E5] border-8 bg-[#23A2F7] checked:bg-[#E5E5E5] checked:border-[#23A2F7] focus:outline-none transition duration-200 cursor-pointer' name="radio-group" />

              <div className='absolute -top-12 right-0 flex'>
              <p className='z-20 text-white absolute pt-4 pl-2 inset-0 m-auto text-center'>
                  $
                  <span className='font-medium font-montserrat text-[28px]'>0</span>
                  <br />
                  / month
                </p>
                <svg width="15" height="19" className='-mr-0.5' viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.09016 9.43844L14.1096 0.453581L14.0707 18.4535L0.0707383 18.4233L7.09016 9.43844Z" fill="#4894C6"/>
                </svg>

                <svg width="70" height="95" viewBox="0 0 70 95" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.10962 0.453613L69.1095 0.600497L68.9188 88.874C68.9123 91.8745 68.9091 93.3747 67.9301 93.954C66.9511 94.5334 65.6345 93.8142 63.0012 92.3758L35.9431 77.5954L6.73491 92.4818C4.12524 93.8118 2.82041 94.4769 1.86473 93.8899C0.90906 93.3029 0.912223 91.8384 0.91855 88.9093L1.10962 0.453613Z" fill="#23A2F7"/>
                </svg>
              </div>
            </div>
          
            <div className='mt-12'>
              <h5 className='text-[#4C5056] font-semibold text-[32px]'>Basic</h5>
              <ul className='text-[#6B6F76] font-normal mt-6'>
                <BenefitItems items={Basic} />
              </ul>
            </div>

            <button className='bg-[#298CCF] h-12 absolute bottom-8 right-10 left-7 rounded-[10px] text-white'>
              Choose this plan
            </button>
          </div>

          {/* Plan 2 */}
          <div className='w-full sm:w-[320px] h-[495px] bg-white shadow-[0_80px_120px_rgba(107,111,118,0.2)] rounded-[28px] pt-7 pl-7 pr-10 pb-8 relative'>
            <div className='flex relative'>
              <input type={'radio'} id='premium' className='appearance-none rounded-full h-8 w-8 border-[#E5E5E5] border-8 bg-[#23A2F7] checked:bg-[#E5E5E5] checked:border-[#23A2F7] focus:outline-none transition duration-200 cursor-pointer' name="radio-group" />

              <div className='absolute -top-12 right-0 flex'>
                <p className='z-20 text-white absolute pt-4 pl-2 inset-0 m-auto text-center'>
                  $
                  <span className='font-medium font-montserrat text-[28px]'>40</span>
                  <br />
                  / month
                </p>
                <svg width="15" height="19" className='-mr-0.5' viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.09016 9.43844L14.1096 0.453581L14.0707 18.4535L0.0707383 18.4233L7.09016 9.43844Z" fill="#4894C6"/>
                </svg>

                <svg width="70" height="95" viewBox="0 0 70 95" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.10962 0.453613L69.1095 0.600497L68.9188 88.874C68.9123 91.8745 68.9091 93.3747 67.9301 93.954C66.9511 94.5334 65.6345 93.8142 63.0012 92.3758L35.9431 77.5954L6.73491 92.4818C4.12524 93.8118 2.82041 94.4769 1.86473 93.8899C0.90906 93.3029 0.912223 91.8384 0.91855 88.9093L1.10962 0.453613Z" fill="#23A2F7"/>
                </svg>
              </div>
            </div>
            
            <div className='mt-12'>
              <h5 className='text-[#4C5056] font-semibold text-[32px]'>Premium</h5>
              <ul className='text-[#6B6F76] font-normal mt-6'>
                <BenefitItems items={Premium} />
              </ul>
            </div>
            <button className='bg-[#298CCF] h-12 absolute bottom-8 right-10 left-7 rounded-[10px] text-white'>
              Choose this plan
            </button>
          </div>
            
          {/* Plan 3 */}
          <div className='w-full sm:w-[320px] h-[495px] bg-white shadow-[0_80px_120px_rgba(107,111,118,0.2)] 
          rounded-[28px] pt-7 pl-7 pr-10 pb-8 relative'>
            <div className='flex relative'>
              <input type={'radio'} id='regular' className='appearance-none rounded-full h-8 w-8 border-[#E5E5E5] border-8 bg-[#23A2F7] checked:bg-[#E5E5E5] checked:border-[#23A2F7] focus:outline-none transition duration-200 cursor-pointer' name="radio-group" />

              <div className='absolute -top-12 right-0 flex'>
                <p className='z-20 text-white absolute pt-4 pl-2 inset-0 m-auto text-center'>
                  $
                  <span className='font-medium font-montserrat text-[28px]'>15</span>
                  <br />
                  / month
                </p>
                <svg width="15" height="19" className='-mr-0.5' viewBox="0 0 15 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.09016 9.43844L14.1096 0.453581L14.0707 18.4535L0.0707383 18.4233L7.09016 9.43844Z" fill="#4894C6"/>
                </svg>

                <svg width="70" height="95" viewBox="0 0 70 95" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.10962 0.453613L69.1095 0.600497L68.9188 88.874C68.9123 91.8745 68.9091 93.3747 67.9301 93.954C66.9511 94.5334 65.6345 93.8142 63.0012 92.3758L35.9431 77.5954L6.73491 92.4818C4.12524 93.8118 2.82041 94.4769 1.86473 93.8899C0.90906 93.3029 0.912223 91.8384 0.91855 88.9093L1.10962 0.453613Z" fill="#23A2F7"/>
                </svg>
              </div>
            </div>
            
            <div className='mt-12'>
              <h5 className='text-[#4C5056] font-semibold text-[32px] '>Regular</h5>
              <ul className='text-[#6B6F76] font-normal mt-6'>
                <BenefitItems items={Regular} />
              </ul>
            </div>

            <button className='bg-[#298CCF] h-12 absolute bottom-8 right-10 left-7 rounded-[10px] text-white'>
              Choose this plan
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingPagePricingSection