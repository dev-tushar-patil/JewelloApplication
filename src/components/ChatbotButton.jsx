import { useEffect, useRef, useState } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

const quick = ['Today\'s gold rate', 'Join a saving scheme', 'Bridal collection', 'Track my order'];

export default function ChatbotButton() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const { user } = useApp();
  const first = user?.name?.split(' ')[0] || 'there';
  const [messages, setMessages] = useState([
    { from: 'bot', text: `Hi ${first}! I'm Jia, your Jwello jewellery assistant. How can I help you today?` },
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  const send = (t) => {
    const msg = t.trim();
    if (!msg) return;
    setMessages((m) => [
      ...m,
      { from: 'me', text: msg },
      { from: 'bot', text: 'Thanks! This assistant is a design preview — live answers will be available in the Jwello app.' },
    ]);
    setText('');
  };

  return (
    <>
      {open && (
        <section className="chat-panel" role="dialog" aria-label="Jwello assistant">
          <header className="chat-head">
            <div className="chat-avatar"><Sparkles size={18} /></div>
            <div>
              <strong>Jia · Jwello Assistant</strong>
              <span><i /> Online</span>
            </div>
            <button type="button" className="icon-btn" aria-label="Close chat" onClick={() => setOpen(false)}><X size={20} /></button>
          </header>
          <div className="chat-body" ref={listRef}>
            {messages.map((m, i) => (
              <p key={i} className={`bubble ${m.from}`}>{m.text}</p>
            ))}
            <div className="chat-quick">
              {quick.map((q) => (
                <button key={q} type="button" onClick={() => send(q)}>{q}</button>
              ))}
            </div>
          </div>
          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about jewellery, gold, schemes…" aria-label="Message" />
            <button type="submit" aria-label="Send"><Send size={18} /></button>
          </form>
        </section>
      )}
      <button
        type="button"
        className={`chat-fab ${open ? 'open' : ''}`}
        aria-label={open ? 'Close assistant' : 'Open assistant'}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X size={26} /> : <Bot size={28} />}
      </button>
    </>
  );
}
