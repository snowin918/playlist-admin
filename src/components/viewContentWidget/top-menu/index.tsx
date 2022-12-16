import { Fragment, useEffect, useState } from 'react';
import { Popover, Tab, Transition, Dialog } from '@headlessui/react';
import gameGroups from 'json/layout2/gameGroups.json';
import ShortcutButtons, { items } from './shortcut-buttons';
import EventCards from './event-cards';
import { EventCardModel, GameGroupModel } from 'models/layout2.models';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

interface TopMenuState {
  gameGroups: GameGroupModel[];
  events: EventCardModel[];
  selectedGameGroupId: number;
  selectedTabIndex: number;
  collapseMenu: boolean;
  isEventDetailShow: boolean;
  isGameGroupShow: boolean;
}

const TopMenu: React.FC = () => {
  const [state, setState] = useState({
    gameGroups: gameGroups,
    events: [],
    selectedGameGroupId: 1,
    selectedTabIndex: 0,
    collapseMenu: false,
    isEventDetailShow: false,
    isGameGroupShow: false,
  } as TopMenuState);

  const handleChangeTab = (index: number) => {
    const groupId = index + 1;
    const events =
      state.gameGroups.find((group) => group.id === groupId)?.events ?? [];
    setState({
      ...state,
      events,
      selectedGameGroupId: groupId,
      selectedTabIndex: index,
    });
  };

  const handleCollapse = (status: boolean) => {
    setState((state) => ({
      ...state,
      collapseMenu: !state.collapseMenu,
      isEventDetailShow: status ? false : state.isEventDetailShow,
    }));
  };

  const handleToggleEventDetail = (status: boolean) => {
    setState((state) => ({
      ...state,
      isEventDetailShow: status,
    }));
  };

  const handleToggleGroupDetail = (status: boolean) => {
    setState((state) => ({
      ...state,
      isGameGroupShow: status,
      isEventDetailShow: !status ? false : state.isEventDetailShow,
    }));
  };

  const renderSelectedGroup = (isShow: boolean) => {
    const selectedGroup = state.gameGroups.find(
      (group) => group.id === state.selectedGameGroupId
    );
    if (!selectedGroup) return <></>;
    return (
      <>
        <div className='flex items-center text-base font-bold uppercase group-hover:text-primary'>
          <div className='pr-6'> {selectedGroup.title} </div>
          <i className='mdi mdi-cog absolute right-1.5 p-1 text-lg z-0 flex items-center justify-center cursor-pointer leading-none shrink-0'></i>
        </div>
        <div className={classNames(isShow ? 'hidden' : 'hidden lg:block')}>
          {selectedGroup.tagsList.map((tagList) => (
            <Fragment key={`taglist-${tagList.id}`}>
              <div className='flex max-w-128 gap-y-0.5 gap-x-0.5 break-all text-base leading-4 text-left w-full'>
                <i className='mdi mdi-cube gmfover_icon'></i>{' '}
                {tagList.tags.find((tag) => tag.active)?.title}
                {tagList.tags.find((tag) => tag.active)?.subTitle ? (
                  <span className='text-[0.7rem] leading-5'>
                    {tagList.tags.find((tag) => tag.active)?.subTitle}
                  </span>
                ) : (
                  ''
                )}{' '}
              </div>
            </Fragment>
          ))}
        </div>
      </>
    );
  };

  useEffect(() => {
    const activeGameGroup = gameGroups.find((group) => group.active);
    setState((state) => ({
      ...state,
      events: activeGameGroup ? activeGameGroup.events : [],
    }));
  }, []);

  return (
    <>
      <div
        className={classNames(
          'relative flex shrink-0 my-0.5 mx-0 z-3',
          state.collapseMenu ? 'h-[2.5em]' : 'h-[2.5em] lg:h-[9.25em]'
        )}
      >
        <div className='flex'>
          <div
            className={classNames(
              'relative p-[1px] bg-clip-padding flex flex-col',
              state.collapseMenu
                ? 'items-center justify-center'
                : 'min-h-[2.5em] lg:min-h-[9.25em]'
            )}
          >
            <ShortcutButtons
              collapseStatus={state.collapseMenu}
              handleCollapse={handleCollapse}
            />
          </div>
          <Popover as='div' className='flex'>
            {({ open }) => (
              <>
                <Popover.Button
                  as='div'
                  className={`max-h-[9.25em] min-w-[7.625rem] dark:bg-customBlack-100 dark:hover:bg-customBlack-500 hover:cursor-pointer border-2 border-solid border-transparent px-3.5 pt-1 pb-1 text-customBlack-900 rounded bg-clip-padding relative group`}
                >
                  {renderSelectedGroup(state.collapseMenu)}
                </Popover.Button>
                <Popover.Overlay className='fixed inset-0 bg-black opacity-30 lg:opacity-0 z-3' />
                <div className='relative z-10'>
                  <Transition
                    as={Fragment}
                    enter='transition ease-out duration-200'
                    enterFrom='opacity-0 translate-y-1'
                    enterTo='opacity-100 translate-y-0'
                    leave='transition ease-in duration-150'
                    leaveFrom='opacity-100 translate-y-0'
                    leaveTo='opacity-0 translate-y-1'
                  >
                    <Popover.Panel className='fixed bottom-0 lg:bottom-[inherit] lg:absolute left-0 z-3 flex flex-col rounded border border-solid border-customBlack-200 bg-customBlack-100 shadow-menuShadow w-screen h-[66vh] lg:w-auto lg:h-auto lg:min-w-[580px] lg:max-w-[999px]'>
                      <Tab.Group
                        selectedIndex={state.selectedTabIndex}
                        onChange={(index) => handleChangeTab(index)}
                      >
                        <Tab.List className='relative flex'>
                          {state.gameGroups.map((group) => (
                            <Tab
                              key={`game-group-tab-list-${group.id}`}
                              className={({ selected }) =>
                                classNames(
                                  'relative flex flex-1 items-center justify-center py-4 px-0 focus:outline-none',
                                  'text-base font-semibold uppercase whitespace-nowrap',
                                  selected
                                    ? 'dark:text-gray-100 border-b-2 border-solid border-primary bg-customBlack-200'
                                    : 'dark:text-gray-100 dark:lg:text-customBlack-900 lg:text-black hover:bg-customBlack-200 hover:text-gray-100 border-b-2 border-solid border-customBlack-300 hover:border-primary'
                                )
                              }
                            >
                              {group.title}
                            </Tab>
                          ))}
                        </Tab.List>
                        <Tab.Panels className='min-h-[19rem] bg-customBlack-300 border-b border-solid border-customBlack-300 grid lg:flex flex-1 gap-y-px gap-x-px focus:outline-none'>
                          {state.gameGroups.map((group) => (
                            <Tab.Panel
                              key={`game-group-tab-panel-${group.id}`}
                              className={classNames(
                                'min-h-[19rem] grid lg:flex flex-1 gap-y-px gap-x-px',
                                `${group.prefix}`
                              )}
                            >
                              {group.tagsList.map((tagList) => (
                                <div
                                  key={`tag-list-${tagList.id}`}
                                  className={classNames(
                                    'order-1 w-full bg-customBlack-100 flex flex-col max-h-[unset] lg:max-h-[19rem] overflow-hidden',
                                    `${tagList.prefix}`
                                  )}
                                >
                                  <div className='min-w-[5rem] px-2 pt-2 pb-1 flex items-center justify-center font-bold text-sm text-customBlack-900 leading-8'>
                                    {tagList.title}
                                  </div>
                                  <div className='overflow-x-hidden overflow-y-auto flat-scroll'>
                                    {tagList.tags.map((tag, index) => (
                                      <div
                                        key={`tag-${tag.title}-${index}`}
                                        className={classNames(
                                          'order-1 w-full flex items-center justify-center min-h-[2.5rem] px-5 py-1 leading-[1.1] text-base font-medium  text-center whitespace-nowrap hover:bg-customBlack-200',
                                          tag.active
                                            ? 'sticky bg-customBlack-200 top-0 bottom-0 z-1'
                                            : 'relative shrink-0 ',
                                          tag.disabled
                                            ? 'text-customBlack-900 bg-transparent cursor-not-allowed'
                                            : 'text-gray-100 cursor-pointer'
                                        )}
                                      >
                                        <div className='relative flex items-center justify-center'>
                                          <span>
                                            {tag.title}
                                            {tag.subTitle && (
                                              <span className='text-[0.7rem]'>
                                                {tag.subTitle}
                                              </span>
                                            )}
                                          </span>
                                          {!tag.unlock && (
                                            <i className='mdi mdi-lock ml-2 gameformat-locknot-a'></i>
                                          )}
                                          {tag?.topTag && (
                                            <div className='absolute py-[2px] px-[4px] text-[0.5rem] leading-[1.1] rounded text-black uppercase top-1 -right-8 bg-primary'>
                                              {' '}
                                              top{' '}
                                            </div>
                                          )}
                                          {tag?.soonTag && (
                                            <div className='absolute py-[2px] px-[4px] text-[0.5rem] leading-[1.1] rounded text-black uppercase top-1 -right-8 bg-customBlack-900'>
                                              {' '}
                                              soon{' '}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </Tab.Panel>
                          ))}
                        </Tab.Panels>
                      </Tab.Group>
                    </Popover.Panel>
                  </Transition>
                </div>
              </>
            )}
          </Popover>
        </div>
        <div className='relative flex-1 h-[inherit]'>
          <div className='absolute top-0 left-0 rounded z-2 w-full min-w-0'>
            <EventCards
              events={state.events}
              collapseStatus={state.collapseMenu}
              handleDetail={handleToggleEventDetail}
            />
          </div>
        </div>
      </div>
      <Transition appear show={state.isEventDetailShow} as={Fragment}>
        <Dialog
          as='div'
          className='relative z-10'
          onClose={() => handleToggleEventDetail(false)}
        >
          <div className='fixed inset-0 overflow-y-auto'>
            <div className='relative min-w-full text-center'>
              <Transition.Child
                as={Fragment}
                enter='ease-out duration-300'
                enterFrom='opacity-0 scale-95'
                enterTo='opacity-100 scale-100'
                leave='ease-in duration-200'
                leaveFrom='opacity-100 scale-100'
                leaveTo='opacity-0 scale-95'
              >
                <Dialog.Panel className='relative w-full max-w-full transform overflow-hidden text-left align-middle transition-all bg-customBlack-50 lg:bg-transparent'>
                  <div className='relative hidden lg:flex shrink-0 my-0.5 mx-0 z-3 h-[9.25em] bg-black bg-opacity-70'>
                    <div className='flex'>
                      <div className='relative p-[1px] bg-clip-padding flex flex-col min-h-[9.25em]'>
                        <ShortcutButtons
                          collapseStatus={false}
                          handleCollapse={handleCollapse}
                        />
                      </div>
                      <div
                        className='max-h-[9.25em] min-w-[7.625rem] dark:bg-customBlack-100 dark:hover:bg-customBlack-500 hover:cursor-pointer border-2 border-solid border-transparent px-3.5 pt-1 pb-1 text-customBlack-900 rounded bg-clip-padding relative group'
                        onClick={() => handleToggleGroupDetail(true)}
                      >
                        {renderSelectedGroup(false)}
                      </div>
                    </div>
                    <div className='relative flex-1 h-[inherit]'>
                      <div className='absolute top-0 left-0 rounded z-2 w-full min-w-0'>
                        <div className='relative overflow-x-auto overflow-y-hidden select-none w-full top-0 rounded hidden lg:flex'>
                          {state.events.map((item, i) => (
                            <div
                              key={`${item.title}-${i}`}
                              className={`
                            ${
                              item.active
                                ? 'animate-border from-teal-500 via-purple-500 to-pink-500 bg-[length:400%_400%] p-0.5 transition bg-gradient-to-r'
                                : 'border-transparent border-2 border-solid hover:border-primary'
                            }
                            h-[9.25em] min-w-[7.625em] group overflow-hidden rounded shrink-0  bg-clip-padding flex cursor-pointer`}
                            >
                              <div
                                className={`
                              ${
                                item.active
                                  ? 'bg-white dark:bg-gray-800'
                                  : 'bg-white dark:bg-customBlack-100'
                              }
                              flex-col w-full h-full flex dark:group-hover:bg-gray-800`}
                              >
                                <div
                                  className={`
                                ${
                                  item.active
                                    ? 'text-primary'
                                    : 'dark:text-customBlack-900'
                                }
                                h-auto px-[0.8em] pt-[0.25em] pb-0 underline flex items-center text-[1em] font-bold uppercase group-hover:text-primary rtpFont`}
                                >
                                  {' '}
                                  {item.title}{' '}
                                </div>
                                <div className='w-full'>
                                  {item.actions &&
                                    item.actions.length &&
                                    item.actions.map((action, i) => (
                                      <div
                                        key={`${item.title}-${action.text}-${i}`}
                                        className='leading-[1.125em] h-[1.125em] hidden lg:flex items-center hover:bg-gray-200 dark:hover:bg-customBlack-300'
                                      >
                                        <div
                                          className={`
                                      ${
                                        item.active
                                          ? 'text-black dark:text-gray-100'
                                          : 'text-black dark:text-customBlack-900'
                                      }
                                      py-0 px-[0.8em] text-[1em] w-full flex items-center whitespace-nowrap uppercase dark:group-hover:text-gray-100`}
                                        >
                                          {action.text} {action?.value}
                                        </div>
                                      </div>
                                    ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className='relative flex lg:hidden shrink-0 flex-col my-0.5 mx-0 z-3 h-auto'>
                    <div className='relative flex h-2.5em'>
                      <div className='relative p-[1px] bg-clip-padding flex flex-col min-h-[2.5em]'>
                        <div className='flex items-center gap-1 h-full'>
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
                        </div>
                      </div>

                      <div
                        className='max-h-[9.25em] min-w-[7.625rem] dark:bg-customBlack-100 dark:hover:bg-customBlack-500 hover:cursor-pointer border-2 border-solid border-transparent px-3.5 pt-1 pb-1 text-customBlack-900 rounded bg-clip-padding relative group'
                        onClick={() => handleToggleGroupDetail(true)}
                      >
                        {renderSelectedGroup(false)}
                      </div>
                    </div>
                    <div className='relative flex-1 h-[inherit]'>
                      <div className='relative overflow-x-hidden overflow-y-auto select-none w-full rounded flex flex-col px-[0.125em] pt-[0.5em] pb-[2.5em]'>
                        {state.events.map((item, i) => (
                          <div
                            key={`${item.title}-${i}`}
                            className={`
                            ${
                              item.active
                                ? 'animate-border from-teal-500 via-purple-500 to-pink-500 bg-[length:400%_400%] p-0.5 transition bg-gradient-to-r'
                                : 'border-transparent border-2 border-solid hover:border-primary'
                            }
                            h-[9.25em] min-w-[7.625em] group overflow-hidden rounded shrink-0  bg-clip-padding flex cursor-pointer`}
                          >
                            <div
                              className={`
                              ${
                                item.active
                                  ? 'bg-white dark:bg-gray-800'
                                  : 'bg-white dark:bg-customBlack-100'
                              }
                              flex-col w-full h-full flex dark:group-hover:bg-gray-800`}
                            >
                              <div
                                className={`
                                ${
                                  item.active
                                    ? 'text-primary'
                                    : 'dark:text-customBlack-900'
                                }
                                h-auto px-[0.8em] pt-[0.25em] pb-0 underline flex items-center text-[1.35em] font-bold uppercase group-hover:text-primary`}
                              >
                                {' '}
                                {item.title}{' '}
                              </div>
                              <div className='w-full'>
                                {item.actions &&
                                  item.actions.length &&
                                  item.actions.map((action, i) => (
                                    <div
                                      key={`${item.title}-${action.text}-${i}`}
                                      className='leading-[1.125em] h-[1.125em] flex items-center hover:bg-gray-200 dark:hover:bg-customBlack-300'
                                    >
                                      <div
                                        className={`
                                        ${
                                          item.active
                                            ? 'text-black dark:text-gray-100'
                                            : 'text-black dark:text-customBlack-900'
                                        }
                                        py-0 px-[0.8em] text-[1.35em] w-full flex items-center whitespace-nowrap uppercase dark:group-hover:text-gray-100`}
                                      >
                                        {action.text} {action?.value}
                                      </div>
                                    </div>
                                  ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className='w-full flex lg:hidden items-center justify-center h-10 rounded-b-[8px] cursor-pointer'>
                    <div
                      className='flex items-center justify-center rounded-full bg-transparent text-[2rem] w-8 h-8 hover:bg-[hsla(0,0%,100%,0.125)]'
                      onClick={() => handleToggleEventDetail(false)}
                    >
                      <i className='mdi mdi-chevron-up'></i>
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>

              <div className='absolute top-[9.25em] left-1/2 -translate-x-1/2 z-1 bg-black bg-opacity-70 hidden lg:flex items-center justify-center h-10 w-20 rounded-b-[8px] cursor-pointer'>
                <div
                  className='flex items-center justify-center rounded-full bg-transparent text-[2rem] w-8 h-8 hover:bg-[hsla(0,0%,100%,0.125)]'
                  onClick={() => handleToggleEventDetail(false)}
                >
                  <i className='mdi mdi-chevron-up'></i>
                </div>
              </div>
            </div>
          </div>
        </Dialog>
      </Transition>
      <Transition appear show={state.isGameGroupShow} as={Fragment}>
        <Dialog
          as='div'
          className='relative z-[11]'
          onClose={() => handleToggleGroupDetail(false)}
        >
          <Transition.Child
            as={Fragment}
            enter='ease-out duration-300'
            enterFrom='opacity-0'
            enterTo='opacity-100'
            leave='ease-in duration-200'
            leaveFrom='opacity-100'
            leaveTo='opacity-0'
          >
            <div className='fixed inset-0 bg-black bg-opacity-75' />
          </Transition.Child>
          <div className='fixed inset-0 overflow-y-auto'>
            <div className='flex min-h-full items-center justify-center'>
              <Transition.Child
                as={Fragment}
                enter='ease-out duration-300'
                enterFrom='opacity-0 scale-95'
                enterTo='opacity-100 scale-100'
                leave='ease-in duration-200'
                leaveFrom='opacity-100 scale-100'
                leaveTo='opacity-0 scale-95'
              >
                <Dialog.Panel className='absolute bottom-0 lg:top-1/2 -translate-x-1/2 lg:-translate-y-1/2 left-1/2'>
                  <div className='z-3 flex flex-col rounded border border-solid border-customBlack-200 bg-customBlack-100 shadow-menuShadow w-screen h-[66vh] lg:w-auto lg:h-auto lg:min-w-[580px] lg:max-w-[999px]'>
                    <Tab.Group
                      selectedIndex={state.selectedTabIndex}
                      onChange={(index) => handleChangeTab(index)}
                    >
                      <Tab.List className='relative flex'>
                        {state.gameGroups.map((group) => (
                          <Tab
                            key={`game-group-tab-list-${group.id}`}
                            className={({ selected }) =>
                              classNames(
                                'relative flex flex-1 items-center justify-center py-4 px-0 focus:outline-none',
                                'text-base font-semibold uppercase whitespace-nowrap',
                                selected
                                  ? 'dark:text-gray-100 border-b-2 border-solid border-primary bg-customBlack-200'
                                  : 'dark:text-gray-100 dark:lg:text-customBlack-900 lg:text-black hover:bg-customBlack-200 hover:text-gray-100 border-b-2 border-solid border-customBlack-300 hover:border-primary'
                              )
                            }
                          >
                            {group.title}
                          </Tab>
                        ))}
                      </Tab.List>
                      <Tab.Panels className='min-h-[19rem] bg-customBlack-300 border-b border-solid border-customBlack-300 grid lg:flex flex-1 gap-y-px gap-x-px focus:outline-none'>
                        {state.gameGroups.map((group) => (
                          <Tab.Panel
                            key={`game-group-tab-panel-${group.id}`}
                            className={classNames(
                              'min-h-[19rem] grid lg:flex flex-1 gap-y-px gap-x-px',
                              `${group.prefix}`
                            )}
                          >
                            {group.tagsList.map((tagList) => (
                              <div
                                key={`tag-list-${tagList.id}`}
                                className={classNames(
                                  'order-1 w-full bg-customBlack-100 flex flex-col max-h-[unset] lg:max-h-[19rem] overflow-hidden',
                                  `${tagList.prefix}`
                                )}
                              >
                                <div className='min-w-[5rem] px-2 pt-2 pb-1 flex items-center justify-center font-bold text-sm text-customBlack-900 leading-8'>
                                  {tagList.title}
                                </div>
                                <div className='overflow-x-hidden overflow-y-auto flat-scroll'>
                                  {tagList.tags.map((tag, index) => (
                                    <div
                                      key={`tag-${tag.title}-${index}`}
                                      className={classNames(
                                        'order-1 w-full flex items-center justify-center min-h-[2.5rem] px-5 py-1 leading-[1.1] text-base font-medium  text-center whitespace-nowrap hover:bg-customBlack-200',
                                        tag.active
                                          ? 'sticky bg-customBlack-200 top-0 bottom-0 z-1'
                                          : 'relative shrink-0 ',
                                        tag.disabled
                                          ? 'text-customBlack-900 bg-transparent cursor-not-allowed'
                                          : 'text-gray-100 cursor-pointer'
                                      )}
                                    >
                                      <div className='relative flex items-center justify-center'>
                                        <span>
                                          {tag.title}
                                          {tag.subTitle && (
                                            <span className='text-[0.7rem]'>
                                              {tag.subTitle}
                                            </span>
                                          )}
                                        </span>
                                        {!tag.unlock && (
                                          <i className='mdi mdi-lock ml-2 gameformat-locknot-a'></i>
                                        )}
                                        {tag?.topTag && (
                                          <div className='absolute py-[2px] px-[4px] text-[0.5rem] leading-[1.1] rounded text-black uppercase top-1 -right-8 bg-primary'>
                                            {' '}
                                            top{' '}
                                          </div>
                                        )}
                                        {tag?.soonTag && (
                                          <div className='absolute py-[2px] px-[4px] text-[0.5rem] leading-[1.1] rounded text-black uppercase top-1 -right-8 bg-customBlack-900'>
                                            {' '}
                                            soon{' '}
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </Tab.Panel>
                        ))}
                      </Tab.Panels>
                    </Tab.Group>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default TopMenu;
