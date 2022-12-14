import { Fragment, useState } from 'react';
import { GameTabMenuModel } from 'pages/view';
import { Popover, Transition } from '@headlessui/react';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

interface SubMenuComponentProps {
  gameTabMenu: GameTabMenuModel[];
  selectedGameTabMenu: string;
  tabIndex: number;
  handleClick: (tabIndex: number) => void;
  handleSelectContent: (key: string) => void;
  openHelpModal: () => void;
}

const SubMenu: React.FC<SubMenuComponentProps> = (
  props: SubMenuComponentProps
) => {
  const {
    gameTabMenu,
    selectedGameTabMenu,
    tabIndex,
    handleClick,
    handleSelectContent,
    openHelpModal,
  } = props;

  const getNextKey = () => {
    const index = gameTabMenu.findIndex(
      (item) => item.key === selectedGameTabMenu
    );
    if (index === gameTabMenu.length - 1) {
      return gameTabMenu[0].key;
    } else {
      return gameTabMenu[index + 1].key;
    }
  };

  return (
    <div className='before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-screen before:bg-customBlack-200 before:z-1 relative flex shrink-0 h-8 max-w-screen z-2'>
      <div className='before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:bg-customBlack-200 before:z-2 relative flex gap-1 overflow-x-auto overflow-y-hidden'>
        <div
          className={classNames(
            tabIndex === 0
              ? 'before:bg-primary bg-customBlack-500'
              : 'before:bg-customBlack-200',
            `before:content-[''] before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:z-3 hover:before:bg-primary`,
            'hover:bg-customBlack-500 relative min-w-[14rem]',
            'text-base text-gray-100 uppercase h-8 shrink-0 cursor-pointer font-medium flex items-center justify-center whitespace-nowrap tracking-[1px] rounded-[4px]'
          )}
        >
          <div
            className='w-full text-center px-4 lg:px-8 py-0 rtpFont'
            onClick={() => handleSelectContent(getNextKey())}
          >
            {gameTabMenu.find((menu) => menu.key === selectedGameTabMenu).name}
          </div>
          <Popover
            as='div'
            className={`absolute top-0 right-0 h-full w-10 z-3`}
          >
            {({ open, close }) => (
              <>
                <Popover.Button
                  as='div'
                  className={`w-full h-full flex items-center justify-center`}
                >
                  {open ? (
                    <i className='mdi mdi-menu-up text-[24px] absolute right-[4px]'></i>
                  ) : (
                    <i className='mdi mdi-menu-down text-[24px] absolute right-[4px]'></i>
                  )}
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
                    <Popover.Panel className='rtpFont fixed left-0 submenu-menu-position z-10 px-0 bg-customBlack-100 shadow-menuShadow w-auto h-auto flex flex-col min-w-[14rem] rounded'>
                      {gameTabMenu.map((item, i) => (
                        <div
                          key={`${item.key}-${i}`}
                          className={classNames(
                            item.key === selectedGameTabMenu && 'text-primary',
                            'py-2 px-4 cursor-pointer rounded font-medium hover:bg-customBlack-200 tracking-normal'
                          )}
                          onClick={() => {
                            handleSelectContent(item.key);
                            close();
                          }}
                        >
                          {item.name}
                        </div>
                      ))}
                      <div
                        className='flex items-center px-2 py-0 uppercase h-8 text-[0.8rem] font-medium bg-[#272727] hover:bg-customBlack-300 tracking-normal border-t border-solid border-customBlack-200 rounded'
                        onClick={() => {
                          openHelpModal();
                          close();
                        }}
                      >
                        <i className='mdi mdi-help-circle-outline pl-2 mr-2 text-sm'></i>
                        Help
                      </div>
                    </Popover.Panel>
                  </Transition>
                </div>
              </>
            )}
          </Popover>
        </div>
        <div
          className={classNames(
            tabIndex === 1
              ? 'before:bg-primary bg-customBlack-500'
              : 'before:bg-customBlack-200',
            `before:content-[''] before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:z-3 hover:before:bg-primary`,
            'hover:bg-customBlack-500 relative',
            'rtpFont text-base text-gray-100 uppercase px-4 lg:px-8 py-0 h-8 shrink-0 cursor-pointer font-medium flex items-center justify-center whitespace-nowrap tracking-[1px] rounded-[4px]'
          )}
          onClick={() => handleClick(1)}
        >
          ranges
        </div>
        <div
          className={classNames(
            tabIndex === 2
              ? 'before:bg-primary bg-customBlack-500'
              : 'before:bg-customBlack-200',
            `before:content-[''] before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:z-3 hover:before:bg-primary`,
            'rtpFont hover:bg-customBlack-500 relative',
            'rtpFont text-base text-gray-100 uppercase px-4 lg:px-8 py-0 h-8 shrink-0 cursor-pointer font-medium flex items-center justify-center whitespace-nowrap tracking-[1px] rounded-[4px]'
          )}
          onClick={() => handleClick(2)}
        >
          breakdown
        </div>
        <div
          className={classNames(
            tabIndex === 3
              ? 'before:bg-primary bg-customBlack-500'
              : 'before:bg-customBlack-200',
            `before:content-[''] before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:z-3 hover:before:bg-primary`,
            'hover:bg-customBlack-500 relative',
            'rtpFont text-base text-gray-100 uppercase px-4 lg:px-8 py-0 h-8 shrink-0 cursor-pointer font-medium flex items-center justify-center whitespace-nowrap tracking-[1px] rounded-[4px]'
          )}
          onClick={() => handleClick(3)}
        >
          reports
        </div>
      </div>
      {tabIndex < 2 && (
        <div className='hidden lg:flex flex-1 justify-end pl-2'>
          <div className='flex justify-end order-1'>
            <div className='relative z-[4] uppercase font-medium text-[0.8rem] m-auto mr-0'>
              <div className='relative flex items-center justify-center rounded overflow-hidden cursor-pointer'>
                <div className='relative bg-customBlack-200 flex items-center justify-center py-0 px-0.5 text-gray-100 min-h-[unset] h-5 w-full overflow-hidden'>
                  <div className='justify-center w-full min-w-[1.5rem] max-w-[1.5rem] leading-none tracking-[0.5px] p-0 flex items-center relative z-2'>
                    <div className='m-0 rounded-[2px] border border-solid w-[0.825rem] h-[0.825rem] relative flex items-center justify-center before:bg-current before:h-1/2 before:w-full before:absolute before:bottom-0'></div>
                  </div>
                </div>
                <div className='bg-customBlack-200 border border-solid border-[#ffffff20] min-h-[unset] h-5 relative flex items-center justify-center'>
                  <i className='mdi mdi-menu-down text-2xl z-2 text-customBlack-900'></i>
                </div>
              </div>
            </div>
            <div className='relative z-[4] uppercase font-medium text-[0.8rem] m-auto ml-1 p-0'>
              <div className='relative flex items-center justify-center rounded overflow-hidden cursor-pointer'>
                <div className='relative bg-customBlack-200 flex items-center justify-center py-0 px-0.5 text-gray-100 min-h-[unset] h-5 w-full overflow-hidden'>
                  <div className='justify-center w-full min-w-[1.5rem] max-w-[1.5rem] leading-none tracking-[0.5px] p-0 flex items-center relative z-2'>
                    <i className='mdi mdi-heart m-0 text-[1.09rem] w-[0.825rem] h-[0.825rem] relative flex items-center justify-center'></i>
                  </div>
                </div>
                <div className='bg-customBlack-200 border border-solid border-[#ffffff20] min-h-[unset] h-5 relative flex items-center justify-center'>
                  <i className='mdi mdi-menu-down text-2xl z-2 text-customBlack-900'></i>
                </div>
              </div>
            </div>
          </div>
          <div className='max-w-[48vw] w-full min-w-0 px-1 order-2'>
            <div className='h-6 relative flex-1 flex items-center ml-auto mt-[4px]'>
              <div className="before:content-[''] before:absolute before:h-[2px] before:w-[1rem] before:z-[4] before:-top-[1px] before:bottom-auto before:-right-[1px] before:left-auto relative flex min-w-0 my-0 mr-[2px] ml-auto">
                <div className='overflow-x-auto relative max-w-full w-auto flex items-center gap-[2px] h-full py-0 px-2'></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubMenu;
