import { Fragment } from 'react';
import { Popover, Transition } from '@headlessui/react';

export type ShortcutButtons = {
  title: string;
  icon: React.ReactNode;
  keyboard?: string;
};

export const items: ShortcutButtons[] = [
  {
    title: 'Bookmark',
    icon: (
      <i className='mdi mdi-bookmark-outline leading-6 text-xl w-5 h-5'></i>
    ),
    keyboard: 'J',
  },
  {
    title: 'Reset spot',
    icon: <i className='mdi mdi-restart leading-6 text-xl w-5 h-5'></i>,
    keyboard: 'G',
  },
  {
    title: 'Saved solutions',
    icon: <i className='mdi mdi-content-save leading-6 text-xl w-5 h-5'></i>,
    keyboard: 'M',
  },
  {
    title: 'Practice this spot',
    icon: (
      <i className='mdi mdi-google-controller leading-6 text-xl w-5 h-5'></i>
    ),
  },
];

interface ShortcutButtonComponentProps {
  collapseStatus: boolean;
  handleCollapse: (status: boolean) => void;
}

const ShortcutButtons: React.FC<ShortcutButtonComponentProps> = (
  props: ShortcutButtonComponentProps
) => {
  const { collapseStatus, handleCollapse } = props;

  return (
    <>
      <Popover as='div'>
        {({ close }) => (
          <>
            <Popover.Button
              as='div'
              className={`${
                collapseStatus ? 'flex' : 'flex lg:hidden'
              } py-0.5 items-center justify-center rounded bg-gray-400 dark:bg-customBlack-200 hover:cursor-pointer h-full`}
            >
              <i className='h-full mdi mdi-dots-vertical relative flex items-center justify-center cursor-pointer shrink-0 leading-none text-2xl w-[1.7rem] h-[1.7rem] m-0.5 dark:text-customBlack-900'></i>
            </Popover.Button>
            <div className='relative'>
              <Transition
                as={Fragment}
                enter='transition ease-out duration-200'
                enterFrom='opacity-0 translate-y-1'
                enterTo='opacity-100 translate-y-0'
                leave='transition ease-in duration-150'
                leaveFrom='opacity-100 translate-y-0'
                leaveTo='opacity-0 translate-y-1'
              >
                <Popover.Panel className='absolute left-0 z-3 rounded-lg py-2 px-0 bg-customBlack-100 shadow-menuShadow w-auto h-auto flex-col'>
                  {items.map((item, i) => (
                    <div
                      key={`${item.title}-${i}`}
                      className='bg-transparent justify-left py-0 px-2 cursor-pointer relative h-9 flex items-center text-gray-100 rounded group hover:bg-customBlack-300'
                    >
                      {item.icon}
                      <div className='relative bg-transpanent h-auto font-normal flex items-center whitespace-nowrap max-w-auto rounded text-sm py-1 px-3'>
                        {item.title}
                        {item.keyboard && (
                          <span className='bg-black/50 ml-1 py-[1px] px-[4px] uppercase font-bold text-[0.8em] rounded'>
                            {item.keyboard}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  <div
                    className='hidden lg:flex bg-transparent justify-left py-0 px-2 cursor-pointer relative h-9 items-center text-gray-100 rounded group hover:bg-customBlack-300'
                    onClick={() => {
                      handleCollapse(!collapseStatus);
                      close();
                    }}
                  >
                    {collapseStatus ? (
                      <i className='mdi leading-6 text-xl w-5 h-5 mdi-arrow-expand-vertical'></i>
                    ) : (
                      <i className='mdi leading-6 text-xl w-5 h-5 mdi-arrow-collapse-vertical'></i>
                    )}
                    <div className='relative bg-transpanent h-auto font-normal flex items-center whitespace-nowrap max-w-auto rounded text-sm py-1 px-3'>
                      {collapseStatus ? 'Expand' : 'Collapse'}
                      <span className='bg-black/50 ml-1 py-[1px] px-[4px] uppercase font-bold text-[0.8em] rounded'>
                        L
                      </span>
                    </div>
                  </div>
                </Popover.Panel>
              </Transition>
            </div>
          </>
        )}
      </Popover>
      <div
        className={`${
          collapseStatus ? 'hidden' : 'hidden lg:flex flex-col gap-1 h-full'
        }`}
      >
        {items.map((item, i) => (
          <div
            key={`${item.title}-${i}`}
            className='relative py-0 px-2 h-9 text-gray-100 bg-gray-500 dark:bg-customBlack-200 hover:bg-primary rounded-[4px] cursor-pointer flex items-center group '
          >
            {item.icon}
            <div className='z-0 opacity-0 hidden group-hover:z-3 group-hover:opacity-100 group-hover:block absolute translate-x-9 whitespace-nowrap rounded font-normal text-sm py-1 px-3 bg-customBlack-300'>
              {item.title}
              {item.keyboard && (
                <span className='bg-black/50 ml-1 py-[1px] px-[4px] uppercase font-bold text-[0.8em] rounded'>
                  {item.keyboard}
                </span>
              )}
            </div>
          </div>
        ))}
        <div
          className='hidden lg:flex py-0 px-2 h-9 text-gray-100 bg-gray-500 dark:bg-customBlack-200 hover:bg-primary rounded cursor-pointer items-center group relative'
          onClick={() => handleCollapse(true)}
        >
          <i className='mdi leading-6 text-xl w-5 h-5 mdi-arrow-collapse-vertical'></i>
          <div className='z-0 opacity-0 hidden group-hover:z-3 group-hover:opacity-100 group-hover:block absolute translate-x-9 whitespace-nowrap rounded font-normal text-sm py-1 px-3 bg-customBlack-300'>
            Collapse
            <span className='bg-black/50 ml-1 py-[1px] px-[4px] uppercase font-bold text-[0.8em] rounded'>
              L
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShortcutButtons;
