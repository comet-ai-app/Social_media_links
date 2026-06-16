import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Send, ShieldAlert, CheckCircle, Smartphone, AlertTriangle, Key } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    alias: '',
    email: '',
    topic: 'General Community',
    message: '',
    encrypted: false,
  });

  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));

    if (checked) {
      setTerminalLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] >> INITIALIZED SHA-256 SYMMETRIC ENCRYPTION MODULE...`,
        `[${new Date().toLocaleTimeString()}] >> PUBLIC KEY GENERATED: 0x9F4B...92E1`,
      ]);
    } else {
      setTerminalLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] >> DECRYPTED PAYLOAD BUFFERS. SENT IN PLAIN TEXT.`,
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.alias || !formData.message) {
      setTerminalLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] !! SUBMISSION FAILED - REQUIRED ARGUMENTS MISSING`,
      ]);
      return;
    }

    setSubmitting(true);
    setTerminalLogs((prev) => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] >> ESTABLISHING SSL HANDSHAKE INTO RUDRA'S ROUTER...`,
      `[${new Date().toLocaleTimeString()}] >> SCANNING PAYLOAD FOR MALICIOUS EXPRESSIONS...`,
      `[${new Date().toLocaleTimeString()}] >> PACKETS CLEAN. TRANSMITTING OVER ENCRYPTED ROUTE...`,
    ]);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setTerminalLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] >> SUCCESS: PAYLOAD DELIVERED SAFELY TO NODE: RUDRA_01`,
      ]);
    }, 1800);
  };

  const resetForm = () => {
    setFormData({
      alias: '',
      email: '',
      topic: 'General Community',
      message: '',
      encrypted: false,
    });
    setSubmitted(false);
  };

  return (
    <div className="my-16 border border-neutral-800/80 glass-container rounded-2xl overflow-hidden p-6 md:p-8 relative" id="contact-panel">
      {/* Absolute graphic backgrounds */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Detail text Column (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-[#10b981] uppercase block mb-3 flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-[#10b981]" />
              SECURE CONTACT NODE
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight text-white mb-4 leading-tight">
              Report a Threat <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] via-cyan-400 to-blue-500">
                or Get in Touch
              </span>
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed font-sans mb-6">
              Have security suggestions, collaboration inquiries, cyber threats, or Termux software tools that you want to share with Rudra? Use this secure portal to communicate.
            </p>

            <div className="space-y-4 font-mono text-xs">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-950 border border-neutral-900">
                <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-neutral-200">SCAM ALERTS INTAKE</h4>
                  <p className="text-neutral-400 mt-1 leading-normal">
                    Reporting a new online fraud or phishing campaign? Select "Scam Awareness" topic.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-950 border border-neutral-900">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-neutral-200">RESPONSIBLE DISCLOSURE</h4>
                  <p className="text-neutral-400 mt-1 leading-normal">
                    Disclosed flaws or vulnerabilities will be addressed promptly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social connections section */}
          <div className="mt-8 pt-6 border-t border-neutral-900">
            <span className="text-[10px] uppercase font-mono text-neutral-500 tracking-wider block mb-3">
              Official Hub Registry
            </span>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
              <div>
                <span className="text-emerald-400">ADMIN:</span> Rudra Dev
              </div>
              <div>
                <span className="text-cyan-400">ZONE:</span> Cybersecurity, Termux & Anti-Scam
              </div>
            </div>
          </div>
        </div>

        {/* Form Column (7 cols) */}
        <div className="lg:col-span-7 bg-neutral-950/80 rounded-xl border border-neutral-900 p-5 md:p-6 shadow-inner relative">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Alias */}
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 uppercase mb-1.5 font-bold">
                      Hacker Alias / Name *
                    </label>
                    <input
                      type="text"
                      name="alias"
                      required
                      value={formData.alias}
                      onChange={handleInputChange}
                      placeholder="e.g. CyberCat"
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-emerald-500 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 uppercase mb-1.5 font-bold">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. contact@domain.xyz"
                      className="w-full bg-neutral-900 border border-neutral-800 focus:border-cyan-500 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-500 font-mono"
                    />
                  </div>
                </div>

                {/* Topic selector */}
                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 uppercase mb-1.5 font-bold">
                    Communication Stream *
                  </label>
                  <select
                    name="topic"
                    value={formData.topic}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-purple-500 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-purple-500 font-mono"
                  >
                    <option value="General Community">General Community Inquiries</option>
                    <option value="Termux Tools">Termux Script / Tool Submission</option>
                    <option value="Scam Awareness">Scam Security Alerts Report</option>
                    <option value="Cyber Discussions">Cybersecurity Collaborations</option>
                  </select>
                </div>

                {/* Secure payload msg */}
                <div>
                  <label className="block text-[11px] font-mono text-neutral-400 uppercase mb-1.5 font-bold">
                    Payload Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Enter your message or report details here..."
                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-emerald-500 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-sans"
                  />
                </div>

                {/* Encryption toggle */}
                <div className="flex items-center gap-2 py-1.5">
                  <input
                    type="checkbox"
                    id="encrypted-toggle"
                    name="encrypted"
                    checked={formData.encrypted}
                    onChange={handleCheckboxChange}
                    className="w-4 h-4 rounded bg-neutral-900 border-neutral-800 text-[#10b981] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                  <label htmlFor="encrypted-toggle" className="text-xs font-mono text-[#10b981] cursor-pointer select-none flex items-center gap-1.5 font-bold">
                    [x] Secure Payload with End-to-End Encryption Mocking
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-neutral-950 font-display font-bold text-sm tracking-wide transition-all shadow-lg shadow-emerald-500/10 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
                      <span>ENCRYPTING SECURE ROUTE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>TRANSMIT SECURE DATA</span>
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="submission-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 px-4 flex flex-col items-center justify-center h-full min-h-[300px]"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5 relative">
                  <CheckCircle className="w-10 h-10 animate-bounce" />
                  <div className="absolute inset-0 w-full h-full rounded-full border border-emerald-500/10 animate-ping" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2">Payload Transmitted Successfully</h3>
                <p className="text-xs font-mono text-zinc-400 max-w-sm leading-relaxed mb-6">
                  Rudra's system has safely received your message. Secure node packet delivered over SSL route.
                </p>
                <button
                  onClick={resetForm}
                  className="py-2.5 px-6 font-mono text-xs font-bold text-emerald-400 bg-emerald-950/35 border border-emerald-500/30 hover:border-emerald-500 hover:bg-emerald-950/60 rounded-lg transition-all"
                >
                  {`<< SEND ANOTHER TRANSMISSION >>`}
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Terminal stream log debugger widget */}
          {terminalLogs.length > 0 && (
            <div className="mt-5 border-t border-neutral-900 pt-4">
              <div className="text-[9px] uppercase font-mono text-neutral-500 tracking-widest mb-2 flex items-center gap-1">
                <Terminal className="w-3 h-3 text-emerald-400" />
                Secure Stream Console Logs:
              </div>
              <div className="bg-black/90 rounded-lg p-3 max-h-[85px] overflow-y-auto font-mono text-[9px] text-[#10b981] space-y-1 scrollbar-thin">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed">
                    {log}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
