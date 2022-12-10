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
            <svg width='35' height='35' viewBox='0 0 100 100'>
              <defs>
                <linearGradient id='gradient' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='0%' stop-color='#2563EB' />
                  <stop offset='100%' stop-color='#7c3aed' />
                </linearGradient>
              </defs>
              <circle
                cx='50'
                cy='50'
                r='40'
                stroke='url(#gradient)'
                stroke-width='12'
                fill='none'
              />
              <line
                x1='25'
                y1='50'
                x2='75'
                y2='50'
                stroke='url(#gradient)'
                stroke-width='12'
              />

              <line
                x1='20'
                y1='20'
                x2='80'
                y2='80'
                stroke='url(#gradient)'
                stroke-width='12'
              />
              <line
                x1='20'
                y1='80'
                x2='80'
                y2='20'
                stroke='url(#gradient)'
                stroke-width='12'
              />
            </svg>

            <span className='ml-2 mt-5 font-bold lg:leading-normal leading-normal text-sm lg:text-sm mb-5'>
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
