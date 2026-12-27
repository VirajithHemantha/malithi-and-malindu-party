import React, { useState } from 'react';
import { Copy, Link as LinkIcon, MessageCircle } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { wedding } from './config';
import { PREFIXES, buildGuestLink, buildMessage, getDisplayName } from './guest';

const fieldClass =
  'w-full px-4 py-3 rounded-lg border border-brand-beige/40 focus:ring-2 focus:ring-brand-beige-deep focus:border-transparent outline-none transition-all bg-white text-base';
const copyButtonClass =
  'flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-brand-beige-deep text-brand-beige-deep text-sm font-medium hover:bg-brand-beige-deep hover:text-white transition-colors disabled:opacity-40 disabled:pointer-events-none';

export function AdminPage() {
  const [prefix, setPrefix] = useState(PREFIXES[0].label);
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ link: string; message: string } | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const link = buildGuestLink(window.location.origin, prefix, guestName);
    setGenerated({ link, message: buildMessage(getDisplayName(prefix, guestName), link) });
  };

  const copy = async (text: string, success: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(success);
    } catch {
      toast.error('Could not copy. Please select the text and copy it manually.');
    }
  };

  return (
    <div className="min-h-screen bg-brand-ivory py-10 px-4 font-sans text-stone-800 flex items-center justify-center">
      <Toaster position="top-center" />
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-[0_8px_30px_rgba(176,137,104,0.15)] border border-brand-beige/20 px-6 sm:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display mb-2">{wedding.groom} & {wedding.bride}</h1>
          <p className="text-stone-500 text-sm">Invitation link generator</p>
        </div>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div>
            <label htmlFor="prefix" className="block text-sm font-medium mb-1">Select Prefix</label>
            <select
              id="prefix"
              value={prefix}
              onChange={(e) => { setPrefix(e.target.value); setGenerated(null); }}
              className={fieldClass}
            >
              {PREFIXES.map(({ label }) => <option key={label}>{label}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="guestName" className="block text-sm font-medium mb-1">Guest Name</label>
            <input
              id="guestName"
              type="text"
              autoComplete="off"
              value={guestName}
              onChange={(e) => { setGuestName(e.target.value); setGenerated(null); }}
              placeholder="e.g. Sanjaya"
              className={fieldClass}
            />
          </div>

          <button
            type="submit"
            disabled={!guestName.trim()}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-beige-deep text-white text-sm font-medium shadow-lg hover:bg-brand-mocha transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <LinkIcon className="w-4 h-4" />
            Generate Link
          </button>
        </form>

        {generated && (
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-sm font-medium mb-1">Generated link</p>
              <p className="px-4 py-3 text-sm bg-brand-ivory border border-brand-beige/20 rounded-lg break-all select-all">
                {generated.link}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium mb-1">Message preview</p>
              <p className="px-4 py-3 text-sm leading-relaxed bg-brand-ivory border border-brand-beige/20 rounded-lg whitespace-pre-wrap [overflow-wrap:anywhere]">
                {generated.message}
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            disabled={!generated}
            onClick={() => generated && copy(generated.link, 'Link copied!')}
            className={copyButtonClass}
          >
            <Copy className="w-4 h-4" />
            Copy Link Only
          </button>
          <button
            type="button"
            disabled={!generated}
            onClick={() => generated && copy(generated.message, 'Message copied!')}
            className={copyButtonClass}
          >
            <MessageCircle className="w-4 h-4" />
            Copy Full Message
          </button>
        </div>
      </div>
    </div>
  );
}
