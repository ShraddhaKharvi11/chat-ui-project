/**
 * AuraChat — chat.js
 * Author: Student
 * Description: Full chat functionality including message display,
 * mock AI responses, typing indicator, auto-resize textarea,
 * sidebar toggle, dark mode, typing animation, and chat export.
 */

$(document).ready(function () {

  /* ============================================================
     CONSTANTS & STATE
     ============================================================ */

  // Array of mock AI responses
  const AI_RESPONSES = [
    "That's a great question! Let me think through this carefully. The core idea here is to break the problem into smaller, manageable parts and tackle each one systematically.",
    "I understand what you're looking for. Here's a concise explanation:\n\nThe concept revolves around three key principles:\n1. **Clarity** — being specific about your goal\n2. **Structure** — organizing your approach logically\n3. **Iteration** — refining based on feedback\n\nDoes that help clarify things?",
    "Absolutely! Here's how I'd approach it:\n\n```javascript\nfunction solution(input) {\n  // Process the input\n  const result = input.trim().toLowerCase();\n  return result;\n}\n```\n\nThis handles the most common edge cases. Let me know if you need further explanation!",
    "Great point! This is something many people find confusing at first. The key distinction is between *what* something does versus *how* it does it — focusing on the interface rather than the implementation details.",
    "Sure! Here's a quick summary:\n\n- **Pros:** Efficient, widely supported, easy to learn\n- **Cons:** Can be verbose in complex scenarios\n\nOverall, it's well-suited for most use cases. Would you like me to dive deeper into any specific aspect?",
    "That's an interesting perspective. From a technical standpoint, there are several approaches you could take. The most recommended one balances performance with maintainability — which is usually the sweet spot for production applications.",
    "Of course! Let me walk you through it step by step:\n\n1. First, set up your environment\n2. Define the core structure\n3. Implement the logic\n4. Test thoroughly\n5. Refine and document\n\nEach step builds on the previous one, so it's important to follow the order.",
    "That's a thoughtful question. The short answer is: *it depends on your context*. For most everyday scenarios, the simpler approach works fine. But for large-scale or performance-critical applications, you'd want to consider the more advanced alternative.",
    "I love this topic! Here's the essential insight: the relationship between these two concepts is not just additive — it's multiplicative. When you combine them correctly, the result is far greater than the sum of their parts.",
    "Here's a practical example to illustrate:\n\nImagine you have a garden. CSS is the soil quality and visual arrangement — it determines *how things look*. JavaScript is the irrigation system — it determines *how things behave over time*. Together, they create something alive and dynamic.",
  ];

  // State
  let messageCount = 0;
  let isTyping = false;
  let chatHistory = []; // { sender, text, time }
  let typingAnimTimeout = null;

  /* ============================================================
     UTILITY: GET CURRENT TIME STRING
     ============================================================ */
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  /* ============================================================
     UTILITY: RANDOM INT IN RANGE
     ============================================================ */
  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /* ============================================================
     UTILITY: RANDOM AI RESPONSE
     ============================================================ */
  function getAiResponse() {
    const idx = randomInt(0, AI_RESPONSES.length - 1);
    return AI_RESPONSES[idx];
  }

  /* ============================================================
     UTILITY: SCROLL TO BOTTOM
     ============================================================ */
  function scrollToBottom(smooth = true) {
    const wrapper = document.getElementById('messagesWrapper');
    wrapper.scrollTo({
      top: wrapper.scrollHeight,
      behavior: smooth ? 'smooth' : 'instant',
    });
  }

  /* ============================================================
     UTILITY: FORMAT MESSAGE TEXT (Bonus — markdown-lite)
     Supports: **bold**, *italic*, `inline code`, ```code blocks```
     ============================================================ */
  function formatText(text) {
    // Escape HTML first
    let html = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Code blocks (``` ... ```)
    html = html.replace(/```([\s\S]*?)```/g, function (_, code) {
      return '<pre><code>' + code.trim() + '</code></pre>';
    });

    // Inline code
    html = html.replace(/`([^`\n]+)`/g, '<code>$1</code>');

    // Bold **text**
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    // Italic *text*
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

    // Numbered lists (lines starting with "1. 2. 3.")
    html = html.replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>(\n)?)+/g, function (match) {
      return '<ol>' + match + '</ol>';
    });

    // Bullet lists (lines starting with "- ")
    html = html.replace(/^[-•]\s+(.+)$/gm, '<li>$1</li>');

    // Paragraphs — split by double newlines
    const parts = html.split(/\n\n+/);
    html = parts.map(function (p) {
      // Don't wrap pre or list in <p>
      if (p.startsWith('<pre') || p.startsWith('<ol') || p.startsWith('<ul')) return p;
      const lines = p.split('\n').join('<br>');
      return '<p>' + lines + '</p>';
    }).join('');

    return html;
  }

  /* ============================================================
     ADD MESSAGE TO CHAT
     Params: text (string), sender ('user' | 'ai')
     ============================================================ */
  function addMessage(text, sender) {
    messageCount++;
    const time = getCurrentTime();
    const isUser = (sender === 'user');

    // Hide welcome screen on first message
    if (messageCount === 1) {
      $('#welcomeScreen').fadeOut(250);
    }

    // Save to history
    chatHistory.push({ sender, text, time });

    // Build avatar
    const avatarClass = isUser ? 'user-avatar-msg' : 'ai-avatar';
    const avatarContent = isUser
      ? 'S'
      : '<i class="fa-solid fa-circle-nodes"></i>';

    // Build bubble content
    const formattedText = formatText(text);
    const bubbleClass   = isUser ? 'user-bubble' : 'ai-bubble';
    const rowClass      = isUser ? 'user-row' : 'ai-row';
    const senderName    = isUser ? 'You' : 'AuraChat';

    // Build HTML
    const messageHTML = `
      <div class="message-row ${rowClass}" id="msg-${messageCount}">
        <div class="msg-avatar ${avatarClass}">${avatarContent}</div>
        <div class="msg-bubble-wrap">
          <div class="msg-header">
            <span class="msg-name">${senderName}</span>
            <span class="msg-time">${time}</span>
          </div>
          <div class="msg-bubble ${bubbleClass}">
            ${formattedText}
          </div>
        </div>
      </div>
    `;

    // Append and scroll
    $('#messagesContainer').append(messageHTML);
    scrollToBottom();
  }

  /* ============================================================
     SHOW / HIDE TYPING INDICATOR
     ============================================================ */
  function showTyping() {
    isTyping = true;
    $('#typingIndicator').fadeIn(200);
    scrollToBottom();
  }

  function hideTyping() {
    isTyping = false;
    $('#typingIndicator').fadeOut(150);
  }

  /* ============================================================
     TYPING ANIMATION — types AI text letter by letter (Bonus)
     ============================================================ */
  function typeOutMessage(text, bubbleEl) {
    let i = 0;
    bubbleEl.html('');
    const formattedFull = formatText(text);

    // For the typing animation, work on raw text and apply format at end
    function typeNext() {
      if (i < text.length) {
        i++;
        // Show partial text formatted
        bubbleEl.html(formatText(text.slice(0, i)));
        scrollToBottom();
        typingAnimTimeout = setTimeout(typeNext, randomInt(12, 32));
      }
    }

    typeNext();
  }

  /* ============================================================
     SEND MESSAGE (main logic)
     ============================================================ */
  function sendMessage() {
    const input    = $('#chatInput');
    const text     = input.val().trim();

    if (!text || isTyping) return; // Guard: no empty or while typing

    // Clear input and reset height
    input.val('').trigger('input');

    // Disable send button
    $('#sendBtn').prop('disabled', true);

    // Animate send button
    $('#sendBtn').addClass('sending');
    setTimeout(() => $('#sendBtn').removeClass('sending'), 400);

    // Add user message
    addMessage(text, 'user');

    // Show typing indicator after short delay
    const delay = randomInt(800, 2000);
    setTimeout(function () {
      showTyping();

      setTimeout(function () {
        hideTyping();
        const response = getAiResponse();

        // Add AI message shell first
        messageCount++;
        const time = getCurrentTime();
        chatHistory.push({ sender: 'ai', text: response, time });

        if (messageCount === 2 && $('#welcomeScreen').is(':visible')) {
          $('#welcomeScreen').fadeOut(250);
        }

        const msgHTML = `
          <div class="message-row ai-row" id="msg-${messageCount}">
            <div class="msg-avatar ai-avatar"><i class="fa-solid fa-circle-nodes"></i></div>
            <div class="msg-bubble-wrap">
              <div class="msg-header">
                <span class="msg-name">AuraChat</span>
                <span class="msg-time">${time}</span>
              </div>
              <div class="msg-bubble ai-bubble" id="typing-out-${messageCount}"></div>
            </div>
          </div>
        `;
        $('#messagesContainer').append(msgHTML);
        scrollToBottom();

        // Bonus: type out the response letter by letter
        const bubble = $(`#typing-out-${messageCount}`);
        typeOutMessage(response, bubble);

      }, delay);
    }, 300);
  }

  /* ============================================================
     AUTO-RESIZE TEXTAREA
     ============================================================ */
  function autoResize(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 180) + 'px';
  }

  /* ============================================================
     TOGGLE SEND BUTTON STATE
     ============================================================ */
  function updateSendBtn() {
    const hasText = $('#chatInput').val().trim().length > 0;
    $('#sendBtn').prop('disabled', !hasText);
  }

  /* ============================================================
     EXPORT CHAT AS TEXT FILE (Bonus)
     ============================================================ */
  function exportChat() {
    if (chatHistory.length === 0) {
      alert('No messages to export yet!');
      return;
    }

    let content = 'AuraChat — Conversation Export\n';
    content    += '================================\n';
    content    += 'Exported: ' + new Date().toLocaleString() + '\n\n';

    chatHistory.forEach(function (msg) {
      const name = msg.sender === 'user' ? 'You' : 'AuraChat';
      content   += `[${msg.time}] ${name}:\n${msg.text}\n\n`;
    });

    // Use Blob API
    const blob = new Blob([content], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'aurachat-export.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  /* ============================================================
     DARK MODE TOGGLE (Bonus)
     ============================================================ */
  function applyTheme(theme) {
    $('html').attr('data-theme', theme);
    if (theme === 'dark') {
      $('#themeIcon').removeClass('fa-moon').addClass('fa-sun');
      $('#themeLabel').text('Light Mode');
    } else {
      $('#themeIcon').removeClass('fa-sun').addClass('fa-moon');
      $('#themeLabel').text('Dark Mode');
    }
    localStorage.setItem('aura-theme', theme);
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('aura-theme') || 'light';
  applyTheme(savedTheme);

  $('#themeToggle').on('click', function () {
    const current = $('html').attr('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ============================================================
     SIDEBAR TOGGLE (Mobile)
     ============================================================ */
  function openSidebar() {
    $('#sidebar').addClass('open');
    $('#sidebarOverlay').addClass('active');
    $('body').css('overflow', 'hidden');
  }

  function closeSidebar() {
    $('#sidebar').removeClass('open');
    $('#sidebarOverlay').removeClass('active');
    $('body').css('overflow', '');
  }

  $('#hamburgerBtn').on('click', openSidebar);
  $('#sidebarOverlay').on('click', closeSidebar);

  /* ============================================================
     NEW CHAT
     ============================================================ */
  $('#newChatBtn').on('click', function () {
    if (typingAnimTimeout) clearTimeout(typingAnimTimeout);

    messageCount = 0;
    chatHistory  = [];
    isTyping     = false;

    $('#messagesContainer').empty();
    hideTyping();
    $('#welcomeScreen').fadeIn(250);
    $('#chatInput').val('').trigger('input');

    // Add active class to first history item
    $('.history-item').removeClass('active').first().addClass('active');

    // Close sidebar on mobile after new chat
    if ($(window).width() <= 768) closeSidebar();
  });

  /* ============================================================
     SUGGESTION CARDS — click to send
     ============================================================ */
  $(document).on('click', '.suggestion-card', function () {
    const prompt = $(this).data('prompt');
    if (prompt) {
      $('#chatInput').val(prompt).trigger('input');
      sendMessage();
    }
  });

  /* ============================================================
     HISTORY ITEMS
     ============================================================ */
  $(document).on('click', '.history-item', function () {
    $('.history-item').removeClass('active');
    $(this).addClass('active');
    if ($(window).width() <= 768) closeSidebar();
  });

  /* ============================================================
     EXPORT BUTTON
     ============================================================ */
  $('#exportBtn').on('click', exportChat);

  /* ============================================================
     ATTACH BUTTON (placeholder behaviour)
     ============================================================ */
  $('#attachBtn').on('click', function () {
    alert('File attachment is not supported in this demo version.');
  });

  /* ============================================================
     INPUT EVENT LISTENERS
     ============================================================ */

  // Auto-resize + enable/disable send button
  $('#chatInput').on('input', function () {
    autoResize(this);
    updateSendBtn();
  });

  // Enter to send, Shift+Enter for new line
  $('#chatInput').on('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Send button click
  $('#sendBtn').on('click', sendMessage);

  /* ============================================================
     INITIAL STATE
     ============================================================ */
  $('#chatInput').prop('disabled', false).focus();
  updateSendBtn();

}); // end document.ready
