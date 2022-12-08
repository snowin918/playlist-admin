import { FiMenu } from 'react-icons/fi';
import { setConfig } from 'slices/config';
import { useAppSelector, useAppDispatch } from 'store';
import Link from 'next/link';

const LogoTrain: React.FC = () => {
  const dispatch = useAppDispatch();
  const { name, collapsed } = useAppSelector((state) => state.config);
  const { showLogo } = useAppSelector((state) => state.leftSidebar);
  if (showLogo) {
    return (
      <div className='ml-1 logo truncate'>
        <Link href='/dashboard'>
          <a className='flex items-center justify-start'>
            <img className='w-1/4' src='/static/images/logo.png' />

            <span className='ml-0 mt-5 font-bold lg:leading-normal leading-normal text-sm lg:text-sm mb-5'>
              RangeTrainer.app
            </span>
          </a>
        </Link>
      </div>
    );
  }
  return null;
};

export default LogoTrain;
