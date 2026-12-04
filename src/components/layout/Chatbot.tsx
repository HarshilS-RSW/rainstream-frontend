"use client";

import { useEffect, useState } from "react";
import Link from "@/components/ui/NavLink";
import Script from "next/script";
import { themeAsset } from "@/lib/site";
import type { ChatbotConfig } from "@/types/content";

declare global {
  interface Window {
    rswChatbot?: Record<string, unknown>;
  }
}

const images = themeAsset("images/chatbot");

/**
 * Theme chat widget ("Aarya"). Markup matches rsw_chatbot_render_widget(); behaviour comes from the
 * theme's chatbot-widget.js, which talks to /api/chatbot instead of admin-ajax.
 */
export function Chatbot({ config }: { config: ChatbotConfig }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    window.rswChatbot = { ...config, ajaxUrl: "/api/chatbot", nonce: "", avatarUrl: `${images}/chatbot-avatar.webp` };
    // The widget script must see window.rswChatbot when it runs, so it is only rendered afterwards.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(true);
  }, [config]);

  return (
    <div className="chatbot-widget" id="liveChatbot" data-rsw-chatbot>
      <div className="chatbot-bar" id="chatbotBar">
        <button className="chatbot-bar__open" type="button" id="chatbotBarOpen" aria-expanded="false" aria-controls="chatbotPanel" aria-label="Open chat with Aria" />
        <span className="chatbot-bar__media">
          <img loading="lazy" src={`${images}/chatbot-avatar.webp`} alt="" width={64} height={64} decoding="async" aria-hidden="true" />
        </span>
      </div>

      <div className="chatbot-panel" id="chatbotPanel" role="dialog" aria-label="Chat with Aarya" hidden>
        <div className="chatbot-agent">
          <span className="chatbot-agent__media">
            <img loading="lazy" src={`${images}/chatbot-agent.webp`} alt="" width={110} height={110} decoding="async" aria-hidden="true" />
          </span>
          <button className="chatbot-agent__close" type="button" id="chatbotClose" aria-label="Close chat">
            <i className="fa fa-close text-light" />
          </button>
          <div className="chatbot-agent__body">
            <div className="chatbot-agent__info">
              <p className="chatbot-agent__name">Aarya</p>
              <div className="chatbot-agent__meta">
                <span className="chatbot-agent__role">Solution Advisor</span>
                <span className="chatbot-agent__org">Rainstream Technologies</span>
              </div>
              <ul className="chatbot-status">
                <li>Online</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="chatbot-thread" id="chatbotThread" aria-live="polite" />

        <Link className="chatbot-contact" id="chatbotContact" href="/contact-us?from=chatbot">
          <span className="chatbot-contact__label">
            <img loading="lazy" decoding="async" className="chatbot-contact__icon" src={`${images}/chatbot-icon-profile.svg`} alt="" width={16} height={16} />
            Contact Us
          </span>
          <span className="chatbot-contact__go" aria-hidden="true">
            <svg className="chatbot-contact__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
              <path d="M5 12h12.5M13 6.5l5.5 5.5-5.5 5.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>

        <form className="chatbot-composer" id="chatbotForm" action="#" noValidate>
          <div className="chatbot-composer__row">
            <input className="chatbot-composer__input" id="chatbotInput" type="text" name="query" placeholder="Type your query...." autoComplete="off" aria-label="Type your query" maxLength={2000} />
            <button className="chatbot-send" type="submit" aria-label="Send message" id="chatbotSend">
              <img loading="lazy" decoding="async" src={`${images}/chatbot-icon-send.svg`} alt="" width={16} height={16} />
            </button>
          </div>
          <div className="chatbot-credit">
            <span>Powered by</span>
            <span className="chatbot-credit__brand">Rainstream Technologies</span>
            <ul className="chatbot-credit__note">
              <li>secure</li>
            </ul>
          </div>
        </form>
      </div>
      {ready ? <Script src={themeAsset("js/new-v2/chatbot-widget.js")} strategy="lazyOnload" /> : null}
    </div>
  );
}
