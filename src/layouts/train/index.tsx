import { useAppSelector } from 'store';
import NavbarTrain from 'components/navbar-1/train';
import Navbar1 from 'components/navbar-1';
import LeftSidebar1 from 'components/left-sidebar-1';
import RightSidebar1 from 'components/right-sidebar-1';

export type Layout1Props = {
  children: React.ReactNode;
};

const TrainLayout: React.FC<Layout1Props> = ({ children }) => {
  const config = useAppSelector((state) => state.config);
  const { background, layout, collapsed } = config;

  return (
    <>
      <div
        data-layout={layout}
        data-collapsed={collapsed}
        data-background={background}
        className={`h-full w-full font-sans font-bold antialiased text-sm disable-scrollbars ${
          background === 'dark' ? 'dark' : ''
        }`}
      >
        <RightSidebar1 />
        <div className='h-full wrapper'>
          {/* <LeftSidebar1 /> */}
          <div className='main w-full bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white'>
            {/* <NavbarTrain /> */}
            <Navbar1 />
            <div className='h-full w-full'>{children}</div>
          </div>
        </div>
      </div>
    </>
  );
};
export default TrainLayout;
