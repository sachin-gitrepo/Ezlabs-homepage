import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const validateEmail = email => /\S+@\S+\.\S+/.test(email);

  const handleSubmit = async e => {
    e.preventDefault();
    const { name, email, phone, message } = formData;

    if (!name || !email || !phone || !message) {
      setStatus('Please fill all fields');
      return;
    }

    if (!validateEmail(email)) {
      setStatus('Invalid email');
      return;
    }

    setLoading(true);
    setStatus('');

    try {
      const res = await fetch('http://localhost:3001/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('✅ Form Submitted');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('❌ Submission failed');
      }
    } catch {
      setStatus('❌ An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 p-6 bg-gradient-to-br from-white via-blue-50 to-blue-100 shadow-xl rounded-xl max-w-md mx-auto transition-all duration-500"
    >
      <h2 className="text-2xl font-bold text-blue-600 text-center font-sans tracking-wide">Get in Touch</h2>

      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <input
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Phone"
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        placeholder="Message"
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none h-32"
      />

      <button
        type="submit"
        disabled={loading}
        className={`w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold py-3 rounded-lg transition hover:scale-[1.02] hover:shadow-md ${
          loading ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {loading ? 'Submitting...' : 'Send Message'}
      </button>

      {status && <p className="text-center text-sm text-amber-600 font-sans tracking-wide">{status}</p>}
    </form>
  );
}