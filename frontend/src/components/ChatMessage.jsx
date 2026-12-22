
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Copy, Check } from "lucide-react";

import "highlight.js/styles/github-dark.css";

// Convert code content into plain text
function getText(node) {
    if (typeof node === "string") {
        return node;
    }

    if (typeof node === "number") {
        return String(node);
    }

    if (Array.isArray(node)) {
        return node.map(getText).join("");
    }

    if (node?.props?.children !== undefined) {
        return getText(node.props.children);
    }

    return "";
}

// Code Block with Copy Button
function CodeBlock({ children }) {
    const [copied, setCopied] = useState(false);

    const codeElement = Array.isArray(children)
        ? children.find((child) => child?.type === "code")
        : children;

    const className = codeElement?.props?.className || "";

    const language =
        className.match(/language-(\w+)/)?.[1] || "code";

    const codeText = getText(
        codeElement?.props?.children ?? children
    );

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(codeText);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch (error) {
            console.error("Code copy failed:", error);
        }
    };

    return (
        <div className="chat-code-block">

            <div className="chat-code-header">
                <span>{language}</span>

                <button
                    onClick={handleCopy}
                    type="button"
                >
                    {copied ? (
                        <Check size={15} />
                    ) : (
                        <Copy size={15} />
                    )}

                    {copied ? "Copied" : "Copy"}
                </button>
            </div>

            <pre>
                <code className={className}>
                    {codeElement?.props?.children}
                </code>
            </pre>

        </div>
    );
}

// Main Chat Message Component
function ChatMessage({ message }) {

    return (
        <div className={`message ${message.role}`}>

            <div className="message-avatar">
                {message.role === "user" ? "👤" : "🤖"}
            </div>

            <div className="message-content">

                <span className="message-name">
                    {message.role === "user"
                        ? "You"
                        : "SmartStudy AI"}
                </span>

                <div className="message-markdown">

                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeHighlight]}
                        components={{
                            pre: ({ children }) => (
                                <CodeBlock>
                                    {children}
                                </CodeBlock>
                            )
                        }}
                    >
                        {message.text || ""}
                    </ReactMarkdown>
                </div>
            </div>
        </div>
    );
}

export default ChatMessage;