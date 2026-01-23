import React, { Suspense } from 'react';
import Hero from '../components/Hero';

// Lazy Load Components
const PortfolioGallery = React.lazy(() => import('../components/PortfolioGallery'));
const Services = React.lazy(() => import('../components/Services'));
const Process = React.lazy(() => import('../components/Process'));
const Testimonials = React.lazy(() => import('../components/Testimonials'));
const ContactForm = React.lazy(() => import('../components/ContactForm'));

const Home: React.FC = () => {
    return (
        <>
            <Hero />

            {/* Grouped Suspense for smoother flow */}
            <Suspense fallback={null}>
                <Services />
                <PortfolioGallery />
                <Process />
                <Testimonials />
                <ContactForm />
            </Suspense>
        </>
    );
};

export default Home;
