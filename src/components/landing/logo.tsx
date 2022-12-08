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
          <img src='/static/images/logo.png' />

          <span className='ml-0 mt-5 font-bold lg:leading-normal leading-normal text-3xl lg:text-4xl mb-5'>
            RangeTrainer
          </span>
        </a>
      </Link>
    </div>
  );
};

export default Logo;
