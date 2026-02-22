import React, { useEffect } from 'react';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import FeatureGrid from '@/components/landing/FeatureGrid';
import ComparisonSection from '@/components/landing/ComparisonSection';
import IntegrationSection from '@/components/landing/IntegrationSection';
import FAQ from '@/components/landing/FAQ';
import Footer from '@/components/landing/Footer';

function LandingPage() {
    useEffect(() => {
        document.title = 'Coner AI - Automate Your Growth Engine';
    }, []);

    return (
        <div className="min-h-screen relative selection:bg-primary/30 selection:text-primary-dark font-sans bg-[#F9F9FB]">
            <Navbar />

            <main>
                <Hero />
                <FeatureGrid />
                <ComparisonSection />
                <IntegrationSection />
                <FAQ />
            </main>

            <Footer />
        </div>
    );
}

export default LandingPage;
