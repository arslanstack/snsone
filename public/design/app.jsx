/* =========================================================
   S&S Builders — Root App
   ========================================================= */
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  // close menu on hash navigation
  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);
  return (
    <React.Fragment>
      <Nav menuOpen={menuOpen} onOpenMenu={() => setMenuOpen((v) => !v)} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Projects />
        <WhyUs />
        <Testimonials />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(<App />);
