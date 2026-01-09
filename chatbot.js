(function() {
    const botStyle = document.createElement('style');
    botStyle.innerHTML = `
        #dmp-bot-container { position: fixed; bottom: 30px; left: 30px; z-index: 1000; font-family: sans-serif; }
        #dmp-bot-bubble { width: 60px; height: 60px; background: #94bd00; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 10px 25px rgba(148,189,0,0.4); transition: transform 0.3s; }
        #dmp-bot-bubble:hover { transform: scale(1.1); }
        #dmp-bot-window { position: absolute; bottom: 80px; left: 0; width: 350px; height: 500px; background: #1e293b; border-radius: 24px; border: 1px border white/10; display: none; flex-direction: column; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
        #dmp-bot-header { background: #94bd00; padding: 20px; font-weight: bold; color: white; display: flex; justify-content: space-between; }
        #dmp-bot-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 12px; }
        .bot-msg { background: #334155; padding: 12px 16px; border-radius: 16px 16px 16px 4px; align-self: flex-start; max-width: 80%; font-size: 14px; }
        .user-msg { background: #94bd00; color: white; padding: 12px 16px; border-radius: 16px 16px 4px 16px; align-self: flex-end; max-width: 80%; font-size: 14px; }
        #dmp-bot-input-area { padding: 15px; background: #0f172a; display: flex; gap: 10px; }
        #dmp-bot-input { flex: 1; background: #1e293b; border: 1px solid white/10; border-radius: 12px; padding: 8px 15px; color: white; outline: none; }
        #dmp-bot-send { background: #94bd00; border: none; padding: 8px 15px; border-radius: 12px; color: white; cursor: pointer; }
    `;
    document.head.appendChild(botStyle);

    const container = document.createElement('div');
    container.id = 'dmp-bot-container';
    container.innerHTML = `
        <div id="dmp-bot-window">
            <div id="dmp-bot-header"><span>DMP Assistant</span><button onclick="toggleBot()">✕</button></div>
            <div id="dmp-bot-messages"></div>
            <div id="dmp-bot-input-area">
                <input type="text" id="dmp-bot-input" placeholder="Hỏi gì đó...">
                <button id="dmp-bot-send">➤</button>
            </div>
        </div>
        <div id="dmp-bot-bubble">
            <svg width="30" height="30" fill="white" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/></svg>
        </div>
    `;
    document.body.appendChild(container);

    const windowEl = document.getElementById('dmp-bot-window');
    const bubble = document.getElementById('dmp-bot-bubble');
    const messages = document.getElementById('dmp-bot-messages');
    const input = document.getElementById('dmp-bot-input');
    const sendBtn = document.getElementById('dmp-bot-send');

    window.toggleBot = () => {
        const isVisible = windowEl.style.display === 'flex';
        windowEl.style.display = isVisible ? 'none' : 'flex';
        if(!isVisible && messages.children.length === 0) {
            addMsg("Hello! Welcome to our website. How can I assist you today?", 'bot');
        }
    };

    bubble.onclick = toggleBot;

    function addMsg(text, type) {
        const m = document.createElement('div');
        m.className = type === 'bot' ? 'bot-msg' : 'user-msg';
        m.innerText = text;
        messages.appendChild(m);
        messages.scrollTop = messages.scrollHeight;
    }

    function handleSend() {
        const val = input.value.trim().toLowerCase();
        if(!val) return;
        addMsg(input.value, 'user');
        input.value = '';

        setTimeout(() => {
            let reply = "Sorry, I'm not sure about that. Please contact +84 766771509 for more details.";
            if(val.includes('học') || val.includes('course')) reply = "We have a special 'Vibe Coding' course where you learn to build apps with AI!";
            else if(val.includes('ai') || val.includes('ứng dụng')) reply = "We offer AI Automation, Vision Processing, and LLM Customization services.";
            else if(val.includes('liên hệ') || val.includes('contact')) reply = "You can email us at dmpaidev@gmail.com or visit 06 Nguyễn Bính, Huế.";
            addMsg(reply, 'bot');
        }, 600);
    }

    sendBtn.onclick = handleSend;
    input.onkeypress = (e) => { if(e.key === 'Enter') handleSend(); };
})();