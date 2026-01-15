import Link from 'next/link';
import React from 'react';
import { FaLinkedin, FaFacebookF, FaTwitter } from 'react-icons/fa';

export default function CyberPunkFooter() {
  return (
    <footer className="">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className='col-span-2'>
            <h3 className="text-white text-lg font-semibold mb-3">Cyber.AI - Cyber Punk Website</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Explore the high-tech, low-life world where the lines between hardware
              and humanity blur.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3">Information</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href='/'>Press Centre</Link></li>
              <li><Link href='/'>Our Blog</Link></li>
              <li><Link href='/'>Term and Condition</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3">Menu</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href='/'>About</Link></li>
              <li><Link href='/'>Services</Link></li>
              <li><Link href='/'>Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-3">Contact</h4>
            <p className="text-sm text-gray-400">Phone: +123 456 789</p>
            <p className="text-sm text-gray-400">Email: @example.com</p>
            <p className="text-sm text-gray-400">Address: Line 01</p>
            <div className="flex items-center space-x-3 mt-4">
              <a href="#" aria-label="linkedin" className="p-2 rounded-full bg-gray-900 hover:bg-gray-800">
                <FaLinkedin />
              </a>
              <a href="#" aria-label="facebook" className="p-2 rounded-full bg-gray-900 hover:bg-gray-800">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="twitter" className="p-2 rounded-full bg-gray-900 hover:bg-gray-800">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© Cyber.AI - Cyber Punk 2024. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <span>Terms</span>
            <span>Privacy</span>
            <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
