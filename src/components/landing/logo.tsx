import { useAppSelector } from 'store';
import Link from 'next/link';

const Logo: React.FC = () => {
  const config = useAppSelector((state) => state.config);
  const { name } = config;
  //console.log(name); // eslint-disable-line no-console
  return (
    <div className='text-base tracking-wider whitespace-nowrap'>
      <Link href='/'>
        <a className='logo flex items-center justify-start'>
          <svg width='50' height='50' viewBox='0 0 100 100'>
            <defs>
              <linearGradient id='gradient' x1='0' y1='0' x2='1' y2='0'>
                <stop offset='0%' stopColor='#2563eb' />
                <stop offset='100%' stopColor='#7c3aed' />
              </linearGradient>
            </defs>
            <circle
              cx='50'
              cy='50'
              r='40'
              stroke='url(#gradient)'
              strokeWidth='12'
              fill='none'
            />
            <line
              x1='25'
              y1='50'
              x2='75'
              y2='50'
              stroke='url(#gradient)'
              strokeWidth='12'
            />

            <line
              x1='20'
              y1='20'
              x2='80'
              y2='80'
              stroke='url(#gradient)'
              strokeWidth='12'
            />
            <line
              x1='20'
              y1='80'
              x2='80'
              y2='20'
              stroke='url(#gradient)'
              strokeWidth='12'
            />
          </svg>
          <h4 className='mb-4 mt-4 ml-1 lg:leading-normal leading-normal font-extrabold text-transparent text-xl lg:text-4xl bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600'>
            RangeTrainer
          </h4>
        </a>
      </Link>
    </div>
  );
};

export default Logo;
