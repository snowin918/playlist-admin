import { useAppSelector } from 'store';
import Navbar1 from 'components/navbar-1';
import LeftSidebar1 from 'components/left-sidebar-1';
import RightSidebar1 from 'components/right-sidebar-1';
import Script from 'next/script';

export type Layout1Props = {
  children: React.ReactNode;
};

const Layout1: React.FC<Layout1Props> = ({ children }) => {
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
        <RightSidebar1 />
        <div className='h-full wrapper'>
          <LeftSidebar1 />
          <div className='main w-full bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white'>
            <Navbar1 />
            <div className='h-full w-full p-4'>{children}</div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Layout1;
