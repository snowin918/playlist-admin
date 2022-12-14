import { Fragment, useState } from 'react';
import { CardSymbol, HeaderSize } from 'models/layout2.models';
import { ImDiamonds, ImClubs, ImHeart } from 'react-icons/im';
import reports from 'json/layout2/reports.json';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

interface ReportsContentWidgetState {
  tableHeaderSize: HeaderSize;
}

const ReportsContentWidget: React.FC = () => {
  const [state, setState] = useState({
    tableHeaderSize: HeaderSize.Small,
  } as ReportsContentWidgetState);

  const handleNextSize = () => {
    switch (state.tableHeaderSize) {
      case HeaderSize.Small:
        setState((state) => ({
          ...state,
          tableHeaderSize: HeaderSize.Medium,
        }));
        return;
      case HeaderSize.Medium:
        setState((state) => ({
          ...state,
          tableHeaderSize: HeaderSize.Large,
        }));
        return;
      case HeaderSize.Large:
        setState((state) => ({
          ...state,
          tableHeaderSize: HeaderSize.Small,
        }));
        return;
    }
  };

  const renderSize = () => {
    switch (state.tableHeaderSize) {
      case HeaderSize.Small:
        return 'S';
      case HeaderSize.Medium:
        return 'M';
      case HeaderSize.Large:
        return 'L';
    }
  };

  const renderCardSymbol = (symbol: CardSymbol) => {
    switch (symbol) {
      case CardSymbol.Diamond:
        return <ImDiamonds className='w-4 text-diamondColor' />;
      case CardSymbol.Club:
        return <ImClubs className='w-4 text-clubColor' />;
      case CardSymbol.Heart:
        return <ImHeart className='w-4 text-heartColor' />;
    }
  };

  return (
    <div className='relative flex flex-1 flex-col z-1'>
      <div className='backdrop-blur-[6px] absolute min-h-full left-0 top-0 h-auto w-auto bg-[rgba(0,0,0,.525)] min-w-full z-[6] overflow-auto flex justify-center'>
        <div className='mt-2 lg:mt-16 mx-2 lg:mx-4 text-center bg-customBlack-50 p-8 rounded-lg self-start flex flex-col items-center shadow-[0_0_4px_#121212]'>
          <div className='rtpFont max-w-[45rem] mb-1 text-[1.75rem] font-bold text-gray-100'>
            Select a post-flop spot to see reports.
          </div>
          {/* <div className='mt-4 mx-auto'>
            <button className="relative mt-2 text-base font-medium tracking-widest uppercase bg-customBlack-500 min-h-[52px] h-[3.25rem] min-w-[5.75rem] py-0 px-[1.4rem] rounded before:content-[''] before:absolute before:bottom-0 before:left-0 before:top-0 before:right-0 before:opacity-0 hover:before:opacity-10 before:bg-white before:rounded">
              <span className='max-w-full flex items-center justify-center'>
                <i className='mdi mdi-bookmark-outline text-2xl mr-2'></i>
                Select postflop spot
              </span>
            </button>
          </div> */}
        </div>
      </div>
      <div className='relative flex flex-col flex-1 shrink-0'>
        <div className='sticky z-3 h-0 right-0 top-0'>
          <div
            className='absolute right-0 h-4 w-4 rounded font-bold text-customBlack-900 text-xs text-center bg-customBlack-300 cursor-pointer hover:text-gray-100 hover:bg-customBlack-900'
            onClick={handleNextSize}
          >
            {renderSize()}
          </div>
        </div>
        <div className='max-w-[100vw] relative overflow-y-hidden overflow-x-auto'>
          <div className='w-full rounded overflow-hidden border-spacing-0 text-left'>
            <div className='overflow-y-auto relative'>
              <div className='sticky top-0 z-3 min-w-[82.75rem]'>
                <div className='relative z-2 w-full'>
                  <div className='flex'>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[9.375rem] sticky top-0 left-0 z-2 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span>Turns</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[12.5rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'rtpFont cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span>Strategy</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[6.25rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span>Check </span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[6.25rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span>Bet 1.5</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[6.25rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span>Bet 4</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[9rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span>All-in 97.5</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[8.125rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <i className='mdi mdi-crown mr-1'></i>
                      <span>EV IP</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[8.125rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span>EV OOP</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[8.125rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <i className='mdi mdi-crown mr-1'></i>
                      <span>EQ IP %</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[8.125rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span>EQ OOP %</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[8.125rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <i className='mdi mdi-crown mr-1'></i>
                      <span>EQR IP %</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[8.125rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center justify-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span>EQR OOP %</span>
                    </div>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[3.25rem] sticky top-0 z-1 py-0 px-2 font-medium text-base leading-4',
                        'flex items-center shrink-0',
                        'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                      )}
                    >
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
              <div className='relative w-full min-w-[82.75rem] box-border'>
                {reports.map((item, index) => (
                  <div className='w-full flex z-0 group' key={index}>
                    <div
                      className={classNames(
                        state.tableHeaderSize === HeaderSize.Small
                          ? 'h-8'
                          : state.tableHeaderSize === HeaderSize.Medium
                          ? 'h-10'
                          : 'h-12',
                        'w-[9.375rem] sticky left-0 z-2 py-0 px-2',
                        'shadow-[0_0_0_1px_#3f3f3f] flex items-center shrink-0',
                        'cursor-pointer bg-customBlack-100 group-hover:bg-gray-800'
                      )}
                    >
                      <div className='pl-2 cursor-pointer flex items-center'>
                        {item.cards.map((card, index) => (
                          <Fragment
                            key={`${card.name}-${card.symbol}-${index}`}
                          >
                            <div
                              className={classNames(
                                state.tableHeaderSize === HeaderSize.Small
                                  ? 'text-diamondColor'
                                  : state.tableHeaderSize === HeaderSize.Medium
                                  ? 'text-clubColor'
                                  : 'text-heartColor',
                                'flex items-center justify-center',
                                ' font-medium text-lg pr-px'
                              )}
                            >
                              {card.name}
                            </div>
                            <div className='block w-4 relative '>
                              {renderCardSymbol(card.symbol)}
                            </div>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <div className='flex flex-1'>
                      <div
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[12.5rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2 pl-0',
                          'flex items-center justify-center shrink-0',
                          'bg-customBlack-100 group-hover:bg-gray-800'
                        )}
                      >
                        <div className='flex h-full w-full overflow-hidden'>
                          <div
                            style={{ width: `${item.check}%` }}
                            className='h-full bg-checkColor text-checkColor'
                          ></div>
                          <div
                            style={{ width: `${item.bet1_5}%` }}
                            className='h-full bg-bet1Color text-bet1Color'
                          ></div>
                          <div
                            style={{ width: `${item.bet4}%` }}
                            className='h-full bg-bet2Color text-bet2Color'
                          ></div>
                          <div
                            style={{ width: `${item.allIn}%` }}
                            className='h-full bg-allInColor text-allInColor'
                          ></div>
                        </div>
                      </div>
                      <div className='flex'>
                        <div
                          className={classNames(
                            state.tableHeaderSize === HeaderSize.Small
                              ? 'h-8'
                              : state.tableHeaderSize === HeaderSize.Medium
                              ? 'h-10'
                              : 'h-12',
                            'w-[6.25rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                            'flex items-center shrink-0',
                            'bg-customBlack-100 group-hover:bg-gray-800'
                          )}
                        >
                          <div className='my-0 mx-auto absolute w-full text-center z-1 left-0'>
                            {Math.round(item.check * 10) / 10}
                          </div>
                          <div
                            style={{ width: `${item.check}%` }}
                            className='h-full bg-checkColor text-checkColor absolute left-0 z-0'
                          ></div>
                        </div>
                        <div
                          className={classNames(
                            state.tableHeaderSize === HeaderSize.Small
                              ? 'h-8'
                              : state.tableHeaderSize === HeaderSize.Medium
                              ? 'h-10'
                              : 'h-12',
                            'w-[6.25rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                            'flex items-center shrink-0',
                            'bg-customBlack-100 group-hover:bg-gray-800'
                          )}
                        >
                          <div className='my-0 mx-auto absolute w-full text-center z-1 left-0'>
                            {Math.round(item.bet1_5 * 10) / 10}
                          </div>
                          <div
                            style={{ width: `${item.bet1_5}%` }}
                            className='h-full bg-bet1Color text-bet1Color absolute left-0 z-0'
                          ></div>
                        </div>
                        <div
                          className={classNames(
                            state.tableHeaderSize === HeaderSize.Small
                              ? 'h-8'
                              : state.tableHeaderSize === HeaderSize.Medium
                              ? 'h-10'
                              : 'h-12',
                            'w-[6.25rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                            'flex items-center shrink-0',
                            'bg-customBlack-100 group-hover:bg-gray-800'
                          )}
                        >
                          <div className='my-0 mx-auto absolute w-full text-center z-1 left-0'>
                            {Math.round(item.bet4 * 10) / 10}
                          </div>
                          <div
                            style={{ width: `${item.bet4}%` }}
                            className='h-full bg-bet2Color text-bet2Color absolute left-0 z-0'
                          ></div>
                        </div>
                        <div
                          className={classNames(
                            state.tableHeaderSize === HeaderSize.Small
                              ? 'h-8'
                              : state.tableHeaderSize === HeaderSize.Medium
                              ? 'h-10'
                              : 'h-12',
                            'w-[9rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                            'flex items-center shrink-0',
                            'bg-customBlack-100 group-hover:bg-gray-800'
                          )}
                        >
                          <div className='my-0 mx-auto absolute w-full text-center z-1 left-0'>
                            {Math.round(item.allIn * 10) / 10}
                          </div>
                          <div
                            style={{ width: `${item.allIn}%` }}
                            className='h-full bg-allInColor text-allInColor absolute left-0 z-0'
                          ></div>
                        </div>
                      </div>
                      <div
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[8.125rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                          'flex items-center justify-center shrink-0',
                          'bg-customBlack-100 group-hover:bg-gray-800'
                        )}
                      >
                        {item.evIP}
                      </div>
                      <div
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[8.125rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                          'flex items-center justify-center shrink-0',
                          'bg-customBlack-100 group-hover:bg-gray-800'
                        )}
                      >
                        {item.evOOP}
                      </div>
                      <div
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[8.125rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                          'flex items-center justify-center shrink-0',
                          'bg-customBlack-100 group-hover:bg-gray-800'
                        )}
                      >
                        {item.eqIP}
                      </div>
                      <div
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[8.125rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                          'flex items-center justify-center shrink-0',
                          'bg-customBlack-100 group-hover:bg-gray-800'
                        )}
                      >
                        {item.eqOOP}
                      </div>
                      <div
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[8.125rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                          'flex items-center justify-center shrink-0',
                          'bg-customBlack-100 group-hover:bg-gray-800'
                        )}
                      >
                        {item.eqrIP}
                      </div>
                      <div
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[8.125rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                          'flex items-center justify-center shrink-0',
                          'bg-customBlack-100 group-hover:bg-gray-800'
                        )}
                      >
                        {item.eqrOOP}
                      </div>
                      <div
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[3.25rem] shadow-[0_0_0_1px_#3f3f3f] relative z-0 py-0 px-2',
                          'flex items-center justify-center shrink-0 flex-1',
                          'bg-customBlack-100 group-hover:bg-gray-800'
                        )}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsContentWidget;
