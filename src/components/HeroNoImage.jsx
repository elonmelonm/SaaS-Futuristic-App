import React from 'react';

const HeroNoImage = () => {
    return (
        <section className="flex flex-col min-h-[400px] bg-[#0B0121] px-4 py-10 gap-12 items-center">
            <div className="flex justify-center items-center w-full">
                <div className="flex flex-col justify-center items-center w-full max-w-3xl md:max-w-4xl lg:max-w-[1180px] p-6 sm:p-10 md:p-[60px] gap-4 bg-gradient-to-b from-white/5 to-transparent shadow-inner drop-shadow-[0_0.5px_0_rgba(255,255,255,0.5)] rounded-2xl">
                    <h1 className="w-full text-center text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-medium leading-tight text-[#ECECEC]">
                        Our powerful analytics provides invaluable insights.
                    </h1>
                    <p className="w-full text-center text-base sm:text-lg md:text-xl text-[#ECECEC]">
                        Unlock the power of data with our cutting-edge analytics product. Get instant insights with our user-friendly Analytics Dashboard, and take advantage of our innovative digital credit tokens to reward your customers and incentivize engagement.
                    </p>
                    <button className="w-full max-w-xs h-12 py-3 px-6 border rounded-full text-[#ECECEC] bg-transparent">
                        Download the app
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroNoImage;
