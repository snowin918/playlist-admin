import Link from 'next/link';
import { FiMail, FiStar, FiUser, FiLogIn, FiClock } from 'react-icons/fi';
import { handleLogout } from 'utils/auth';

export type ItemProps = {
  url: string;
  icon: React.ReactNode;
  iconColor?: string;
  name: string;
  badge?: {
    number: number;
    color: string;
  };
};

const AccountLinks: React.FC = () => {
  const items: ItemProps[] = [
    // {
    //   url: "/inbox",
    //   icon: <FiMail size={18} className="stroke-current" />,
    //   name: "Inbox",
    //   badge: {
    //     number: 2,
    //     color: "bg-red-500 text-white",
    //   },
    // },
    // {
    //   url: "/notifications",
    //   icon: <FiStar size={18} className="stroke-current" />,
    //   iconColor: "default",
    //   name: "Messages",
    //   badge: {
    //     number: 3,
    //     color: "bg-blue-500 text-white",
    //   },
    // },
    // {
    //   url: "/user-profile",
    //   icon: <FiUser size={18} className="stroke-current" />,
    //   name: "Profile",
    // },
    {
      url: '/subscription',
      icon: <FiClock size={18} className='stroke-current' />,
      name: 'Subscription',
    },
  ];

  return (
    <div className='flex flex-col w-full'>
      <ul className='list-none'>
        {items.map((item, i) => (
          <li key={i}>
            <Link href={item.url}>
              <a className='flex flex-row items-center justify-start w-full h-10 px-2 text-gray-900 bg-white dark:bg-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'>
                {item.icon}
                <span className='mx-2'>{item.name}</span>
                {item.badge && (
                  <span
                    className={`uppercase font-bold inline-flex text-center p-0 leading-none text-xs h-4 w-4 inline-flex items-center justify-center rounded-full ${item.badge.color} ml-auto`}
                  >
                    {item.badge.number}
                  </span>
                )}
              </a>
            </Link>
          </li>
        ))}
        <li style={{ cursor: 'pointer' }} onClick={handleLogout} key='logout'>
          <a className='flex flex-row items-center justify-start w-full h-10 px-2 text-gray-900 bg-white dark:bg-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'>
            <FiLogIn size={18} className='stroke-current' />
            <span className='mx-2'>Logout</span>
          </a>
        </li>
      </ul>
    </div>
  );
};

export default AccountLinks;
