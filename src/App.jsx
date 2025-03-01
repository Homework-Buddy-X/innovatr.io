import HomePage from "./pages/HomePage";
function App() {
  const glowRef = useRef(null);
  const [isGlowVisible, setIsGlowVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  const glowComponents = ["side-element", "footer", "creatorSec"];

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 1208);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseMove = (e) => {
      if (glowRef.current) {
        const x = e.clientX;
        const y = e.clientY;

        glowRef.current.style.transform = `translate(${x - 971.5}px, ${
          y - 971.5
        }px)`;

        let isOverGlowComponent = false;

        glowComponents.forEach((className) => {
          const elements = document.querySelectorAll(`.${className}`);
          elements.forEach((element) => {
            const rect = element.getBoundingClientRect();
            if (
              x >= rect.left &&
              x <= rect.right &&
              y >= rect.top &&
              y <= rect.bottom
            ) {
              isOverGlowComponent = true;
            }
          });
        });

        setIsGlowVisible(isOverGlowComponent);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDesktop]);

  return <></>;
}

export default App;
