import { useAppSelector, useAppDispatch } from 'store';
import { FiSettings, FiMenu, FiPlayCircle } from 'react-icons/fi';
import Link from 'next/link';
import Dropdown1 from 'components/navbar-1/dropdown-1';
import Dropdown2 from 'components/navbar-1/dropdown-2';
import Dropdown3 from 'components/navbar-1/dropdown-3';
import Dropdown4 from 'components/navbar-1/dropdown-4';
import Dropdown5 from 'components/navbar-1/dropdown-5';
import Dropdown6 from 'components/navbar-1/dropdown-6';
import DropdownTrain from 'components/navbar-1/dropdown-train';
import Logo from 'components/left-sidebar-1/logo';
// import Search from "components/navbar-1/search";
import { setConfig } from 'slices/config';

const Navbar: React.FC = () => {
  const config = useAppSelector((state) => state.config);
  const { rightSidebar, collapsed } = config;
  const dispatch = useAppDispatch();
  return (
    <div className='bg-white dark:bg-gray-900 text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 z-10'>
      <div className='flex items-center justify-start w-full'>
        {/* <Logo /> */}
        {collapsed && (
          <button
            onClick={() =>
              dispatch(
                setConfig({
                  collapsed: !collapsed,
                })
              )
            }
            className='mx-4'
          >
            <FiMenu size={20} />
          </button>
        )}

        {/* <Search /> */}
        <Dropdown6 />
        <DropdownTrain />
        <span className='ml-auto'></span>
        <Dropdown2 />
        {/* <Dropdown1 /> */}
        <Dropdown4 />
        {/* <Dropdown3 /> */}
        {/* <div className='mx-4 flex lg:hidden cursor-pointer'>
          <Link href='/train'>
            <FiPlayCircle size={22} />
          </Link>
        </div> */}

        <Dropdown5 />
        <button
          className='flex items-center justify-center w-8 h-10 mx-4'
          onClick={() =>
            dispatch(
              setConfig({
                rightSidebar: !rightSidebar,
              })
            )
          }
        >
          <FiSettings size={18} />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
