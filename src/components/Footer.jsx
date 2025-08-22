import React from 'react';
import Logo from '../assets/NavbarBrand.png';

const Footer = () => {
    return (
        <footer className="flex flex-col bg-[#0B0121] py-12 px-4 gap-12 items-center">
            <div className="w-full max-w-[1200px] flex flex-col lg:flex-row gap-10 lg:gap-6">
                {/* Contact & Careers */}
                <div className="flex flex-col gap-8 flex-1">
                    <div>
                        <h1 className="text-[#FFFFFF] text-xl sm:text-2xl mb-4">Contact</h1>
                        <div className="text-[#FFFFFF] space-y-2">
                            <p className="text-base sm:text-lg">Work inquires: work@vaultflow.com</p>
                            <p className="text-base sm:text-lg">PR and speaking: press@vaultflow.com</p>
                            <p className="text-base sm:text-lg">New business: newbusiness@vaultflow.com</p>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-[#FFFFFF] text-xl sm:text-2xl mb-4">Careers</h1>
                        <div className="text-[#FFFFFF] space-y-2">
                            <p className="text-base sm:text-lg">Careers@vaultflow.com</p>
                        </div>
                    </div>
                    {/* Affichage copyright uniquement sur desktop */}
                    <p className="hidden lg:block text-[#939393] text-base sm:text-lg mt-4">© 2023 Vaultflow. All Rights Reserved.</p>
                </div>
                {/* Address & Social */}
                <div className="flex flex-col gap-8 flex-1">
                    <div>
                        <h1 className="text-[#FFFFFF] text-xl sm:text-2xl mb-4">Address</h1>
                        <div className="text-[#FFFFFF] space-y-2">
                            <p className="text-base sm:text-lg">398 11th Street, Floor 2 San Francisco, CA 94103</p>
                        </div>
                    </div>
                    <div>
                        <h1 className="text-[#FFFFFF] text-xl sm:text-2xl mb-4">Social</h1>
                        <div className="text-[#FFFFFF] space-y-2">
                            <p className="text-base sm:text-lg">Twitter</p>
                            <p className="text-base sm:text-lg">Instagram</p>
                            <p className="text-base sm:text-lg">Tik Tok</p>
                        </div>
                    </div>
                </div>
                {/* Logo */}
                <div className="flex flex-col items-center justify-end flex-none w-full lg:w-[180px] mt-8 lg:mt-0">
                    <img src={Logo} alt="Vaultflow Logo" className="" />
                    {/* Affichage copyright uniquement sur mobile */}
                    <p className="block lg:hidden text-[#939393] text-base sm:text-lg mt-4 text-center">© 2023 Vaultflow. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
