import AccountLinks from 'components/navbar-1/account-links';
import Image from 'next/image';
import clsx from 'clsx';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { CgProfile } from 'react-icons/cg';
import profilePic from 'components/navbar-1/m1.png';

const Dropdown: React.FC = () => {
  return (
    <Menu as='div' className='relative mx-4'>
      <div>
        <Menu.Button className=' relative py-2 focus:outline-none'>
          <CgProfile size={22} />
        </Menu.Button>
      </div>
      <Transition
        as={Fragment}
        enter='transition ease-out duration-100'
        enterFrom='transform opacity-0 scale-95'
        enterTo='transform opacity-100 scale-100'
        leave='transition ease-in duration-75'
        leaveFrom='transform opacity-100 scale-100'
        leaveTo='transform opacity-0 scale-95'
      >
        <Menu.Items
          className={clsx(
            'z-50 absolute w-[192px] bg-white dark:bg-gray-800 shadow-lg divide-y divide-gray-100 dark:divide-gray-700 rounded-md ring-1 ring-black ring-opacity-5 focus:outline-none',
            'right-0 origin-top-right'
          )}
        >
          <AccountLinks />
        </Menu.Items>
      </Transition>
    </Menu>
  );
};
export default Dropdown;
