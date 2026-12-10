import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Header from './Header';
import BottomNavigation from './BottomNavigation';
import ChatbotButton from './ChatbotButton';

/** Shell for signed-in screens: top header (or page title bar), bottom tabs, chatbot. */
export default function Layout({ children, title, back, chat = false, action }) {
  const navigate = useNavigate();
  return (
    <div className="screen">
      {title ? (
        <header className="pagebar">
          {back ? (
            <button type="button" className="round-back" aria-label="Back" onClick={() => navigate(-1)}>
              <ChevronLeft size={22} />
            </button>
          ) : <span className="pagebar-spacer" />}
          <h1>{title}</h1>
          {action || <span className="pagebar-spacer" />}
        </header>
      ) : (
        <Header />
      )}
      <main className="screen-body">{children}</main>
      {chat && <ChatbotButton />}
      <BottomNavigation />
    </div>
  );
}
