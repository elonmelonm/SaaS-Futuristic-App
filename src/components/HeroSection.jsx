import React from 'react';
import BackgroundHero from '../assets/herosectionbg.jpg';
import DashboardImage from '../assets/dashboard.png';

const HeroSection = () => {
    return (
        <section
            className="flex flex-col bg-cover pt-24 pb-20 py-5 gap-12 items-center min-h-screen"
            style={{ backgroundImage: `url(${BackgroundHero})` }}
        >
            <div className="w-full max-w-[960px] px-4 flex flex-col gap-6">
                <div className="flex flex-col items-center gap-6">
                    <div className="flex w-full max-w-md border-[#FFFFFF4D] rounded-full border py-2 px-4 justify-center text-[#F2F4F8] text-sm sm:text-base">
                        We just raised $20M in Series B. Learn more
                    </div>

                    <div className="flex flex-col items-center gap-6">
                        <h1 className="w-full max-w-3xl text-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-none tracking-tight bg-gradient-to-br from-[#ECECEC] to-transparent bg-clip-text text-transparent">
                            Modern analytics for the modern world
                        </h1>

                        <div className="w-full max-w-xl">
                            <p className="text-center text-base sm:text-lg md:text-xl text-[#ECECEC] opacity-65 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row w-full max-w-md gap-4 pt-4">
                        <button className="flex-1 py-3 px-6 rounded-full text-[#0B081C] bg-[#ECECEC]">Download the app</button>
                        <button className="flex-1 py-3 px-6 border rounded-full text-[#ECECEC] bg-transparent">Talk to an expert</button>
                    </div>
                </div>
            </div>
            <img
                className="w-full max-w-[960px] h-auto object-contain"
                src={DashboardImage}
                alt="Dashboard"
            />
        </section>
    );
};

export default HeroSection;
