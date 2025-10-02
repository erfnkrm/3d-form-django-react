import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Mail, MessageCircle, CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function App() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()!.split(';').shift() || null;
    return null;
  };

  useEffect(() => {
    const meta = document.querySelector('meta[name="api-token"]') as HTMLMetaElement | null;
    const provided = meta?.content || '';
    if (provided) {
      setToken(provided);
    } else {
      const saved = localStorage.getItem('apiToken');
      if (saved) setToken(saved);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    if (!token) {
      setErrors(prev => ({ ...prev, message: 'Submission disabled: missing API token.' }));
      return;
    }

    setIsSubmitting(true);
    try {
      const csrftoken = getCookie('csrftoken');
      const response = await fetch('/api/contacts/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(csrftoken ? { 'X-CSRFToken': csrftoken } : {}),
          ...(token ? { Authorization: `Token ${token}` } : {}),
        },
        body: JSON.stringify(formData),
        credentials: 'same-origin',
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'Failed to submit form');
      }

      setIsSubmitted(true);
      setIsSubmitting(false);

      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitted(false);
      }, 3000);
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="floating-orb absolute top-20 left-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="floating-orb absolute bottom-20 right-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
          <div className="floating-orb absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        </div>

        <div className="relative z-10 text-center">
          <div className="success-checkmark mb-6">
            <CheckCircle size={64} className="text-green-400 mx-auto animate-bounce" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Message Sent Successfully!</h2>
          <p className="text-gray-300">Thank you for reaching out. I'll get back to you soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="floating-orb absolute top-20 left-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="floating-orb absolute bottom-20 right-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="floating-orb absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      {/* Form Container */}
      <div 
        ref={cardRef}
        className="form-card relative z-10 w-full max-w-lg"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 shadow-2xl transition-all duration-300 ease-out">
          {/* Token Info Box */}
          <div className="mb-6 p-4 rounded-2xl border border-white/20 bg-white/5 text-sm text-gray-200">
            {token ? (
              <span>Form secured with an API token.</span>
            ) : (
              <span>Missing API token. Please configure on server.</span>
            )}
          </div>
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Get In Touch
            </h1>
            <p className="text-gray-300 text-sm leading-relaxed">
              I'd love to hear from you. Send me a message and I'll respond as soon as possible.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Input */}
            <div className="input-group">
              <label className="block text-sm font-semibold text-gray-200 mb-1">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                  className={`input-3d w-full pl-10 pr-3 py-2.5 bg-white/5 border-2 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:bg-white/10 focus:border-blue-400 focus:shadow-lg focus:shadow-blue-400/20 ${
                    errors.name ? 'border-red-400 focus:border-red-400 focus:shadow-red-400/20' : 'border-white/20'
                  }`}
                  placeholder="Enter your full name"
                />
              </div>
              {errors.name && (
                <p className="mt-1 text-xs text-red-400 animate-fadeIn">{errors.name}</p>
              )}
            </div>

            {/* Email Input */}
            <div className="input-group">
              <label className="block text-sm font-semibold text-gray-200 mb-1">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                  inputMode="email"
                  pattern="^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,}$"
                  className={`input-3d w-full pl-10 pr-3 py-2.5 bg-white/5 border-2 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:bg-white/10 focus:border-blue-400 focus:shadow-lg focus:shadow-blue-400/20 ${
                    errors.email ? 'border-red-400 focus:border-red-400 focus:shadow-red-400/20' : 'border-white/20'
                  }`}
                  placeholder="Enter your email address"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-400 animate-fadeIn">{errors.email}</p>
              )}
            </div>

            {/* Message Input */}
            <div className="input-group">
              <label className="block text-sm font-semibold text-gray-200 mb-1">
                Message
              </label>
              <div className="relative">
                <div className="absolute top-3 left-0 pl-3 flex items-start pointer-events-none">
                  <MessageCircle className="h-4 w-4 text-gray-400" />
                </div>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={4}
                  className={`input-3d w-full pl-10 pr-3 py-2.5 bg-white/5 border-2 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:bg-white/10 focus:border-blue-400 focus:shadow-lg focus:shadow-blue-400/20 resize-none ${
                    errors.message ? 'border-red-400 focus:border-red-400 focus:shadow-red-400/20' : 'border-white/20'
                  }`}
                  placeholder="Tell me about your project, ideas, or just say hello..."
                />
              </div>
              {errors.message && (
                <p className="mt-1 text-xs text-red-400 animate-fadeIn">{errors.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="submit-button w-full py-2.5 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl transition-all duration-300 hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-400/30 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
            >
              <div className="flex items-center justify-center space-x-2">
                {isSubmitting ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </div>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;