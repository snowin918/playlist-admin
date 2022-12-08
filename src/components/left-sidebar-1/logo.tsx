import { FiMenu } from 'react-icons/fi';
import { setConfig } from 'slices/config';
import { useAppSelector, useAppDispatch } from 'store';
import Link from 'next/link';

const Logo: React.FC = () => {
  const dispatch = useAppDispatch();
  const { name, collapsed } = useAppSelector((state) => state.config);
  const { showLogo } = useAppSelector((state) => state.leftSidebar);
  if (showLogo) {
    return (
      <div className='logo truncate'>
        <Link href='/dashboard'>
          <a className='flex items-center justify-start'>
            <img className='w-1/3' src='/static/images/logo.png' />

            <span className='ml-0 mt-5 font-bold lg:leading-normal leading-normal text-sm lg:text-sm mb-5'>
              RangeTrainer
            </span>
          </a>
        </Link>
        {collapsed && (
          <button
            onClick={() =>
              dispatch(
                setConfig({
                  collapsed: !collapsed,
                })
              )
            }
            className='block ml-auto mr-4 lg:hidden'
          >
            <FiMenu size={20} />
          </button>
        )}
      </div>
    );
  }
  return null;
};

export default Logo;
