import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { MessageSquare, ShieldCheck, HelpCircle, Send, Search, Check, FileText } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { FAQS } from '../data/dummyData';

export default function SupportPage() {
  const {
    supportTickets,
    createSupportTicket,
    chatMessages,
    sendChatMessage,
    showToast
  } = useShop();

  const { policyId } = useParams();
  const location = useLocation();

  // Mode: 'faq' | 'policies' | 'chat' | 'ticket'
  const [supportTab, setSupportTab] = useState('faq');

  // FAQs Search Query
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFaqIdx, setActiveFaqIdx] = useState(null);

  // Policy Mode tab: 'refund' | 'privacy' | 'shipping' | 'terms'
  const [policyTab, setPolicyTab] = useState('refund');

  useEffect(() => {
    if (policyId) {
      setSupportTab('policies');
      if (policyId === 'shipping') {
        setPolicyTab('shipping');
      } else if (policyId === 'returns' || policyId === 'refund') {
        setPolicyTab('refund');
      } else if (policyId === 'privacy') {
        setPolicyTab('privacy');
      } else if (policyId === 'terms') {
        setPolicyTab('terms');
      }
    } else if (location.pathname === '/help') {
      setSupportTab('faq');
    }

    // Instantly reset the scroll position to the top of the viewport
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.body.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [policyId, location.pathname]);

  // Forms State
  const [subject, setSubject] = useState('');
  const [desc, setDesc] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  // Live Chat
  const [chatInput, setChatInput] = useState('');

  // Sifting FAQs
  const filteredFaqs = FAQS.filter(
    f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim() || !desc.trim() || !contactEmail.trim()) {
      showToast('Please fill out all contact fields', 'error');
      return;
    }
    createSupportTicket(subject, desc);
    setSubject('');
    setDesc('');
    setContactEmail('');
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (chatInput.trim()) {
      sendChatMessage(chatInput);
      setChatInput('');
    }
  };

  return (
    <div id="support-center" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-transparent text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* Page Header */}
      <div className="text-center space-y-3 max-w-xl mx-auto">
        <h1 className="text-xl sm:text-2xl font-black tracking-tight">LUXE Bespoke Support Hub</h1>
        <p className="text-xs text-zinc-400">Reach our global concierge network, view catalog policies, or troubleshoot sizing details instantly.</p>
        
        {/* Support navigation tabs */}
        <div className="flex justify-center gap-1.5 pt-3 text-xs font-bold">
          {[
            { id: 'faq', label: 'Search FAQ', icon: HelpCircle },
            { id: 'policies', label: 'Sovereign Policies', icon: FileText },
            { id: 'chat', label: 'Concierge Live Chat', icon: MessageSquare },
            { id: 'ticket', label: 'Submit Ticket', icon: Send }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSupportTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition ${
                supportTab === tab.id
                  ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 border-zinc-950'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-zinc-400'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* --- FAQ SECTION --- */}
      {supportTab === 'faq' && (
        <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-300">
          
          {/* FAQ Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search sizing, refund conditions, secured transactions details..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs border border-zinc-200 dark:border-zinc-850 bg-zinc-50/20 dark:bg-zinc-900/40 rounded-xl focus:outline-none"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          <div className="divide-y divide-zinc-150 dark:divide-zinc-850 sleek-border rounded-2xl overflow-hidden glass-panel sleek-shadow-sm">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, idx) => (
                <div key={idx} className="text-xs">
                  <button
                    onClick={() => setActiveFaqIdx(activeFaqIdx === idx ? null : idx)}
                    className="w-full text-left p-4 font-bold flex justify-between items-center hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  >
                    <span>{faq.q}</span>
                    <span className="text-zinc-400">{activeFaqIdx === idx ? '−' : '+'}</span>
                  </button>
                  {activeFaqIdx === idx && (
                    <div className="p-4 bg-white dark:bg-zinc-900 text-zinc-500 leading-relaxed border-t border-zinc-100 dark:border-zinc-850 animate-in slide-in-from-top duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-zinc-400">
                No matching inquiries found. Try entering alternative keywords.
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- POLICIES SECTION --- */}
      {supportTab === 'policies' && (
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
                   {/* Policy navigation links */}
          <div className="md:col-span-3 space-y-1.5 text-xs font-bold text-zinc-500">
            {[
              { id: 'refund', label: 'Refund & Returns' },
              { id: 'privacy', label: 'Bespoke Privacy Shield' },
              { id: 'shipping', label: 'Sovereign Dispatch Guidelines' },
              { id: 'terms', label: 'Terms & Conditions' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setPolicyTab(tab.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition ${
                  policyTab === tab.id
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-950 dark:text-white font-black'
                    : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/40 hover:text-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Policy Detail Sheet */}
          <div className="md:col-span-9 bg-zinc-50/20 dark:bg-zinc-900/30 border border-zinc-150 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-4 text-xs leading-relaxed text-zinc-500">
            
            {policyTab === 'refund' && (
              <div className="space-y-4">
                <h2 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">Refund & Replacement Protocol</h2>
                <p>LUXE platform takes ultimate pride in structural apparel and high-fidelity audio engineering. If you are not fully satisfied with your catalog reservation, we offer a dedicated <strong className="text-zinc-850 dark:text-white">15-day return window</strong>.</p>
                <p className="font-bold text-zinc-850 dark:text-white">CONDITIONS FOR APPROVAL:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>The product must possess its native LUXE tags, barcode shields, and holographic labels untouched.</li>
                  <li>Sizing boxes must be returned in perfect condition, avoiding direct mailing tape placement on the inner packaging.</li>
                  <li>Intimate wear, bespoke personalized sizing ranges, and custom-ordered watches cannot be replaced once unsealed.</li>
                </ul>
                <p>Refunds are initiated instantly upon verification from our inspection laboratory, crediting your secure wealth card within 2-3 banking days.</p>
              </div>
            )}

            {policyTab === 'privacy' && (
              <div className="space-y-4">
                <h2 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">Bespoke Privacy Shield</h2>
                <p>Your client-identity privacy remains an absolute sovereignty at LUXE. We ensure premium data configurations to safeguard all credit assets and transaction references.</p>
                <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-center gap-3 text-emerald-800 dark:text-emerald-400">
                  <ShieldCheck className="w-6 h-6 flex-shrink-0" />
                  <p className="text-[11px]">We integrate 256-bit bank-grade TLS channels. Your credit card CVVs are never logged to cloud database schemas, functioning on end-to-end masked authentication tokens.</p>
                </div>
                <p>We do not participate in third-party marketing catalogs. Sizing files, geolocation logs, and delivery preferences are kept local to optimize checkout operations.</p>
              </div>
            )}

            {policyTab === 'shipping' && (
              <div className="space-y-4">
                <h2 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">Sovereign Dispatch Guidelines</h2>
                <p>Our dedicated delivery fleet facilitates precise global operations. Standard dispatch thresholds are optimized for elite speed.</p>
                <p className="font-bold text-zinc-850 dark:text-white">SHIPPING CATEGORIES:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><strong className="text-zinc-850 dark:text-white">Express Delivery:</strong> Complementary on orders exceeding $150. Requires 2-3 business days.</li>
                  <li><strong className="text-zinc-850 dark:text-white">Same Day Secured:</strong> Available in luxury metropolitan zones, delivering within 12 hours once finalized.</li>
                </ul>
                <p>Full-spectrum tracking maps are linked directly inside your Order panels once dispatch is verified from our logistics terminals.</p>
              </div>
            )}

            {policyTab === 'terms' && (
              <div className="space-y-4">
                <h2 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">Terms & Conditions of Service</h2>
                <p>Welcome to LUXE. By accessing our premier digital catalog or reserving bespoke catalog selections, you agree to comply with our global terms of operations.</p>
                <p className="font-bold text-zinc-850 dark:text-white">GUIDELINES & RESTRAINTS:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Users must be of legal age to make financial reservations or execute secure digital checkouts.</li>
                  <li>Our catalog reserves the absolute right to correct any product pricing descriptions, stock allocations, or design specifications without prior notice.</li>
                  <li>All digital content, imagery, brand slogans, and system identifiers are protected under global luxury copyright frameworks.</li>
                </ul>
                <p>If you have any inquiries regarding account authorization limits or bespoke institutional orders, please contact our support desk.</p>
              </div>
            )}

          </div>

        </div>
      )}

      {/* --- LIVE CONCIERGE CHAT --- */}
      {supportTab === 'chat' && (
        <div className="max-w-2xl mx-auto space-y-4 animate-in fade-in duration-300">
          <div className="border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden flex flex-col h-[400px] bg-zinc-50 dark:bg-zinc-900/20 shadow-md">
            
            <div className="bg-zinc-950 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
                <h3 className="text-xs font-black uppercase tracking-wider">Active support Chat Simulator</h3>
              </div>
              <span className="text-[10px] text-zinc-400">Concierge online</span>
            </div>

            {/* Chat stage */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl max-w-sm ${
                    msg.sender === 'user'
                      ? 'bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-tr-none shadow-sm'
                      : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-tl-none shadow-sm'
                  }`}>
                    <p>{msg.text}</p>
                    <span className="text-[8px] text-zinc-400 mt-1 block text-right font-mono">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendChat} className="p-3 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 flex gap-2">
              <input
                type="text"
                required
                placeholder="Ask about refund timeframes, custom watches specifications..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 px-3.5 py-2 text-xs border border-zinc-250 dark:border-zinc-800 bg-transparent rounded-xl focus:outline-none text-zinc-900 dark:text-white"
              />
              <button type="submit" className="px-4 py-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-xl text-xs font-bold">
                Send
              </button>
            </form>

          </div>
        </div>
      )}

      {/* --- SUBMIT TICKET --- */}
      {supportTab === 'ticket' && (
        <div className="max-w-xl mx-auto space-y-6 animate-in fade-in duration-300">
          <form onSubmit={handleTicketSubmit} className="p-6 border border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-55 dark:bg-zinc-900/40 space-y-4 text-xs">
            <h3 className="font-black text-sm uppercase tracking-wider text-zinc-400">File High-Priority Support Ticket</h3>
            
            <div className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Contact Email</label>
                <input type="email" required placeholder="name@domain.com" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="w-full px-3.5 py-2.5 border rounded-xl bg-white dark:bg-zinc-950" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Ticket Subject</label>
                <input type="text" required placeholder="Inquiry about item delivery pipelines..." value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-3.5 py-2.5 border rounded-xl bg-white dark:bg-zinc-950" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Detailed Inquiry Description</label>
                <textarea required placeholder="Outline specifications, product reference IDs, or sizing concerns..." value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full px-3.5 py-2.5 border rounded-xl bg-white dark:bg-zinc-950 h-28 resize-none" />
              </div>
            </div>

            <button type="submit" className="w-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold py-3 rounded-xl transition shadow">
              Transmit Ticket to LUXE Servers
            </button>
          </form>

          {/* List support tickets */}
          {supportTickets.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-bold text-zinc-400 uppercase text-[10px] tracking-wider">Dispatched Tickets ({supportTickets.length})</h4>
              <div className="divide-y divide-zinc-150 dark:divide-zinc-850 border rounded-2xl overflow-hidden bg-white dark:bg-zinc-900/40 text-xs">
                {supportTickets.map(tk => (
                  <div key={tk.id} className="p-4 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-zinc-800 dark:text-zinc-200">{tk.subject}</p>
                      <p className="text-[10px] text-zinc-400 font-mono">ID: {tk.id} | Opened: {tk.date}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-amber-500/10 text-amber-600">{tk.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

// Chevron component for indicators
function ChevronRight(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m9 18 6-6-6-6"/></svg>
  );
}
