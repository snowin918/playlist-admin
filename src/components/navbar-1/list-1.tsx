export type ItemProps = {
  title: string;
  // subtitle: string;
  url: string;
  number: string | number;
};

const List1: React.FC = () => {
  const items: ItemProps[] = [
    {
      title: 'Addition',
      number: '01',
      url: '/train?module=addition',
    },
    {
      title: 'Subtraction',
      number: '02',
      url: '/train?module=subtraction',
    },
    {
      title: 'Multiplication',
      //subtitle: "Cupiditate aliquid magnam.",
      number: '03',
      url: '/train?module=multiplication',
    },
    {
      title: 'Division',
      //subtitle: "Doloribus modi cum.",
      number: '04',
      url: '/train?module=division',
    },
    // {
    //   title: 'Percentages',
    //   number: '05',
    //   url: '/train?module=percentages',
    // },
    // {
    //   title: 'Decimals',
    //   number: '06',
    //   url: '/train?module=decimals',
    // },
  ];
  return (
    <div className='flex flex-row flex-wrap'>
      {items.map((item, i) => (
        <a
          key={i}
          className='w-1/2 p-2 text-gray-900 bg-white dark:bg-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700'
          href={item.url}
        >
          <defs>
            <linearGradient id='gradient' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stop-color='#2563EB' />
              <stop offset='100%' stop-color='#7c3aed' />
            </linearGradient>
          </defs>
          <div className='flex flex-row items-center justify-start'>
            <div className='shrink-0 w-8'>
              <span
                className={`h-8 w-8 bg-blue-600 text-white flex items-center justify-center rounded-full text-lg font-display font-bold`}
              >
                {item.number}
              </span>
            </div>
            <div className='ml-2'>
              <div className='text-sm font-bold'>{item.title}</div>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
};

export default List1;
