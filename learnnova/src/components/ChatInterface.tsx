"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import styles from "./ChatInterface.module.css";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "नमस्कार! मी Learnnova AI आहे. अभ्यास नियोजन, झोप सुधारणा, किंवा प्रेरणा याबद्दल काहीही विचारा.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!input.trim()) {
      return;
    }

    const userMessage: ChatMessage = { role: "user", content: input.trim() };
    setMessages((prev) => {
      const next = [...prev, userMessage];
      setTimeout(scrollToBottom, 60);
      return next;
    });
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((message) => ({
            role: message.role,
            content: message.content,
          })),
        }),
      });
      const data: { reply?: string; error?: string } = await response.json();

      if (!response.ok || !data.reply) {
        throw new Error(data.error ?? "AI प्रतिसाद उपलब्ध नाही.");
      }

      setMessages((prev) => {
        const nextMessage: ChatMessage = {
          role: "assistant",
          content: data.reply ?? "",
        };
        const next = [...prev, nextMessage];
        setTimeout(scrollToBottom, 60);
        return next;
      });
    } catch (error: unknown) {
      const fallback =
        error instanceof Error ? error.message : "नेटवर्क समस्येमुळे प्रतिसाद मिळाला नाही.";
      setMessages((prev) => {
        const nextMessage: ChatMessage = {
          role: "assistant",
          content: `काही अडचण आली आहे: ${fallback}`,
        };
        const next = [...prev, nextMessage];
        setTimeout(scrollToBottom, 60);
        return next;
      });
    } finally {
      setIsLoading(false);
      setTimeout(scrollToBottom, 120);
    }
  };

  const placeholder = useMemo(
    () =>
      "उदा. 'आजच्या अभ्यासाचा वेळापत्रक बनव', 'फोकस वाढवण्यासाठी टिप्स सांग', 'झोप सुधारण्यासाठी काय करू?'",
    [],
  );

  return (
    <section className={styles.wrapper}>
      <div className={styles.messages}>
        {messages.length === 0 ? (
          <p className={styles.emptyState}>येथे संवाद दिसेल.</p>
        ) : (
          messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`${styles.message} ${
                message.role === "assistant" ? styles.assistant : styles.user
              }`}
            >
              {message.content}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <textarea
          className={styles.input}
          placeholder={placeholder}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          disabled={isLoading}
        />
        <div className={styles.actions}>
          <span className={styles.hint}>
            Learnnova तुमच्या सवयी, अभ्यास आणि झोपेच्या माहितीसोबत संदेश समजून घेतो.
          </span>
          <button className={styles.button} type="submit" disabled={isLoading}>
            {isLoading ? "प्रक्रिया सुरू..." : "प्रेषित करा"}
          </button>
        </div>
      </form>
    </section>
  );
}
