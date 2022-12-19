import Link from 'next/link';
import { NextPage } from 'next';
//button typings
interface Props {
  url: string;
  children?: React.ReactNode;

  text: string;
  color?: string;
  textColor?: string;
  size?: string;
  icon?: string;
  iconPosition?: string;
  iconColor?: string;
  iconSize?: string;
}

const ButtonItem: NextPage<Props> = ({ url, text, children }) => {
  function createRipple(event) {
    const button = event.currentTarget;

    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];

    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  }

  return (
    <Link href={url}>
      <div
        className='select-none cursor-pointer rtpFont rtpButton transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 animate animate__animated animate__fadeIn p-6 bg-white border border-gray-200 rounded-lg shadow-md hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700'
        onClick={createRipple}
      >
        <h5 className='mb-2 text-2xl  tracking-tight text-gray-900 dark:text-white'>
          {text}
        </h5>
      </div>
    </Link>
  );
};

export default ButtonItem;
