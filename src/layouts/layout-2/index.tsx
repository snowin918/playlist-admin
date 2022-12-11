import Head from 'next/head';
import { useAppSelector } from 'store';
import LeftSidebar1 from 'components/left-sidebar-1';
import RightSidebar1 from 'components/right-sidebar-1';
import Navbar1 from 'components/navbar-1';

export type Layout2Props = {
  children: React.ReactNode;
};

const Layout2: React.FC<Layout2Props> = ({ children }) => {
  const config = useAppSelector((state) => state.config);
  const { background, layout, collapsed } = config;
  return (
    <>
      <div
        data-layout={layout}
        data-collapsed={collapsed}
        data-background={background}
        className={`h-full w-full font-sans tracking-wide antialiased text-sm disable-scrollbars ${
          background === 'dark' ? 'dark' : ''
        }`}
      >
        <Head>
          <title>RangeTrainerPro</title>
        </Head>
        <RightSidebar1 />
        <div className='h-full wrapper'>
          <LeftSidebar1 />
          <div className='main w-full bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white'>
            <Navbar1 />
            <div className='h-full w-full'>
              <div className='relative flex-auto flex flex-col h-full w-full leading-normal'>
                <div className='flex flex-col flex-1 min-h-0 overflow-clip dark:bg-customBlack-50 w-full z-2 h-screen'>
                  <div className='flex flex-col flex-1  min-h-0 overflow-clip dark:bg-customBlack-50 m-auto w-full'>
                    <div className='flex flex-col flex-1 w-full min-h-0'>
                      {children}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout2;
