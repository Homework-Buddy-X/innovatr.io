import { useRef, useEffect, useState } from 'react';
import '../assets/css/style.css';
import '../assets/css/responsive.css';
import '../assets/css/mobile.css';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SideElement from '../components/SideElement';
import StartProject from '../components/StartProject';
import Built from '../components/Built';
import Revolutionizing from '../components/Revolutionizing';
import Creator from '../components/Creator';
import Platform from '../components/Platform';
import Roadmap from '../components/Roadmap';
import Divein from '../components/DiveIn';

function HomePage() {
    const glowRef = useRef(null);
    const [isGlowVisible, setIsGlowVisible] = useState(false);
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

    // Array of component class names to check for glow effect
    const glowComponents = ['side-element-full', 'footer', 'creatorSec']; // Add the class names of components you want to check

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth > 1208);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        if (!isDesktop) return; // Exit if not on desktop

        const handleMouseMove = (e) => {
            if (glowRef.current) {
                const x = e.clientX;
                const y = e.clientY;

                // Update position with transform
                glowRef.current.style.transform = `translate(${x - 971.5}px, ${y - 971.5}px)`;

                // Check if the mouse is over any of the specified components
                let isOverGlowComponent = false;

                glowComponents.forEach(className => {
                    const elements = document.querySelectorAll(`.${className}`);
                    elements.forEach(element => {
                        const rect = element.getBoundingClientRect();
                        if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
                            isOverGlowComponent = true;
                        }
                    });
                });

                // Set visibility based on whether the mouse is over a specified component
                setIsGlowVisible(isOverGlowComponent);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [isDesktop]);

    return (
        <>
            {/* Move SVG outside of wrapper to make it relative to viewport */}
            {isDesktop && (
                <svg
                    ref={glowRef}
                    className="animated-glow"
                    width="1943"
                    height="1943"
                    viewBox="0 0 1943 1943"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                        position: 'fixed', // Changed to fixed to be relative to viewport
                        top: 0,
                        left: 0,
                        pointerEvents: 'none',
                        zIndex: 5,
                        opacity: isGlowVisible ? 1 : 0, // Control visibility
                        transition: 'opacity 0.3s ease', // Smooth transition
                    }}
                >
                    <circle
                        opacity="0.36"
                        cx="971.5"
                        cy="971.5"
                        r="971.5"
                        fill="url(#paint0_radial_381_4282)"
                        fillOpacity="0.38"
                    />
                    <defs>
                        <radialGradient
                            id="paint0_radial_381_4282"
                            cx="0"
                            cy="0"
                            r="1"
                            gradientUnits="userSpaceOnUse"
                            gradientTransform="translate(971.5 971.5) rotate(49.1069) scale(876.348)"
                        >
                            <stop stopColor="#FFC9B8" />
                            <stop offset="1" stopColor="#C0684C" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                </svg>
            )}

            <div className="wrapper">
                <div className="main-wrapper">
                    <SideElement swap={true} empty={false} className="side-element" />
                    <div className="container">
                        <Navbar />
                        <StartProject />
                        <Revolutionizing />
                        <Built />
                    </div>
                    <SideElement swap={false} empty={false} className="side-element" />
                </div>
                <Creator />
                <Platform />
                <Roadmap />
                <Divein />
                <Footer className="footer" />
            </div>
        </>
    );
}

export default HomePage;