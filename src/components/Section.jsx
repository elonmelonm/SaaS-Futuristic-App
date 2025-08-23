import React from 'react';
import BackgroundHero from '../assets/herosectionbg.jpg';
import SectionImage from '../assets/flou.png';
import IconWrapper from '../assets/Icon wrapper.png';
import IconWrapper1 from '../assets/Icon wrapper (1).png';
import IconWrapper2 from '../assets/codeicon.png';
import IconWrapper3 from '../assets/program.png';

const Section = () => {
    return (
        <section className="flex flex-col bg-[#0B0121] px-4 sm:px-6 md:px-10 gap-12 sm:gap-16 md:gap-20 items-center py-10">
            <div className="flex flex-col items-center bg-cover w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-[470px] gap-6 py-6" style={{ backgroundImage: `url(${SectionImage})` }}>
                <div className="w-full px-2.5">
                    <h1 className="w-full text-center text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-medium leading-[120%] tracking-[-0.32px] text-[#ECECEC]">
                        Features that work for your future.
                    </h1>
                </div>
                <p className="w-full text-center text-base sm:text-lg md:text-xl lg:text-[18px] font-normal leading-[29px] text-[#ECECEC]">
                    Check out our amazing features and experience the power of Vaultflow for yourself.
                </p>
            </div>

            <div className="w-full max-w-6xl flex flex-col gap-10">
                {/* First row */}
                <div className="flex flex-col md:flex-row items-stretch gap-6">
                    <div className="w-full md:w-1/2">
                        <div className="flex flex-col w-full h-full p-6 sm:p-10 md:p-[60px] gap-4 bg-gradient-to-b from-white/5 to-transparent shadow-inner drop-shadow-[0_0.5px_0_rgba(255,255,255,0.5)] rounded-2xl">
                            <div className="flex flex-row items-center w-[50px] h-[50px] drop-shadow-[0_0_36.4547px_rgba(89,29,221,0.75)] mb-2">
                                <img src={IconWrapper} alt="" />
                            </div>
                            <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-medium leading-[130%] tracking-[-0.16px] text-[#ECECEC]">
                                Analytics Dashboard
                            </h2>
                            <p className="text-[#ECECEC] text-sm sm:text-base md:text-[14px] font-normal leading-[21px]">
                                Our Analytics Dashboard provides a clear and intuitive interface for you to easily analyze your data. From customizable graphs to real-time data updates, our dashboard offers everything you need to gain valuable insights.
                            </p>
                            <button className="flex flex-row items-end text-[#FFFFFF] gap-2 w-fit mt-2">
                                View Dashboard
                            </button>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        <div className="flex flex-col w-full h-full p-6 sm:p-10 md:p-[60px] gap-4 bg-gradient-to-b from-white/5 to-transparent shadow-inner drop-shadow-[0_0.5px_0_rgba(255,255,255,0.5)] rounded-2xl">
                            <div className="flex flex-row items-center w-[50px] h-[50px] drop-shadow-[0_0_36.4547px_rgba(89,29,221,0.75)] mb-2">
                                <img src={IconWrapper1} alt="" />
                            </div>
                            <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-medium leading-[130%] tracking-[-0.16px] text-[#ECECEC]">
                                Digital Credit Tokens
                            </h2>
                            <p className="text-[#ECECEC] text-sm sm:text-base md:text-[14px] font-normal leading-[21px]">
                                Reward your customers and incentivize engagement with our innovative digital credit tokens. Our tokens can be customized to match your branding, and are a flexible and scalable way to drive customer loyalty and encourage repeat business.
                            </p>
                            <button className="flex flex-row items-end text-[#FFFFFF] gap-2 w-fit mt-2">
                                View tokens
                            </button>
                        </div>
                    </div>
                </div>
                {/* Second row */}
                <div className="flex flex-col md:flex-row items-stretch gap-6">
                    <div className="w-full">
                        <div className="flex flex-col md:flex-row w-full h-full p-6 sm:p-10 md:p-[60px] gap-4 bg-gradient-to-b from-white/5 to-transparent shadow-inner drop-shadow-[0_0.5px_0_rgba(255,255,255,0.5)] rounded-2xl">
                            <div className="md:w-1/2 md:pr-[60px]">
                                <div className="flex flex-row items-center w-[50px] h-[50px] drop-shadow-[0_0_36.4547px_rgba(89,29,221,0.75)] mb-2">
                                    <img src={IconWrapper2} alt="" />
                                </div>
                                <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-medium leading-[130%] tracking-[-0.16px] text-[#ECECEC]">
                                    Code collaboration
                                </h2>
                                <p className="text-[#ECECEC] text-sm sm:text-base md:text-[14px] font-normal leading-[21px]">
                                    Our advanced code synchronization technology ensures that your data is always up-to-date and accurate, no matter where it's coming from. Whether you're integrating data from multiple sources or working with a team of developers, our synchronization technology makes it easy to collaborate and ensure that your data is consistent and reliable.
                                </p>
                                <button className="flex flex-row items-end text-[#FFFFFF] gap-2 w-fit mt-2">
                                    View code collaboration
                                </button>
                            </div>
                            <div className="w-full md:w-1/2 flex justify-end items-">
                                <div className="flex flex-col items-start w-full max-w-md h-[200px] sm:h-[250px] md:h-[300px] shadow-[0_0_0_2.33353px_rgba(0,0,0,0.05),0_0_0_1.16677px_rgba(255,255,255,0.1),inset_0_0.5px_0_rgba(255,255,255,0.5),inset_0_0.583383px_0_rgba(255,255,255,0.5)] drop-shadow-[0_-2px_10px_rgba(233,223,255,0.3)] drop-shadow-[0_-2px_40px_rgba(187,155,255,0.15)] rounded-2xl">
                                    <img src={IconWrapper3} alt="" className="w-full h-full object-contain" />
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
                
            </div>
        </section>
    );
};

export default Section;
