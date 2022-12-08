import clsx from 'clsx';
import Link from 'next/link';
import { FiPlayCircle } from 'react-icons/fi';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import List1 from 'components/navbar-1/list-1';

const Dropdown: React.FC = () => {
  return (
    <Menu as='div' className='relative hidden lg:inline-block text-left'>
      <div>
        <Link href='/train'>
          <Menu.Button className='flex items-center justify-center w-full px-4 py-2 text-xs font-bold uppercase focus:outline-none'>
            {/* {({ open }) => (
              <>
                <FiPlayCircle
                  className={clsx(
                    "w-4 h-4 mt-[-2px] mr-2 duration-300 ease-in-out",
                    !open && "",
                    open && "text-blue-500"
                  )}
                  aria-hidden="true"
                />
                <a
                  className={clsx(
                    "duration-300 ease-in-out",
                    !open && "",
                    open && "text-blue-500"
                  )}
                >
                  Train
                </a>
              </>
            )} */}
          </Menu.Button>
        </Link>
      </div>
    </Menu>
  );
};
export default Dropdown;
