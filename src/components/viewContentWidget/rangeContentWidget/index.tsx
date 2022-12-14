import { useState } from 'react';
import strategyRanges from 'json/layout2/strategyRanges.json';
import ranges from 'json/layout2/ranges.json';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

interface RangeContentWidgetState {
  isActiveKey: string;
}

const RangeContentWidget: React.FC = () => {
  const [state, setState] = useState({
    isActiveKey: '',
  } as RangeContentWidgetState);

  const handleActiveToggleKey = (key: string) => {
    setState((state) => ({
      ...state,
      isActiveKey: key === state.isActiveKey ? '' : key,
    }));
  };

  return (
    <div className='min-h-0 relative flex flex-col flex-1 z-1'>
      <div className='min-h-0 relative w-full flex flex-1'>
        <div className='relative min-w-[42%] w-full hidden lg:flex flex-1 flex-col z-2'></div>
        <div className='relative lg:min-w-[58%] flex flex-1 flex-col z-1'>
          <div className='relative rangeLayout rangeLayoutSM bg-transparent z-2 gap-2 custom2xl:gap-0'>
            <div className='relative flex flex-col min-h-0 z-2 order-1 rangeLayoutLeft'>
              <div className='w-full max-w-[calc(50vw - 0.25rem)] flex justify-between min-h-[1.5rem] flex-row-reverse z-3'>
                <div className='flex flex-row-reverse'>
                  <div className='mx-1 whitespace-nowrap font-bold text-customBlack-900'>
                    <i className='mdi mdi-crown mr-1'></i>
                    UTG
                  </div>
                </div>
                <div className='flex flex-row-reverse'>
                  <div className='mx-1 relative'>
                    <div className='relative text-gray-100'>
                      <i className='mdi mdi-content-copy cursor-pointer'></i>
                    </div>
                  </div>
                </div>
              </div>
              <div className='relative flex flex-1 z-2'>
                <div className='relative grid flex-1 gap-px grid-cols-[repeat(13,1fr)] grid-rows-[repeat(13,1fr)]'>
                  {strategyRanges.map((item) => (
                    <div
                      key={item.key}
                      className={classNames(
                        state.isActiveKey === item.key
                          ? 'rtc_active z-10'
                          : 'z-0 rangeItem',
                        'min-h-[0.5rem] lg:min-h-[2rem] bg-customBlack-100',
                        'flex shrink-0 overflow-hidden cursor-pointer relative text-gray-100'
                      )}
                      style={{
                        backgroundImage: 'linear-gradient(#ff8f00, #ff8f00)',
                        backgroundSize: `100%, 100%`,
                      }}
                      onClick={() => handleActiveToggleKey(item.key)}
                    >
                      <div className='z-1 absolute top-0 left-0 h-full w-full hidden sm:flex items-center justify-center text-[0.8rem] text-gray-100'>
                        {item.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className='relative flex flex-col min-h-0 z-2 order-2 rangeLayoutCenter'>
              <div className='flex flex-col h-full max-w-[auto] custom2xl:max-w-[16rem] min-w-[16rem]'>
                <div className='relative w-full h-full text-base px-2 pb-4 absolute bg-customBlack-50 rounded-b-lg overflow-x-auto overflow-y-hidden max-h-full min-h-0'>
                  <div className='static custom2xl:sticky custom2xl:top-0 bg-customBlack-50 p-0 pt-4'>
                    {ranges.map((item) => (
                      <div className='flex mt-1' key={item.key}>
                        <div className='flex flex-col w-full font-bold'>
                          <div className='grid grid-cols-[1fr_auto_1fr] w-full'>
                            <div
                              className={classNames(
                                item.win.value !== null
                                  ? 'text-primary'
                                  : 'text-customBlack-900',
                                'relative flex justify-start z-1'
                              )}
                            >
                              {item.win.value !== null ? item.win.value : 'N/A'}
                            </div>
                            <div className='relative flex items-center justify-center z-1 text-xs font-bold text-customBlack-900 w-full max-w-[10rem] uppercase'>
                              {' '}
                              {item.key}{' '}
                            </div>
                            <div
                              className={classNames(
                                item.lose.value !== null
                                  ? 'text-error'
                                  : 'text-customBlack-900',
                                'relative flex justify-end z-1'
                              )}
                            >
                              {item.lose.value !== null
                                ? item.lose.value
                                : 'N/A'}
                            </div>
                          </div>
                          <div className="relative flex gap-0 w-full h-3 rounded-full overflow-hidden before:content-[''] before:absolute before:left-0 before:top-0 before:bg-customBlack-300 before:rounded-full before:w-full before:h-full">
                            <div
                              className={classNames(
                                item.win.value !== null ? 'flex' : 'hidden',
                                'absolute w-1/2 h-full right-1/2 bg-primary justify-end rounded-[1px]'
                              )}
                            ></div>
                            <div
                              className={classNames(
                                item.lose.value !== null ? 'flex' : 'hidden',
                                'absolute w-1/2 h-full left-1/2 bg-customBlack-400 justify-start rounded-[1px]'
                              )}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className='bg-customBlack-100 p-2 mt-2 rounded self-start flex flex-col text-center text-sm'>
                      <div className='text-center font-medium text-customBlack-900'>
                        Select a post-flop spot to see ranges comparison.
                      </div>
                      <button className="mt-2 custom2xl:mt-4 relative z-1 w-auto h-[2em] py-0 px-[0.5em] rounded text-gray-100 text-sm font-medium uppercase bg-customBlack-500 before:content-[''] before:absolute before:bottom-0 before:left-0 before:top-0 before:right-0 before:opacity-0 hover:before:opacity-10 before:bg-white before:rounded">
                        <span className='max-w-full flex items-center justify-center'>
                          <i className='mdi mdi-bookmark-outline text-xl mr-2'></i>
                          Select postflop spot
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='relative flex flex-col min-h-0 z-2 order-3 rangeLayoutRight'>
              <div className='w-full max-w-[calc(50vw - 0.25rem)] flex justify-between min-h-[1.5rem] z-3'>
                <div className='flex flex-row-reverse'>
                  <div className='mx-1 whitespace-nowrap font-bold text-customBlack-900'>
                    Opponent
                  </div>
                </div>
                <div className='flex flex-row-reverse'>
                  <div className='mx-1 relative'>
                    <div className='relative text-gray-100'>
                      <i className='mdi mdi-content-copy cursor-pointer'></i>
                    </div>
                  </div>
                </div>
              </div>
              <div className='relative flex flex-1 z-2'>
                <div className='relative grid flex-1 gap-px grid-cols-[repeat(13,1fr)] grid-rows-[repeat(13,1fr)]'>
                  {strategyRanges.map((item) => (
                    <div
                      key={item.key}
                      className={classNames(
                        'min-h-[0.5rem] lg:min-h-[2rem] bg-customBlack-100 h-full w-full studyRangeItem',
                        'flex shrink-0 overflow-hidden relative z-0 text-gray-100'
                      )}
                    >
                      <div className='z-1 absolute top-0 left-0 h-full w-full  hidden sm:flex items-center justify-center text-[0.8rem] text-gray-100 opacity-25'>
                        {item.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className='relative hidden flex-col min-h-0 z-2'>
            <div className='flex flex-col max-w-[auto] min-w-[auto]'>
              <div className='relative max-h-full min-h-0 w-full text-base px-2 pb-4 bg-customBlack-50 rounded-b-[8px]'>
                <div className='static bg-customBlack-50 p-0 pt-4'>
                  {ranges.map((item) => (
                    <div className='flex mt-1' key={item.key}>
                      <div className='flex flex-col w-full font-bold'>
                        <div className='grid grid-cols-[1fr_auto_1fr] w-full'>
                          <div
                            className={classNames(
                              item.win.value !== null
                                ? 'text-primary'
                                : 'text-customBlack-900',
                              'relative flex justify-start z-1'
                            )}
                          >
                            {item.win.value !== null ? item.win.value : 'N/A'}
                          </div>
                          <div className='relative flex items-center justify-center z-1 text-xs font-bold text-customBlack-900 w-full max-w-[10rem] uppercase'>
                            {' '}
                            {item.key}{' '}
                          </div>
                          <div
                            className={classNames(
                              item.lose.value !== null
                                ? 'text-error'
                                : 'text-customBlack-900',
                              'relative flex justify-end z-1'
                            )}
                          >
                            {item.lose.value !== null ? item.lose.value : 'N/A'}
                          </div>
                        </div>
                        <div className="relative flex gap-0 w-full h-3 rounded-full overflow-hidden before:content-[''] before:absolute before:left-0 before:top-0 before:bg-customBlack-300 before:rounded-full before:w-full before:h-full">
                          <div
                            className={classNames(
                              item.win.value !== null ? 'flex' : 'hidden',
                              'absolute w-1/2 h-full right-1/2 bg-primary justify-end rounded-[1px]'
                            )}
                          ></div>
                          <div
                            className={classNames(
                              item.lose.value !== null ? 'flex' : 'hidden',
                              'absolute w-1/2 h-full left-1/2 bg-customBlack-400 justify-start rounded-[1px]'
                            )}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className='bg-customBlack-100 p-2 mt-2 rounded self-start flex flex-col text-center text-sm'>
                    <div className='rtpFont text-center font-medium text-customBlack-900'>
                      Select a post-flop spot to see ranges comparison.
                    </div>
                    <button className="mt-2 relative z-1 w-auto h-[2em] py-0 px-[0.5em] rounded text-gray-100 text-sm font-medium uppercase bg-customBlack-500 before:content-[''] before:absolute before:bottom-0 before:left-0 before:top-0 before:right-0 before:opacity-0 hover:before:opacity-10 before:bg-white before:rounded">
                      <span className='max-w-full flex items-center justify-center'>
                        <i className='mdi mdi-bookmark-outline text-xl mr-2'></i>
                        Select postflop spot
                      </span>
                    </button>
                  </div>
                  <div></div>
                </div>
              </div>
            </div>
          </div>
          <div className='relative hidden lg:flex flex-1 p-4 pt-6 z-1 lg:max-h-56 custom2xl:max-h-full'>
            <div className='backdrop-blur-[6px] absolute min-h-full left-0 top-0 h-auto w-auto bg-[rgba(0,0,0,0.525)] min-w-full z-[6] overflow-auto flex justify-center'>
              <div className='mt-2 lg:mt-8 mx-2 lg:mx-4 text-center bg-customBlack-50 p-8 rounded-lg self-start flex flex-col items-center shadow-[0_0_4px_#121212]'>
                <div className='rtpFont max-w-[45rem] mb-1 font-bold text-[1.25rem] text-gray-100'>
                  Select a post-flop spot to see more info.
                </div>
                {/* <div className='mt-4 mx-auto'>
                  <button className="relative mt-2 text-base font-medium uppercase tracking-widest bg-customBlack-500 min-h-[52px] h-[3.25rem] min-w-[5.75rem] py-0 px-[1.4rem] rounded before:content-[''] before:absolute before:bottom-0 before:left-0 before:top-0 before:right-0 before:opacity-0 hover:before:opacity-10 before:bg-white before:rounded">
                    <span className='max-w-full flex items-center justify-center'>
                      <i className='mdi mdi-bookmark-outline text-2xl mr-2'></i>
                      Select postflop spot
                    </span>
                  </button>
                </div> */}
              </div>
            </div>
            <div className='relative flex flex-1'></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RangeContentWidget;
