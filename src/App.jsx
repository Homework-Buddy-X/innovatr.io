import HomePage from "./pages/HomePage"
function App() {
  const glowRef = useRef(null);
  const [isGlowVisible, setIsGlowVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  // Array of component class names to check for glow effect
  const glowComponents = ['side-element', 'footer', 'creatorSec']; // Add the class names of components you want to check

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
    </>
  )
}

export default App
