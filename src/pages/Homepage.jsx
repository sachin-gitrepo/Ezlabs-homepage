import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

export default function Homepage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-100 to-white font-sans">
      <Navbar />
      <main className="pt-20">
        <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-4xl font-bold text-blue-700 mb-8 tracking-wide">Contact Us</h2>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}