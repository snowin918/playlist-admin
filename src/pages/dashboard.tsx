import Link from 'next/link';

const LandingPage: React.FC = () => {
  return (
    <div className='text-center max-w-6xl w-full px-4 gap-6 grid grid-rows-3 md:grid-cols-3 grid-auto-flow-col mx-auto my-auto'>
      <Link href='/view'>
        <a href='/view'>
          <div className='rtpFont cursor-pointer transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:scale-105 animate animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'>
            <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
              View Solves
            </h5>
          </div>
        </a>
      </Link>
      <Link href='/train'>
        <a href='/train'>
          <div className='animation-delay-[100ms] rtpFont cursor-pointer transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:scale-105 animate animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'>
            <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
              Train
            </h5>
          </div>
        </a>
      </Link>
      <a
        href='#'
        className='animation-delay-[200ms] rtpFont transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:scale-105 animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'
      >
        <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
          Upload Hands
        </h5>
      </a>
      <a
        href='#'
        className='animation-delay-[100ms] rtpFont transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:scale-105 animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'
      >
        <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
          Reports
        </h5>
      </a>
      <a
        href='#'
        className='animation-delay-[200ms] rtpFont transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:scale-105 wow animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'
      >
        <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
          Add Ranges
        </h5>
      </a>
      <a
        href='#'
        className='animation-delay-[300ms] rtpFont transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:scale-105 wow animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'
      >
        <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
          Upload History
        </h5>
      </a>
      <a
        href='#'
        className='animation-delay-[200ms] rtpFont transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:scale-105 wow animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'
      >
        <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
          LearnProPoker Coaching
        </h5>
      </a>
      <a
        href='#'
        className='animation-delay-[300ms] rtpFont transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:scale-105 wow animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'
      >
        <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
          Saved Training
        </h5>
      </a>
      <a
        href='#'
        className='animation-delay-[400ms] rtpFont transition-all duration-200 ease-in-out transform hover:-translate-y-1 hover:scale-105 wow animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'
      >
        <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
          Upload Reports
        </h5>
      </a>
    </div>
  );
};

export default LandingPage;
