/**
 * To turn the widget back on: set ENABLED = true and uncomment the Prayer Chat line in privacy.html.
 *
 * Prayer Chat widget (https://prayer-chat.com), loaded on every page.
 *
 * Creates the widget's container if the page has none, then loads the
 * widget script and starts it. Shows a short notice in the container if
 * the script cannot load or start (blocked by an ad blocker or a CSP).
 * While ENABLED is false it does nothing: no box, no request to prayer-chat.com.
 */
(function () {
    var ENABLED = false;
    if (!ENABLED) return;

    var embedCode = 'prayer-chat-bot--IC5cA74LtGEMdec2z7J_KPX';
    var baseUrl = 'https://prayer-chat.com';

    function container() {
        return document.getElementById('prayer-chat-chatbot-' + embedCode) ||
            document.querySelector('[data-embed-code="' + embedCode + '"]');
    }

    function showError(message, background, border) {
        var el = container();
        if (!el) return;
        el.innerHTML = '<p style="padding:12px;background:' + background + ';border:1px solid ' + border +
            ';border-radius:8px;font-family:sans-serif;font-size:14px;">' + message + '</p>';
    }

    function start() {
        if (!container()) {
            var div = document.createElement('div');
            div.id = 'prayer-chat-chatbot-' + embedCode;
            div.setAttribute('data-embed-code', embedCode);
            document.body.appendChild(div);
        }

        var script = document.createElement('script');
        script.src = baseUrl + '/js/chatbot-widget.js';
        script.async = true;
        script.onerror = function () {
            showError('Chat could not load. Check browser console (F12) or Content-Security-Policy.', '#fff3cd', '#ffc107');
        };
        script.onload = function () {
            if (typeof PrayerChat !== 'undefined' && PrayerChat.init) {
                PrayerChat.init({ embedCode: embedCode, apiUrl: baseUrl + '/api' });
            } else {
                showError('Chat failed to start. Open console (F12) for details.', '#f8d7da', '#f5c6cb');
            }
        };
        document.head.appendChild(script);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
