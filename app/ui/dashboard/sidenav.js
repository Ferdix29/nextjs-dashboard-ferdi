import Link from 'next/link';
import NavLinks from '@/app/ui/dashboard/nav-links';
import AcmeLogo from '@/app/ui/acme-logo';
import { PowerIcon } from '@heroicons/react/24/outline';

export default function SideNav() {
  return (
    <div className="flex flex-col h-full px-3 py-4 md:px-2 ">
      <Link
        className="flex items-end justify-start h-20 p-4 mb-2 bg-blue-600 w-full rounded-md md:h-40"
        href="/"
      >
        <div className="w-32 text-white md:w-40">
          <AcmeLogo className="w-full" />
        </div>
      </Link>
      <div className="flex flex-row justify-between space-x-2 grow md:flex-col md:space-x-0 md:space-y-2">
        <NavLinks />
        <div className="hidden w-full h-auto rounded-md grow bg-gray-50 md:block"></div>
        <form>
          <button className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md bg-blue-600 p-3 text-sm font-medium text-white hover:bg-blue-700 md:flex-none md:justify-start md:p-2 md:px-3">
            <PowerIcon className="w-6 text-white" />
            <div className="hidden md:block text-white ">Sign Out</div>
          </button>
        </form>
      </div>
    </div>
  );
}
