import { Fragment } from 'react';
import { GameTabMenuModel } from 'pages/view';
import { Popover, Transition } from '@headlessui/react';
import { ImDiamonds, ImClubs, ImHeart, ImSpades } from 'react-icons/im';
import {
  CardSymbol,
  Direction,
  FilterCardsModel,
  HandComboHeight,
  HandComboModel,
} from 'models/layout2.models';
import clsx from 'clsx';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

interface SubMenuComponentProps {
  gameTabMenu: GameTabMenuModel[];
  selectedGameTabMenu: string;
  tabIndex: number;
  filterCards: FilterCardsModel;
  isInclude: boolean;
  handComboStyles: HandComboModel;
  handleClick: (tabIndex: number) => void;
  handleSelectContent: (key: string) => void;
  openHelpModal: () => void;
  toggleCardInclude: () => void;
  selectFilterCard: (field: string, value: CardSymbol) => void;
  allClearFilterCard: () => void;
  onChangeStyle: (field: string, value: any) => void;
}

const SubMenu: React.FC<SubMenuComponentProps> = (
  props: SubMenuComponentProps
) => {
  const {
    gameTabMenu,
    selectedGameTabMenu,
    tabIndex,
    filterCards,
    isInclude,
    handComboStyles,
    handleClick,
    handleSelectContent,
    openHelpModal,
    toggleCardInclude,
    selectFilterCard,
    allClearFilterCard,
    onChangeStyle,
  } = props;

  const renderCardSymbol = (symbol: CardSymbol, active: boolean) => {
    switch (symbol) {
      case CardSymbol.Diamond:
        return (
          <ImDiamonds
            className={clsx(
              active && 'text-diamondColor',
              !active && 'text-current',
              'absolute inset-0 m-auto w-[85%] h-[85%]'
            )}
          />
        );
      case CardSymbol.Club:
        return (
          <ImClubs
            className={clsx(
              active && 'text-clubColor',
              !active && 'text-current',
              'absolute inset-0 m-auto w-[85%] h-[85%]'
            )}
          />
        );
      case CardSymbol.Heart:
        return (
          <ImHeart
            className={clsx(
              active && 'text-heartColor',
              !active && 'text-current',
              'absolute inset-0 m-auto w-[85%] h-[85%]'
            )}
          />
        );
      case CardSymbol.Spade:
        return (
          <ImSpades
            className={clsx(
              active && 'text-spadeColor',
              !active && 'text-current',
              'absolute inset-0 m-auto w-[85%] h-[85%]'
            )}
          />
        );
    }
  };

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
    <div className='before:absolute before:bottom-0 before:left-0 before:h-[3px] before:w-screen before:bg-customBlack-200 before:z-1 relative flex shrink-0 h-8 max-w-screen z-2'>
      <div className='before:absolute before:bottom-0 before:left-0 before:h-[3px] before:w-full before:bg-customBlack-200 before:z-2 relative flex gap-1 overflow-x-auto overflow-y-hidden'>
        <div
          className={classNames(
            tabIndex === 0
              ? 'before:bg-primary bg-customBlack-500'
              : 'before:bg-customBlack-200',
            `before:content-[''] before:absolute before:bottom-0 before:left-0 before:h-[3px] before:w-full before:z-3 hover:before:bg-primary`,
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
            `before:content-[''] before:absolute before:bottom-0 before:left-0 before:h-[3px] before:w-full before:z-3 hover:before:bg-primary`,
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
            `before:content-[''] before:absolute before:bottom-0 before:left-0 before:h-[3px] before:w-full before:z-3 hover:before:bg-primary`,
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
            `before:content-[''] before:absolute before:bottom-0 before:left-0 before:h-[3px] before:w-full before:z-3 hover:before:bg-primary`,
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
            <div className='relative z-[4] uppercase font-medium text-[0.8rem] m-auto mr-0 group/filterCard'>
              <div className='relative flex items-center justify-center rounded overflow-hidden cursor-pointer'>
                <div className="relative bg-customBlack-200 flex items-center justify-center py-0 px-0.5 text-gray-100 min-h-[unset] h-5 w-full overflow-hidden after:content-[''] after:absolute after:h-full after:w-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]">
                  <div className='justify-center w-full min-w-[1.5rem] max-w-[1.5rem] leading-none tracking-[0.5px] p-0 flex items-center relative z-2'>
                    <i
                      className={clsx(
                        !isInclude && 'mdi-heart-outline',
                        isInclude && 'mdi-heart',
                        'mdi m-0 text-[1.09rem] w-[0.825rem] h-[0.825rem] relative flex items-center justify-center'
                      )}
                    ></i>
                  </div>
                </div>
                <div className="bg-customBlack-200 border border-solid border-[#ffffff20] min-h-[unset] h-5 relative flex items-center justify-center after:content-[''] after:absolute after:h-full after:w-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]">
                  <i className='mdi mdi-menu-down group-hover/filterCard:rotate-180 text-2xl z-2 text-customBlack-900'></i>
                </div>
              </div>
              <div className='z-0 opacity-0 invisible group-hover/filterCard:visible group-hover/filterCard:z-10 group-hover/filterCard:opacity-100 hover:opacity-100 absolute bg-[#242424] rounded-[4px] shadow-menuShadow h-auto max-h-[32rem] min-w-full top-auto right-0 left-auto bottom-auto uppercase font-medium text-[0.8rem]'>
                <div className='flex flex-col items-center justify-center'>
                  <div className='my-2'>
                    <div className='flex m-0 mb-[2px]'>
                      <div
                        className={clsx(
                          filterCards.primaryCard === CardSymbol.Spade &&
                            'after:opacity-100 after:bg-[hsla(0,0%,100%,0.125)]',
                          `rounded-full w-8 h-8 relative flex items-center justify-center cursor-pointer shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]`
                        )}
                        onClick={() =>
                          selectFilterCard('primaryCard', CardSymbol.Spade)
                        }
                      >
                        <div className='w-7 h-7 relative'>
                          {renderCardSymbol(
                            CardSymbol.Spade,
                            filterCards.primaryCard === CardSymbol.Spade
                          )}
                        </div>
                      </div>
                      <div
                        className={clsx(
                          filterCards.primaryCard === CardSymbol.Heart &&
                            'after:opacity-100 after:bg-[hsla(0,0%,100%,0.125)]',
                          `rounded-full w-8 h-8 relative flex items-center justify-center cursor-pointer shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]`
                        )}
                        onClick={() =>
                          selectFilterCard('primaryCard', CardSymbol.Heart)
                        }
                      >
                        <div className='w-7 h-7 relative'>
                          {renderCardSymbol(
                            CardSymbol.Heart,
                            filterCards.primaryCard === CardSymbol.Heart
                          )}
                        </div>
                      </div>
                      <div
                        className={clsx(
                          filterCards.primaryCard === CardSymbol.Club &&
                            'after:opacity-100 after:bg-[hsla(0,0%,100%,0.125)]',
                          `rounded-full w-8 h-8 relative flex items-center justify-center cursor-pointer shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]`
                        )}
                        onClick={() =>
                          selectFilterCard('primaryCard', CardSymbol.Club)
                        }
                      >
                        <div className='w-7 h-7 relative'>
                          {renderCardSymbol(
                            CardSymbol.Club,
                            filterCards.primaryCard === CardSymbol.Club
                          )}
                        </div>
                      </div>
                      <div
                        className={clsx(
                          filterCards.primaryCard === CardSymbol.Diamond &&
                            'after:opacity-100 after:bg-[hsla(0,0%,100%,0.125)]',
                          `rounded-full w-8 h-8 relative flex items-center justify-center cursor-pointer shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]`
                        )}
                        onClick={() =>
                          selectFilterCard('primaryCard', CardSymbol.Diamond)
                        }
                      >
                        <div className='w-7 h-7 relative'>
                          {renderCardSymbol(
                            CardSymbol.Diamond,
                            filterCards.primaryCard === CardSymbol.Diamond
                          )}
                        </div>
                      </div>
                    </div>
                    <div className='flex m-0 mb-[2px]'>
                      <div
                        className={clsx(
                          filterCards.seconaryCard === CardSymbol.Spade &&
                            'after:opacity-100 after:opacity-100 after:bg-[hsla(0,0%,100%,0.125)]',
                          `rounded-full w-8 h-8 relative flex items-center justify-center cursor-pointer shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]`
                        )}
                        onClick={() =>
                          selectFilterCard('seconaryCard', CardSymbol.Spade)
                        }
                      >
                        <div className='w-7 h-7 relative'>
                          {renderCardSymbol(
                            CardSymbol.Spade,
                            filterCards.seconaryCard === CardSymbol.Spade
                          )}
                        </div>
                      </div>
                      <div
                        className={clsx(
                          filterCards.seconaryCard === CardSymbol.Heart &&
                            'after:opacity-100 after:bg-[hsla(0,0%,100%,0.125)]',
                          `rounded-full w-8 h-8 relative flex items-center justify-center cursor-pointer shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]`
                        )}
                        onClick={() =>
                          selectFilterCard('seconaryCard', CardSymbol.Heart)
                        }
                      >
                        <div className='w-7 h-7 relative'>
                          {renderCardSymbol(
                            CardSymbol.Heart,
                            filterCards.seconaryCard === CardSymbol.Heart
                          )}
                        </div>
                      </div>
                      <div
                        className={clsx(
                          filterCards.seconaryCard === CardSymbol.Club &&
                            'after:opacity-100 after:bg-[hsla(0,0%,100%,0.125)]',
                          `rounded-full w-8 h-8 relative flex items-center justify-center cursor-pointer shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]`
                        )}
                        onClick={() =>
                          selectFilterCard('seconaryCard', CardSymbol.Club)
                        }
                      >
                        <div className='w-7 h-7 relative'>
                          {renderCardSymbol(
                            CardSymbol.Club,
                            filterCards.seconaryCard === CardSymbol.Club
                          )}
                        </div>
                      </div>
                      <div
                        className={clsx(
                          filterCards.seconaryCard === CardSymbol.Diamond &&
                            'after:opacity-100 after:bg-[hsla(0,0%,100%,0.125)]',
                          `rounded-full w-8 h-8 relative flex items-center justify-center cursor-pointer shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]`
                        )}
                        onClick={() =>
                          selectFilterCard('seconaryCard', CardSymbol.Diamond)
                        }
                      >
                        <div className='w-7 h-7 relative'>
                          {renderCardSymbol(
                            CardSymbol.Diamond,
                            filterCards.seconaryCard === CardSymbol.Diamond
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className='flex w-full'>
                    <div
                      className={clsx(
                        isInclude &&
                          'border-primary bg-customBlack-300 text-primary',
                        'p-0 px-2 h-8 min-w-[24px] flex flex-1 shrink-0 items-center justify-center text-[0.8rem] font-medium whitespace-nowrap uppercase cursor-pointer bg-customBlack-500 border-t border-solid border-customBlack-200 hover:bg-customBlack-300'
                      )}
                      onClick={toggleCardInclude}
                    >
                      Include
                    </div>
                    <div
                      className={clsx(
                        !isInclude &&
                          'border-primary bg-customBlack-300 text-primary',
                        'p-0 px-2 h-8 min-w-[24px] flex flex-1 shrink-0 items-center justify-center text-[0.8rem] font-medium whitespace-nowrap uppercase cursor-pointer bg-customBlack-500 border-t border-solid border-customBlack-200 hover:bg-customBlack-300'
                      )}
                      onClick={toggleCardInclude}
                    >
                      Exclude
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='relative z-[4] uppercase font-medium text-[0.8rem] m-auto ml-1 p-0 group/combo'>
              <div className='relative flex items-center justify-center rounded overflow-hidden cursor-pointer'>
                <div className="relative bg-customBlack-200 flex items-center justify-center py-0 px-0.5 text-gray-100 min-h-[unset] h-5 w-full overflow-hidden after:content-[''] after:absolute after:h-full after:w-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]">
                  <div className='justify-center w-full min-w-[1.5rem] max-w-[1.5rem] leading-none tracking-[0.5px] p-0 flex items-center relative z-2'>
                    <div
                      className={clsx(
                        handComboStyles.height ===
                          HandComboHeight.RangeHeight &&
                          'before:h-1/2 before:w-full before:absolute before:bottom-0',
                        handComboStyles.height === HandComboHeight.FullHeight &&
                          'before:h-full before:w-full',
                        handComboStyles.height === HandComboHeight.Normalized &&
                          'before:h-full before:w-[300%] before:rotate-45 before:-ml-[150%] before:flex before:items-center before:justify-center',
                        'm-0 rounded-[2px] border border-solid w-[0.825rem] h-[0.825rem] overflow-hidden relative flex items-center justify-center before:bg-current'
                      )}
                    ></div>
                  </div>
                </div>
                <div className="bg-customBlack-200 border border-solid border-[#ffffff20] min-h-[unset] h-5 relative flex items-center justify-center after:content-[''] after:absolute after:h-full after:w-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]">
                  <i className='mdi mdi-menu-down group-hover/combo:rotate-180 text-2xl z-2 text-customBlack-900'></i>
                </div>
              </div>

              <div className='z-0 opacity-0 invisible group-hover/combo:visible group-hover/combo:z-10 group-hover/combo:opacity-100 hover:opacity-100 absolute bg-[#242424] rounded-[4px] shadow-menuShadow h-auto max-h-[32rem] min-w-full top-auto right-0 left-auto bottom-auto uppercase font-medium text-[0.8rem] py-2'>
                <div
                  className={clsx(
                    handComboStyles.height === HandComboHeight.RangeHeight &&
                      'bg-customBlack-300 text-primary',
                    'relative flex items-center uppercase min-h-[24px] h-9 w-full text-gray-100 text-[0.8rem] font-medium bg-transparent hover:bg-customBlack-300 cursor-pointer'
                  )}
                  onClick={() =>
                    onChangeStyle('height', HandComboHeight.RangeHeight)
                  }
                >
                  <div className='relative w-full min-w-[1.5rem] px-4 leading-none tracking-[0.5px] flex items-center'>
                    <div className='mr-2 rounded-[2px] border border-solid border-current w-[0.825rem] h-[0.825rem] relative flex items-center justify-center before:bg-current before:h-1/2 before:w-full before:absolute before:bottom-0'></div>
                    Range height
                  </div>
                </div>
                <div
                  className={clsx(
                    handComboStyles.height === HandComboHeight.FullHeight &&
                      'bg-customBlack-300 text-primary',
                    'relative flex items-center uppercase min-h-[24px] h-9 w-full text-gray-100 text-[0.8rem] font-medium bg-transparent hover:bg-customBlack-300 cursor-pointer'
                  )}
                  onClick={() =>
                    onChangeStyle('height', HandComboHeight.FullHeight)
                  }
                >
                  <div className='relative w-full min-w-[1.5rem] px-4 leading-none tracking-[0.5px] flex items-center'>
                    <div className='mr-2 rounded-[2px] border border-solid border-current w-[0.825rem] h-[0.825rem] relative flex items-center justify-center before:bg-current before:h-full before:w-full'></div>
                    Full height
                  </div>
                </div>
                <div
                  className={clsx(
                    handComboStyles.height === HandComboHeight.Normalized &&
                      'bg-customBlack-300 text-primary',
                    'relative flex items-center uppercase min-h-[24px] h-9 w-full text-gray-100 text-[0.8rem] font-medium bg-transparent hover:bg-customBlack-300 cursor-pointer'
                  )}
                  onClick={() =>
                    onChangeStyle('height', HandComboHeight.Normalized)
                  }
                >
                  <div className='relative w-full min-w-[1.5rem] px-4 leading-none tracking-[0.5px] flex items-center'>
                    <div className='mr-2 rounded-[2px] border border-solid border-current w-[0.825rem] h-[0.825rem] overflow-hidden relative flex items-center justify-center before:bg-current before:h-full before:w-[300%] before:rotate-45 before:-ml-[150%] before:flex before:items-center before:justify-center'></div>
                    Normalized
                  </div>
                </div>
                <div
                  className={clsx(
                    handComboStyles.direction === Direction.Vertical &&
                      'bg-customBlack-300 text-primary',
                    'relative flex items-center uppercase min-h-[24px] h-9 w-full text-gray-100 text-[0.8rem] font-medium bg-transparent hover:bg-customBlack-300 cursor-pointer border-t border-solid border-customBlack-200'
                  )}
                  onClick={() => onChangeStyle('direction', Direction.Vertical)}
                >
                  <div className='relative w-full min-w-[1.5rem] px-4 leading-none tracking-[0.5px] flex items-center'>
                    <div className='mr-2 rounded-[2px] border border-solid border-current w-[0.825rem] h-[0.825rem] relative flex items-center justify-center before:bg-current before:h-full before:w-1/2 before:absolute before:bottom-0 before:left-0'></div>
                    Vertical
                  </div>
                </div>
                <div
                  className={clsx(
                    handComboStyles.direction === Direction.Horizontal &&
                      'bg-customBlack-300 text-primary',
                    'relative flex items-center uppercase min-h-[24px] h-9 w-full text-gray-100 text-[0.8rem] font-medium bg-transparent hover:bg-customBlack-300 cursor-pointer'
                  )}
                  onClick={() =>
                    onChangeStyle('direction', Direction.Horizontal)
                  }
                >
                  <div className='relative w-full min-w-[1.5rem] px-4 leading-none tracking-[0.5px] flex items-center'>
                    <i className='mdi mdi-poll mr-2 text-[calc(1.25rem*0.875)]'></i>
                    Horizontal
                  </div>
                  <div className='relative mr-2 text-[0.8rem] uppercase font-medium group/line'>
                    <div className='min-h-[unset] h-5 relative flex items-center justify-center rounded-[4px] overflow-hidden uppercase font-medium text-[0.8rem]'>
                      <div className="px-0.5 flex items-center justify-center text-gray-100 min-h-[unset] h-5 w-full relative bg-customBlack-300 after:content-[''] after:absolute after:h-full after:w-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]">
                        <div className='relative w-full min-w-[1.5rem] p-0 leading-none tracking-[0.5px] flex items-center justify-center z-2'>
                          <i
                            className={clsx(
                              handComboStyles.showLine && 'mdi-view-column',
                              !handComboStyles.showLine && 'mdi-square',
                              'mdi m-0 text-[calc(1.25rem*0.875)] w-[0.825rem] h-[0.825rem] relative flex items-center justify-center'
                            )}
                          ></i>
                        </div>
                      </div>
                      <div className="bg-customBlack-300 border-l border-solid border-[#ffffff20] min-h-[unset] h-5 relative flex items-center justify-center after:content-[''] after:absolute after:h-full after:w-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]">
                        <i className='mdi mdi-menu-down group-hover/combo:rotate-180 text-2xl z-2 text-customBlack-900'></i>
                      </div>
                    </div>
                    <div className='z-0 opacity-0 invisible group-hover/line:visible group-hover/line:z-[11] group-hover/line:opacity-100 hover:opacity-100 fixed bg-[#242424] rounded-[4px] shadow-menuShadow h-auto max-h-[32rem] min-w-[4rem] top-auto right-auto left-auto bottom-auto -translate-x-1/2 uppercase font-medium text-[0.8rem] py-2'>
                      <div
                        className={clsx(
                          handComboStyles.showLine &&
                            'bg-customBlack-300 text-primary',
                          'relative flex items-center uppercase min-h-[24px] h-9 w-full text-gray-100 text-[0.8rem] font-medium bg-transparent hover:bg-customBlack-300 cursor-pointer'
                        )}
                        onClick={() => onChangeStyle('showLine', true)}
                      >
                        <div className='relative w-full min-w-[1.5rem] px-4 leading-none tracking-[0.5px] flex items-center'>
                          <i className='mdi mdi-view-column mr-2 text-[calc(1.25rem*0.875)]'></i>
                          Show lines
                        </div>
                      </div>
                      <div
                        className={clsx(
                          !handComboStyles.showLine &&
                            'bg-customBlack-300 text-primary',
                          'relative flex items-center uppercase min-h-[24px] h-9 w-full text-gray-100 text-[0.8rem] font-medium bg-transparent hover:bg-customBlack-300 cursor-pointer'
                        )}
                        onClick={() => onChangeStyle('showLine', false)}
                      >
                        <div className='relative w-full min-w-[1.5rem] px-4 leading-none tracking-[0.5px] flex items-center'>
                          <i className='mdi mdi-square mr-2 text-[calc(1.25rem*0.875)]'></i>
                          Don't show lines
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className='relative flex items-center uppercase min-h-[24px] h-9 w-full text-gray-100 text-[0.8rem] font-medium bg-transparent hover:bg-customBlack-300 border-t border-solid border-customBlack-200 cursor-pointer'
                  onClick={() => openHelpModal()}
                >
                  <div className='relative w-full min-w-[1.5rem] px-4 leading-none tracking-[0.5px] flex items-center'>
                    <i className='mdi mdi-help-circle-outline mr-2 text-sm'></i>
                    Help
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='max-w-[48vw] w-full min-w-0 px-1 order-2'>
            <div className='h-6 relative flex-1 flex items-center ml-auto mt-[4px]'>
              {!!filterCards.primaryCard || !!filterCards.seconaryCard ? (
                <>
                  <div className='relative flex min-w-0 my-0 mr-[2px] ml-auto'>
                    <div className='relative max-w-full w-auto flex items-center gap-[2px] h-full py-0 px-2'>
                      {filterCards.primaryCard && (
                        <div
                          className="relative text-[0.8rem] leading-[1px] uppercase whitespace-nowrap z-2 bg-customBlack-200 font-medium flex shrink-0 items-center justify-center cursor-pointer rounded-[99px] py-0 px-[0.75em] h-[2em] w-auto text-gray-100 before:content-[''] before:absolute before:top-0 before:left-0 before:rounded-[99px] before:h-full before:w-full before:-z-1 before:opacity-0 hover:before:opacity-100 hover:before:bg-[rgba(255,255,255,0.125)]"
                          onClick={() =>
                            selectFilterCard(
                              'primaryCard',
                              filterCards.primaryCard
                            )
                          }
                        >
                          <div className='w-6 h-6 relative'>
                            {renderCardSymbol(filterCards.primaryCard, true)}
                          </div>
                          <i className="mdi mdi-close p-[4px] ml-[4px] text-base leading-none lin relative flex items-center justify-center shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]"></i>
                        </div>
                      )}
                      {filterCards.seconaryCard && (
                        <div
                          className="relative text-[0.8rem] leading-[1px] uppercase whitespace-nowrap z-2 bg-customBlack-200 font-medium flex shrink-0 items-center justify-center cursor-pointer rounded-[99px] py-0 px-[0.75em] h-[2em] w-auto text-gray-100 before:content-[''] before:absolute before:top-0 before:left-0 before:rounded-[99px] before:h-full before:w-full before:-z-1 before:opacity-0 hover:before:opacity-100 hover:before:bg-[rgba(255,255,255,0.125)]"
                          onClick={() =>
                            selectFilterCard(
                              'seconaryCard',
                              filterCards.seconaryCard
                            )
                          }
                        >
                          <div className='w-6 h-6 relative'>
                            {renderCardSymbol(filterCards.seconaryCard, true)}
                          </div>
                          <i className="mdi mdi-close p-[4px] ml-[4px] text-base leading-none lin relative flex items-center justify-center shrink-0 after:content-[''] after:absolute after:h-full after:w-full after:rounded-full after:z-1 after:opacity-0 hover:after:opacity-100 hover:after:bg-[hsla(0,0%,100%,0.125)]"></i>
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    className="relative text-[0.8rem] leading-[1px] tracking-[0.08em] uppercase whitespace-nowrap z-2 bg-customBlack-100 font-medium flex shrink-0 items-center justify-center cursor-pointer border border-solid border-[rgba(255,255,255,0.25)] rounded-[99px] py-0 px-[0.75em] h-[2em] w-auto text-gray-100 before:content-[''] before:absolute before:top-0 before:left-0 before:rounded-[99px] before:h-full before:w-full before:-z-1 before:opacity-0 hover:before:opacity-100 hover:before:bg-[rgba(255,255,255,0.125)]"
                    onClick={allClearFilterCard}
                  >
                    Clear
                  </div>
                </>
              ) : (
                <div className="before:content-[''] before:absolute before:h-[3px] before:w-[1rem] before:z-[4] before:-top-[1px] before:bottom-auto before:-right-[1px] before:left-auto relative flex min-w-0 my-0 mr-[2px] ml-auto">
                  <div className='overflow-x-auto relative max-w-full w-auto flex items-center gap-[2px] h-full py-0 px-2'></div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubMenu;
