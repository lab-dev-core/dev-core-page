import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import QuoteForm from './components/QuoteForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    projectType: '',
    budget: '',
    deadline: '',
    description: ''
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <Hero formData={formData} />
      <Services />
      <QuoteForm formData={formData} setFormData={setFormData} />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
