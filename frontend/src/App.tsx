import Header from './components/layout/Header';
import Home from './pages/Home';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="relative bg-bg-primary min-h-screen text-text-primary overflow-x-hidden selection:bg-brand selection:text-white">
      <Header />
      <main>
        <Home />
      </main>
      <Footer />
    </div>
  )
}

export default App;
