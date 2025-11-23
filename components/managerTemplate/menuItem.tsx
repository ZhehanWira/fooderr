import React from 'react';
import Link from "next/link";
import Image from 'next/image';

interface MenuItemProps {
 icon: React.ReactNode;
 label: string;
 path: string;
 image?: string;
 active?: boolean;
}

const MenuItem = ({ icon, label, path, active, image }: MenuItemProps) => {
 return (
   <Link  href={path} className={`flex items-center p-2 my-2  ${active ? 'text-primary' : 'text-blue-900  hover:bg-blue-900  hover:text-white'} rounded-lg transition-colors duration-200 hover:bg-blue-900 text-blue-900 hover:text-white`}>
     <span className="mr-3">{icon}</span>
     <span className="flex-1">{label}</span>
   </Link>
 );
};

export default MenuItem;


