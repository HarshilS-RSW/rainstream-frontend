/**
 * Rainstream AI chat — live-chatbot.html stages + AJAX answers.
 */
(function () {
  'use strict';

  function boot() {
    var cfg = window.rswChatbot || {};
    var widget = document.getElementById('liveChatbot');
    if (!widget || !cfg.ajaxUrl) {
      return;
    }
    if (widget.getAttribute('data-rsw-booted') === '1') {
      return;
    }

    var bar = document.getElementById('chatbotBar');
    var barOpen = document.getElementById('chatbotBarOpen');
    var panel = document.getElementById('chatbotPanel');
    var closeBtn = document.getElementById('chatbotClose');
    var thread = document.getElementById('chatbotThread');
    var form = document.getElementById('chatbotForm');
    var input = document.getElementById('chatbotInput');
    var sendBtn = document.getElementById('chatbotSend');

    if (!bar || !panel || !thread || !form || !input) {
      return;
    }

    widget.setAttribute('data-rsw-booted', '1');

    var strings = cfg.strings || {};
    var avatarUrl = cfg.avatarUrl || '';
    var busy = false;
    var welcomeRendered = false;
    var historyLoaded = false;
    var historyLoading = null;
    var restoredMessages = [];

    // Stage 1 "mini" (circular launcher), stage 2 "open".
    var state = 'mini';
    var collapsedState = 'mini';

    function setState(next, focusTarget) {
      var isOpen = next === 'open';

      if (!isOpen) {
        collapsedState = next;
      }

      state = next;
      bar.hidden = next !== 'mini';
      panel.hidden = !isOpen;

      if (barOpen) {
        barOpen.setAttribute('aria-expanded', String(isOpen));
      }

      try {
        localStorage.setItem('rsw_chatbot_stage', next);
        localStorage.setItem('rsw_chatbot_open', isOpen ? '1' : '0');
      } catch (e) { /* ignore */ }

      if (isOpen) {
        prepareThread().then(function () {
          thread.scrollTop = thread.scrollHeight;
          if (focusTarget && !focusTarget.hidden) {
            focusTarget.focus();
          } else {
            input.focus();
          }
        });
        return;
      }

      if (focusTarget && !focusTarget.hidden) {
        focusTarget.focus();
      }
    }

    function openChat() {
      setState('open', input);
    }

    function closeChat() {
      setState(collapsedState, barOpen);
    }

    function fetchHistory() {
      if (historyLoaded) {
        return Promise.resolve(restoredMessages);
      }
      if (historyLoading) {
        return historyLoading;
      }

      var body = new FormData();
      body.append('action', 'rsw_chatbot_history');
      body.append('security', cfg.nonce || '');

      historyLoading = fetch(cfg.ajaxUrl, {
        method: 'POST',
        credentials: 'same-origin',
        body: body
      })
        .then(function (res) {
          return res.json();
        })
        .then(function (payload) {
          historyLoaded = true;
          historyLoading = null;
          restoredMessages = (payload && payload.success && payload.data && payload.data.messages)
            ? payload.data.messages
            : [];
          // limit_reached is informational only — server returns static KB fallback; UI stays usable.
          return restoredMessages;
        })
        .catch(function () {
          historyLoaded = true;
          historyLoading = null;
          restoredMessages = [];
          return restoredMessages;
        });

      return historyLoading;
    }

    function renderRestoredHistory(messages) {
      thread.innerHTML = '';
      var day = document.createElement('span');
      day.className = 'chatbot-day';
      day.textContent = 'Today';
      thread.appendChild(day);

      messages.forEach(function (item) {
        if (!item || !item.message) {
          return;
        }
        if (item.role === 'assistant') {
          appendAssistant(item.message, false);
        } else {
          appendUser(item.message);
        }
      });
      welcomeRendered = true;
    }

    function prepareThread() {
      return fetchHistory().then(function (messages) {
        if (welcomeRendered) {
          return;
        }
        if (messages && messages.length) {
          renderRestoredHistory(messages);
          return;
        }
        ensureWelcome();
      });
    }

    function escapeHtml(text) {
      return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function safeUrl(url) {
      var value = String(url || '').trim();
      if (/^https?:\/\//i.test(value) || /^mailto:/i.test(value) || value.charAt(0) === '#') {
        return value;
      }
      return '';
    }

    function friendlyUrlLabel(url) {
      var clean = String(url || '');
      var lower = clean.toLowerCase();
      if (lower.indexOf('calendly.com') !== -1) {
        return 'Book a free call';
      }
      if (lower.indexOf('wa.me/') !== -1 || lower.indexOf('api.whatsapp.com') !== -1) {
        return 'Chat on WhatsApp';
      }
      if (lower.indexOf('rainstreamweb.com/contact') !== -1) {
        return 'Contact us';
      }
      if (lower.indexOf('rainstreamweb.com') !== -1) {
        var pathLabels = [
          ['ai-development', 'AI services'],
          ['ai-d', 'AI services'],
          ['website-design', 'Website development'],
          ['mobile-app', 'Mobile app development'],
          ['ecommerce', 'Ecommerce development'],
          ['saas-application', 'SaaS development'],
          ['ui-ux', 'UI/UX design'],
          ['n8n-workflow', 'N8N automation'],
          ['real-estate', 'Real estate solutions'],
          ['digital-marketing', 'Digital marketing'],
          ['seo', 'SEO services']
        ];
        for (var i = 0; i < pathLabels.length; i++) {
          if (lower.indexOf(pathLabels[i][0]) !== -1) {
            return pathLabels[i][1];
          }
        }
        return 'Learn more';
      }
      try {
        var a = document.createElement('a');
        a.href = clean;
        var host = (a.hostname || '').replace(/^www\./, '');
        var slug = (a.pathname || '/').replace(/\/+$/, '').split('/').pop() || '';
        if (slug) {
          return slug.replace(/[-_]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
        }
        return host || 'Open link';
      } catch (e) {
        return 'Open link';
      }
    }

    function softenBareUrls(text) {
      var out = String(text || '');
      out = out.replace(
        /\b(?:book a free(?:\s+30-minute)?\s+call|book a free consultation|book a call|book it here|pick a slot(?:\s+directly)?|grab a time that works for you here|a free call is here|free call)\s*[:\-–]?\s*https:\/\/calendly\.com\/[^\s<]+/gi,
        'Book a free call'
      );
      out = out.replace(
        /\b(?:contact(?:\s+us)?(?:\s+page|\s+form)?|fill the contact form)\s*[:\-–]?\s*https:\/\/(?:www\.)?rainstreamweb\.com\/contact[^\s<]*/gi,
        'Contact us'
      );
      out = out.replace(
        /\b(?:details|learn more|read more)\s*[:\-–]?\s*(https:\/\/(?:www\.)?rainstreamweb\.com\/[^\s<]+)/gi,
        '$1'
      );
      return out;
    }

    function linkCtaPhrase(label, href) {
      var blank = href.charAt(0) === '#' ? '' : ' target="_blank" rel="noopener noreferrer"';
      var data = href.charAt(0) === '#' ? ' data-chatbot-book-call="1"' : '';
      return '<a class="chatbot-link chatbot-link--cta" href="' + href + '"' + blank + data + '>' + label + '</a>';
    }

    function formatInline(text) {
      var html = escapeHtml(softenBareUrls(text));
      var calendlyHref = (cfg.calendlyUrl && String(cfg.calendlyUrl).indexOf('http') === 0)
        ? String(cfg.calendlyUrl)
        : '#service-modal';

      html = html.replace(/\*\*(Book a free call)\*\*/gi, '$1');
      html = html.replace(/\*\*(Book a call)\*\*/gi, '$1');
      html = html.replace(/__(Book a call)__/gi, '$1');
      html = html.replace(/\*\*([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\*\*/g, '$1');
      html = html.replace(/__([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})__/g, '$1');

      html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, url) {
        var href = safeUrl(url);
        if (!href) {
          return label;
        }
        var blank = href.charAt(0) === '#' ? '' : ' target="_blank" rel="noopener noreferrer"';
        var cls = (href.toLowerCase().indexOf('calendly.com') !== -1 || /book/i.test(label))
          ? 'chatbot-link chatbot-link--cta'
          : 'chatbot-link';
        return '<a class="' + cls + '" href="' + href + '"' + blank + '>' + label + '</a>';
      });

      // Protect existing anchors so bare-URL / email regex cannot rematch href=... or link text.
      html = html.replace(/(<a\b[^>]*>[\s\S]*?<\/a>)|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, function (all, anchor, email) {
        if (anchor) {
          return anchor;
        }
        return '<a class="chatbot-link chatbot-link--email" href="mailto:' + email + '">' + email + '</a>';
      });

      html = html.replace(/(<a\b[^>]*>[\s\S]*?<\/a>)|(https?:\/\/[^\s<]+)/g, function (all, anchor, url) {
        if (anchor) {
          return anchor;
        }
        var clean = url.replace(/[.,);]+$/, '');
        var trail = url.slice(clean.length);
        var href = safeUrl(clean);
        if (!href) {
          return url;
        }
        var label = friendlyUrlLabel(clean);
        var isCta = clean.toLowerCase().indexOf('calendly.com') !== -1;
        var cls = isCta ? 'chatbot-link chatbot-link--cta' : 'chatbot-link';
        var blank = href.charAt(0) === '#' ? '' : ' target="_blank" rel="noopener noreferrer"';
        var title = clean.replace(/"/g, '&quot;');
        return '<a class="' + cls + '" href="' + href + '"' + blank + ' title="' + title + '">' + label + '</a>' + trail;
      });

      html = html.replace(/(<a\b[^>]*>[\s\S]*?<\/a>)|(\bBook a free call\b)|(\bContact us\b)|(\bBook a call\b)|(\bSchedule here\b)/gi, function (all, anchor, freeCall, contactUs, bookCall, scheduleHere) {
        if (anchor) {
          return anchor;
        }
        if (scheduleHere) {
          return linkCtaPhrase(scheduleHere, calendlyHref);
        }
        if (freeCall) {
          return linkCtaPhrase(freeCall, calendlyHref);
        }
        if (contactUs) {
          return '<a class="chatbot-link chatbot-link--cta" href="https://rainstreamweb.com/contact-us/" target="_blank" rel="noopener noreferrer">' + contactUs + '</a>';
        }
        if (bookCall) {
          return linkCtaPhrase(bookCall, calendlyHref);
        }
        return all;
      });

      html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');
      html = html.replace(/(^|[^\*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');

      return html;
    }

    function formatReply(text) {
      var raw = String(text || '').trim();
      if (!raw) {
        return '';
      }

      var lines = raw.replace(/\r\n/g, '\n').split('\n');
      var html = [];
      var inList = false;

      function closeList() {
        if (inList) {
          html.push('</ul>');
          inList = false;
        }
      }

      // Only real CTA rows become bullets (welcome/contact style).
      // Plain LLM lines like "- Or just let me know..." stay normal text (no stray dots).
      function isStructuredListItem(body) {
        return (
          /\*\*[^*]+\*\*/.test(body) ||
          /\[[^\]]+\]\([^)\s]+\)/.test(body) ||
          /^[^:]{1,48}:\s+\S/.test(body)
        );
      }

      lines.forEach(function (line) {
        var trimmed = line.trim();

        // Blank lines / lone bullet markers — skip (LLM often inserts these before lists).
        if (trimmed === '' || /^[-•●▪◦.]+$/.test(trimmed)) {
          return;
        }

        // Do not treat "*" as a list marker — it conflicts with markdown italics.
        var listMatch = trimmed.match(/^[-•●▪◦]\s+(.+)$/);
        if (listMatch) {
          var body = listMatch[1].trim();
          if (!body) {
            return;
          }
          if (isStructuredListItem(body)) {
            if (!inList) {
              html.push('<ul class="chatbot-list">');
              inList = true;
            }
            html.push('<li>' + formatInline(body) + '</li>');
            return;
          }
          // Soft strip accidental markdown dash — render as paragraph.
          closeList();
          html.push('<p class="chatbot-bubble__p">' + formatInline(body) + '</p>');
          return;
        }

        closeList();
        html.push('<p class="chatbot-bubble__p">' + formatInline(trimmed) + '</p>');
      });

      closeList();
      return html.join('');
    }

    function bindBubbleLinks(root) {
      if (!root) {
        return;
      }
      root.querySelectorAll('[data-chatbot-book-call]').forEach(function (link) {
        link.addEventListener('click', function (event) {
          event.preventDefault();
          var modal = document.getElementById('service-modal');
          if (modal && window.bootstrap && window.bootstrap.Modal) {
            try {
              window.bootstrap.Modal.getOrCreateInstance(modal).show();
              return;
            } catch (e) { /* fall through */ }
          }
          var trigger = document.querySelector('a[href="#service-modal"], [data-bs-target="#service-modal"], .book-now-btn');
          if (trigger) {
            trigger.click();
            return;
          }
          window.location.hash = 'service-modal';
        });
      });
    }

    function appendAssistant(text, withChips) {
      var row = document.createElement('div');
      row.className = 'chatbot-msg';

      var img = document.createElement('img');
      img.className = 'chatbot-msg__avatar';
      img.src = avatarUrl;
      img.alt = 'Aarya';
      img.width = 24;
      img.height = 24;

      var body = document.createElement('div');
      body.className = 'chatbot-msg__body';

      var bubble = document.createElement('div');
      bubble.className = 'chatbot-bubble chatbot-bubble--rich';
      bubble.innerHTML = formatReply(text);
      body.appendChild(bubble);
      bindBubbleLinks(bubble);

      if (withChips && strings.chips && strings.chips.length) {
        var chips = document.createElement('div');
        chips.className = 'chatbot-chips';
        strings.chips.forEach(function (label) {
          var chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'chatbot-chip';
          chip.textContent = label;
          chip.addEventListener('click', function () {
            input.value = label;
            input.focus();
            form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
          });
          chips.appendChild(chip);
        });
        body.appendChild(chips);
      }

      row.appendChild(img);
      row.appendChild(body);
      thread.appendChild(row);
      thread.scrollTop = thread.scrollHeight;
    }

    function appendUser(text) {
      var row = document.createElement('div');
      row.className = 'chatbot-msg chatbot-msg--user';

      var bubble = document.createElement('p');
      bubble.className = 'chatbot-bubble';
      bubble.textContent = text;

      var avatar = document.createElement('span');
      avatar.className = 'chatbot-msg__avatar chatbot-msg__avatar--user';
      avatar.textContent = 'Y';

      row.appendChild(bubble);
      row.appendChild(avatar);
      thread.appendChild(row);
      thread.scrollTop = thread.scrollHeight;
    }

    function appendTyping() {
      var row = document.createElement('div');
      row.className = 'chatbot-msg chatbot-msg--fit chatbot-msg--typing';
      row.id = 'chatbotTyping';

      var img = document.createElement('img');
      img.className = 'chatbot-msg__avatar';
      img.src = avatarUrl;
      img.alt = '';
      img.width = 24;
      img.height = 24;

      var bubble = document.createElement('p');
      bubble.className = 'chatbot-bubble';
      bubble.textContent = strings.typing || 'AI analysing....';

      row.appendChild(img);
      row.appendChild(bubble);
      thread.appendChild(row);
      thread.scrollTop = thread.scrollHeight;
    }

    function removeTyping() {
      var el = document.getElementById('chatbotTyping');
      if (el) {
        el.remove();
      }
    }

    function ensureWelcome() {
      if (welcomeRendered) {
        return;
      }
      welcomeRendered = true;
      var day = document.createElement('span');
      day.className = 'chatbot-day';
      day.textContent = 'Today';
      thread.appendChild(day);
      appendAssistant(
        strings.welcome || 'Hi! I am Aarya from Rainstream Technologies. Ask me anything about our services.',
        true
      );
    }

    function setBusy(isBusy) {
      busy = isBusy;
      if (sendBtn) {
        sendBtn.disabled = isBusy;
      }
      // Keep input enabled so the user can keep typing; only gate submits via `busy`.
      if (!isBusy && input && typeof input.focus === 'function') {
        try {
          input.focus();
        } catch (e) {
          /* ignore focus errors (e.g. hidden) */
        }
      }
    }

    function postMessage(message) {
      var body = new FormData();
      body.append('action', 'rsw_chatbot_message');
      body.append('security', cfg.nonce || '');
      body.append('message', message);
      return fetch(cfg.ajaxUrl, {
        method: 'POST',
        credentials: 'same-origin',
        body: body
      }).then(function (res) {
        return res.json();
      });
    }

    if (barOpen) {
      barOpen.addEventListener('click', openChat);
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', closeChat);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (busy) {
        return;
      }

      var message = input.value.trim();
      if (!message) {
        return;
      }

      appendUser(message);
      input.value = '';
      appendTyping();
      setBusy(true);

      postMessage(message)
        .then(function (payload) {
          removeTyping();
          setBusy(false);
          if (!payload || !payload.success) {
            var err = (payload && payload.data && payload.data.message) || strings.error;
            appendAssistant(err || 'Something went wrong.', false);
            return;
          }
          // After session total-message limit, server still replies with static KB fallback;
          // keep input/send enabled so the user can keep chatting.
          appendAssistant(payload.data.reply || '', false);
        })
        .catch(function () {
          removeTyping();
          setBusy(false);
          appendAssistant(strings.error || 'Something went wrong.', false);
        });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') {
        return;
      }
      if (state === 'open') {
        closeChat();
      }
    });

    fetchHistory().then(function (messages) {
      var shouldReopen = false;
      try {
        shouldReopen = localStorage.getItem('rsw_chatbot_open') === '1';
      } catch (e) { /* ignore */ }

      if (shouldReopen) {
        setState('open', input);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
