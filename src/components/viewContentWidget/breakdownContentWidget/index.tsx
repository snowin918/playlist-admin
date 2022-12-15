import { useState } from 'react';
import { HeaderSize } from 'models/layout2.models';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

interface ReportsContentWidgetState {
  tableHeaderSize: HeaderSize;
}

const BreakdownContentWidget: React.FC = () => {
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

  return (
    <div className='relative min-h-0 flex flex-1 z-1'>
      <div className='backdrop-blur-[6px] absolute min-h-full left-0 top-0 h-auto w-auto bg-[rgba(0,0,0,.525)] min-w-full z-[6] overflow-auto flex justify-center'>
        <div className='mt-2 lg:mt-16 mx-2 lg:mx-4 text-center bg-customBlack-50 p-8 rounded-lg self-start flex flex-col items-center shadow-[0_0_4px_#121212]'>
          <div className='rtpFont max-w-[45rem] mb-1 text-[1.75rem] font-bold text-gray-100'>
            Select a post-flop spot to see Breakdown.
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
      <div className='min-h-0 flex flex-1'>
        <div className='min-w-[36rem] max-w-[36rem] hidden lg:flex flex-col'></div>
        <div className='lg:min-w-[calc(100vw - 36rem)] flex flex-1 flex-col overflow-x-hidden overflow-y-auto'>
          <div className='relative flex flex-col flex-[0_1_0%]'>
            <div className='relative flex flex-col flex-1 shrink-0'>
              <div className='sticky z-3 h-0 right-0 top-0'>
                <div
                  className='absolute right-0 h-4 w-4 rounded font-bold text-customBlack-900 text-xs text-center bg-customBlack-300 cursor-pointer hover:text-gray-100 hover:bg-customBlack-900'
                  onClick={handleNextSize}
                >
                  {renderSize()}
                </div>
              </div>
              <div className='max-w-[100vw] relative'>
                <table className='w-full rounded border-spacing-0 text-left bg-gray-800 rounded-t-none'>
                  <thead className='relative z-2'>
                    <tr className=''>
                      <th
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[140px] font-medium text-base leading-4 py-0 px-2 sticky top-0 z-1',
                          'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                        )}
                      >
                        <div className=''>
                          <span>Category</span>
                        </div>
                      </th>
                      <th
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[110px] font-medium text-base leading-4 py-0 px-2 sticky top-0 z-1',
                          'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                        )}
                      >
                        <div className='text-center whitespace-nowrap'>
                          <span>Range %</span>
                        </div>
                      </th>
                      <th
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[110px] font-medium text-base leading-4 py-0 px-2 sticky top-0 z-1',
                          'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                        )}
                      >
                        <div className='text-center whitespace-nowrap'>
                          <span>Combos</span>
                        </div>
                      </th>
                      <th
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[200px] font-medium text-base leading-4 py-0 px-2 sticky top-0 z-1',
                          'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                        )}
                      >
                        <div className='pl-0 pr-2 flex items-center justify-center whitespace-nowrap'>
                          <span>Performed %</span>
                          <div className='relative pl-2 group'>
                            <i className='mdi mdi-help-circle-outline text-customBlack-900'></i>
                            <div className='opacity-0 hidden h-0 z-0 group-hover:h-auto group-hover:z-10 group-hover:opacity-100 group-hover:block absolute top-8 -left-40 max-w-[320px] rounded font-normal text-sm bg-customBlack-300 p-2 whitespace-normal'>
                              Shows how often each category does selected
                              action(s).
                            </div>
                          </div>
                        </div>
                      </th>
                      <th
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'w-[200px] font-medium text-base leading-4 py-0 px-2 sticky top-0 z-1',
                          'cursor-pointer bg-gray-800 hover:bg-customBlack-300'
                        )}
                      >
                        <div className='pl-0 pr-2 flex items-center justify-center whitespace-nowrap'>
                          <span>Represented %</span>
                          <div className='relative pl-2 group'>
                            <i className='mdi mdi-help-circle-outline text-customBlack-900'></i>
                            <div className='opacity-0 hidden h-0 z-0 group-hover:h-auto group-hover:z-10 group-hover:opacity-100 group-hover:block absolute top-8 -left-40 max-w-[320px] rounded font-normal text-sm bg-customBlack-300 p-2 whitespace-normal'>
                              Shows how many of selected action(s) combos each
                              category represents.
                            </div>
                          </div>
                        </div>
                      </th>
                      <th
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'bg-gray-800 font-medium text-base leading-4 py-0 px-2 sticky top-0 z-1'
                        )}
                      >
                        <div className='flex items-center justify-center whitespace-nowrap'>
                          <span>Summary</span>
                          <div className='relative pl-2 group'>
                            <i className='mdi mdi-help-circle-outline text-customBlack-900'></i>
                            <div className='opacity-0 hidden h-0 z-0 group-hover:h-auto group-hover:z-10 group-hover:opacity-100 group-hover:block absolute top-8 -left-40 max-w-[320px] rounded font-normal text-sm bg-customBlack-300 p-2 whitespace-normal'>
                              Shows each combo in the category with it's
                              strategy. Combos are sorted by equity.
                            </div>
                          </div>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        colSpan={6}
                        className={classNames(
                          state.tableHeaderSize === HeaderSize.Small
                            ? 'h-8'
                            : state.tableHeaderSize === HeaderSize.Medium
                            ? 'h-10'
                            : 'h-12',
                          'p-4 bg-[#191919] z-1 relative shadow-[0_0_0_1px_#3f3f3f]'
                        )}
                      ></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className='flex flex-col p-0 pb-2 pl-1 sticky bottom-0 bg-customBlack-50'>
            <div className='flex font-medium pl-1 py-1'>
              All combos summary
              <div className='relative pl-2 group'>
                <i className='mdi mdi-help-circle-outline text-customBlack-900'></i>
                <div className='opacity-0 hidden h-0 z-0 group-hover:h-auto group-hover:z-10 group-hover:opacity-100 group-hover:block absolute top-8 left-0 min-w-[320px] rounded font-normal text-sm bg-customBlack-300 p-2'>
                  Shows all combos in hero's range and their strategies sorted
                  by equity.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreakdownContentWidget;
