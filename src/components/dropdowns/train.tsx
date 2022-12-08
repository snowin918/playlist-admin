import clsx from 'clsx';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { ChevronDownIcon } from '@heroicons/react/solid';
import { Dispatch, SetStateAction, FunctionComponent } from 'react';

export type DropdownProps = {
  buttonText: string;
  items: React.ReactNode[];
  passModuleData: Dispatch<SetStateAction<boolean>>;
  //set module to type react prop
};

export type ItemProps = {
  title: string;
  number: string | number;
};

const Dropdown: FunctionComponent<DropdownProps> = (
  props: DropdownProps
): JSX.Element => {
  const items: ItemProps[] = [
    {
      title: 'Addition',
      number: '01',
    },
    {
      title: 'Subtraction',
      number: '02',
    },
    {
      title: 'Multiplication',
      number: '03',
    },
    {
      title: 'Division',
      number: '04',
    },
    {
      title: 'Mixed',
      number: '05',
    },
  ];

  const moduleDropdownHandler = (value) => {
    props.passModuleData(value);
  };

  return (
    <Menu
      style={{ position: 'absolute', right: '0', top: '0px' }}
      as='div'
      className='mx-4 relative text-left lg:inline-block'
    >
      <div>
        <Menu.Button className='mr-2 p-1 text-lg font-bold text-blue-500 uppercase bg-transparent border border-blue-500 rounded-lg hover:text-blue-700 hover:border-blue-700'>
          {({ open }) => (
            <>
              <ChevronDownIcon
                className={clsx(
                  'w-5 h-5 duration-300 ease-in-out',
                  open && 'rotate-0',
                  !open && '-rotate-180'
                )}
                aria-hidden='true'
              />
            </>
          )}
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
            'absolute w-[256px] bg-white dark:bg-gray-800 shadow-lg divide-y divide-gray-100 dark:divide-gray-700 rounded-md ring-1 ring-black ring-opacity-5 focus:outline-none',
            'right-0 origin-top-right'
          )}
        >
          <div className='px-1 py-1'>
            {items.map((item, i) => (
              <Menu.Item key={i}>
                {({ active }) => (
                  <button
                    onClick={(e: any) =>
                      moduleDropdownHandler(item.title.toLowerCase())
                    }
                    className={`${
                      active
                        ? 'bg-blue-500 text-white'
                        : 'text-gray-900 dark:text-white'
                    } group flex rounded-md items-center w-full px-2 py-2 text-sm`}
                  >
                    <span className='font-bold'>{item.title}</span>
                  </button>
                )}
              </Menu.Item>
            ))}
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
};
export default Dropdown;
