
import { Send } from "lucide-react";

function ChatInput({
    message,
    setMessage,
    handleSend,
    loading
}) {

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-input-area">

            <textarea
                placeholder="Ask SmartStudy AI anything..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                rows="1"
            />

            <button
                onClick={handleSend}
                disabled={loading || !message.trim()}
                aria-label="Send message"
            >
                <Send size={20} />
            </button>

        </div>
    );
}

export default ChatInput;
