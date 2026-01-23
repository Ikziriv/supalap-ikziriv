import MagneticButton from './MagneticButton';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-black text-white py-24 px-[var(--grid-gutter)] border-t border-gray-800 relative z-20">
            <div className="grid-12">
                <div className="col-span-12 md:col-span-6 mb-16 md:mb-0">
                    <span className="text-xl font-bold tracking-tighter block mb-8">AGENCY®</span>
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">
                        Let's build something <br />
                        <span className="text-gray-500 italic">unforgettable.</span>
                    </h2>

                    <div className="flex gap-4">
                        <MagneticButton className="border-white hover:bg-white hover:text-black text-white">
                            Start a Project
                        </MagneticButton>
                    </div>
                </div>

                <div className="col-span-12 md:col-start-8 md:col-span-5 grid grid-cols-2 gap-12">
                    <div>
                        <span className="text-mono opacity-50 block mb-6">EXPLORE</span>
                        <ul className="flex flex-col gap-4 text-lg">
                            <li><a href="#work" className="hover:opacity-50 transition-opacity">Work</a></li>
                            <li><a href="#services" className="hover:opacity-50 transition-opacity">Services</a></li>
                            <li><a href="#process" className="hover:opacity-50 transition-opacity">Process</a></li>
                            <li><a href="#testimonials" className="hover:opacity-50 transition-opacity">Studio</a></li>
                        </ul>
                    </div>

                    <div>
                        <span className="text-mono opacity-50 block mb-6">CONNECT</span>
                        <ul className="flex flex-col gap-4 text-lg">
                            <li><a href="#" className="hover:opacity-50 transition-opacity">X.com</a></li>
                            <li><a href="#" className="hover:opacity-50 transition-opacity">Instagram</a></li>
                            <li><a href="#" className="hover:opacity-50 transition-opacity">LinkedIn</a></li>
                            <li><a href="#" className="hover:opacity-50 transition-opacity">Dribbble</a></li>
                        </ul>
                    </div>
                </div>

                <div className="col-span-12 mt-24 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-end gap-12">
                    <div className="text-mono text-[10px] space-y-2 opacity-50">
                        <p>LOCATIONS: NYC / LND / TKY / BER</p>
                        <p>AGENCY® IS A SUBSIDIARY OF SUPA LABS INC.</p>
                    </div>

                    <div className="flex gap-12 text-mono text-[10px] opacity-50">
                        <span>(C) {year} ALL RIGHTS RESERVED</span>
                        <a href="#" className="hover:opacity-100">PRIVACY POLICY</a>
                        <a href="#" className="hover:opacity-100">TERMS OF SERVICE</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
