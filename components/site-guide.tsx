"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { getGuideErrorMessage, parseGuideStream, safeGuideLinks } from "@/lib/guide/client";

type Message = {
  id: number;
  role: "user" | "assistant";
  text: string;
  pending?: boolean;
  retry?: boolean;
};

type ContextMessage = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "What does Teregon Labs build?",
  "What is Teregon Aqua?",
  "How do I start a project?",
];

function renderAnswer(text: string, streaming = false) {
  return safeGuideLinks(text).map((part, index) =>
    part.href ? (
      <a
        href={part.href}
        key={`${part.href}-${index}`}
        target={part.href.startsWith("https://") ? "_blank" : undefined}
        rel={part.href.startsWith("https://") ? "noopener noreferrer" : undefined}
      >
        {part.text}
      </a>
    ) : (
      <span key={`text-${index}`}>
        {streaming ? part.text.split(/(\s+)/).map((word, i) =>
          i % 2 ? word : <span className="guide-word" key={i}>{word}</span>
        ) : part.text}
      </span>
    ),
  );
}

export function GuideWidget() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const followRef = useRef(true);
  const controllerRef = useRef<AbortController | null>(null);
  const contextRef = useRef<ContextMessage[]>([]);
  const messageIdRef = useRef(0);

  useEffect(() => {
    const log = logRef.current;
    if (log && followRef.current) log.scrollTop = log.scrollHeight;
  }, [messages]);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const updateMessage = useCallback((id: number, patch: Partial<Message>) => {
    setMessages((current) => current.map((message) => message.id === id ? { ...message, ...patch } : message));
  }, []);

  const ask = useCallback(async (rawQuestion: string) => {
    const question = rawQuestion.trim().slice(0, 1200);
    if (!question || controllerRef.current) return;

    followRef.current = true;
    setDraft("");
    const userMessage: ContextMessage = { role: "user", content: question };
    const userId = ++messageIdRef.current;
    const answerId = ++messageIdRef.current;
    setMessages((current) => [
      ...current,
      { id: userId, role: "user", text: question },
      { id: answerId, role: "assistant", text: "", pending: true },
    ]);
    setAnnouncement("Question sent. TeregonAI is preparing an answer.");
    setBusy(true);

    const controller = new AbortController();
    controllerRef.current = controller;
    try {
      const messagesToSend = [...contextRef.current, userMessage].slice(-8);
      const response = await fetch("/api/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
        body: JSON.stringify({ messages: messagesToSend }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let payload: { error?: string } = {};
        try { payload = await response.json(); } catch { /* show the safe fallback */ }
        updateMessage(answerId, { text: getGuideErrorMessage(payload.error, response.headers.get("Retry-After") || undefined), pending: false, retry: true });
        setDraft(question);
        setAnnouncement("The answer could not be completed. Your question is still in the input so you can retry.");
        return;
      }
      if (!response.body) {
        updateMessage(answerId, { text: getGuideErrorMessage("unavailable"), pending: false, retry: true });
        setDraft(question);
        return;
      }

      let responseText = "";
      await parseGuideStream(response.body, {
        signal: controller.signal,
        onDelta: (_delta, accumulated) => {
          responseText = accumulated;
          updateMessage(answerId, { text: accumulated, pending: true });
        },
      });

      if (!responseText.trim()) {
        updateMessage(answerId, {
          text: "I could not find a grounded answer in the published site information. Try a more specific question or contact the team.",
          pending: false,
        });
        setDraft(question);
        setAnnouncement("No grounded answer was available. Your question is still in the input.");
        return;
      }

      updateMessage(answerId, { text: responseText, pending: false });
      const nextContext: ContextMessage[] = [
        ...contextRef.current,
        userMessage,
        { role: "assistant", content: responseText },
      ];
      contextRef.current = nextContext.slice(-8);
      setDraft("");
      setAnnouncement("Answer received.");
    } catch (error) {
      const aborted = (error as Error)?.name === "AbortError";
      updateMessage(answerId, {
        text: aborted
          ? "Response stopped. Your question is still in the input; submit it again when you are ready."
          : getGuideErrorMessage((error as Error & { code?: string })?.code),
        pending: false,
        retry: !aborted,
      });
      setDraft(question);
      setAnnouncement(aborted ? "Response stopped. Your question is still available to retry." : "The answer could not be completed. Your question is still in the input.");
    } finally {
      if (controllerRef.current === controller) controllerRef.current = null;
      setBusy(false);
    }
  }, [updateMessage]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (controllerRef.current) {
      controllerRef.current.abort();
      return;
    }
    void ask(draft);
  };

  const openGuide = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const returnFocus = () => {
    controllerRef.current?.abort();
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const closeFromBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) dialogRef.current?.close();
  };

  const runPrompt = (question: string) => {
    inputRef.current?.focus();
    void ask(question);
  };

  return (
    <div className="guide-widget">
      <button
        className="guide-trigger"
        id="guide-open"
        type="button"
        aria-label="Open TeregonAI"
        aria-controls="teregon-guide"
        aria-expanded={open}
        onClick={openGuide}
        ref={triggerRef}
      >
        <svg className="guide-trigger-leaf" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      </button>

      <dialog
        className="guide-dialog"
        id="teregon-guide"
        aria-labelledby="teregon-guide-title"
        aria-modal="true"
        onClick={closeFromBackdrop}
        onCancel={returnFocus}
        onClose={returnFocus}
        ref={dialogRef}
      >
        <div className="guide-panel">
          <header className="guide-header">
            <div>
              <h2 id="teregon-guide-title">TeregonAI</h2>
              <p className="guide-kicker">AI assistant</p>
            </div>
            <button className="guide-close" type="button" aria-label="Close TeregonAI" onClick={() => dialogRef.current?.close()}>
              <span aria-hidden="true">×</span>
            </button>
          </header>

          <div className="guide-messages" id="guide-messages" role="log" aria-live="polite"
            aria-busy={busy} aria-relevant="additions text" ref={logRef}
            onScroll={({ currentTarget: log }) => {
              followRef.current = log.scrollHeight - log.scrollTop - log.clientHeight < 32;
            }}>
            {messages.length === 0 && (
              <div className="guide-welcome">
                <h3>What are you working through?</h3>
                <p>Ask about our work, Teregon Aqua, or a project you have in mind.</p>
                <div className="guide-prompts" role="group" aria-label="Suggested questions">
                  {STARTERS.map(question => (
                    <button className="guide-prompt" type="button" key={question} onClick={() => runPrompt(question)}>
                      {question}<span aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((message, index) => (
              <div className={`guide-message guide-message-${message.role}`} data-role={message.role} key={message.id}>
                <span className="sr-only">{message.role === "user" ? "You" : "TeregonAI"}</span>
                {message.pending && !message.text ? (
                  <span className="guide-thinking" role="status" aria-label="TeregonAI is thinking">
                    <i /><i /><i />
                  </span>
                ) : (
                  <>
                    {renderAnswer(message.text, message.pending)}
                    {message.retry && <button className="guide-retry" type="button" disabled={busy}
                      onClick={() => void ask(messages[index - 1].text)}>Try again ↗</button>}
                  </>
                )}
              </div>
            ))}
          </div>

          <form className="guide-composer" id="guide-form" onSubmit={submit} aria-busy={busy}>
            <label htmlFor="guide-input">Ask about Teregon</label>
            <div className="guide-composer-row">
              <input
                autoComplete="off"
                id="guide-input"
                maxLength={1200}
                name="question"
                onChange={(event) => setDraft(event.target.value)}
                placeholder={busy ? "Waiting for a reply…" : "Message TeregonAI"}
                readOnly={busy}
                ref={inputRef}
                required={!busy}
                value={draft}
              />
              <button className="guide-submit" type="submit" disabled={!busy && !draft.trim()}>
                <span className="sr-only">{busy ? "Stop response" : "Send question"}</span>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
                  {busy ? <rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor" /> :
                    <path d="M12 20V4m-7 7 7-7 7 7" stroke="currentColor" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
                </svg>
              </button>
            </div>
            <span className="guide-status" role="status" aria-live="polite">{announcement}</span>
          </form>

          <p className="guide-disclosure" id="guide-disclosure">
            Your question and recent context go to OpenRouter to generate answers. Teregon does not store chat history. {" "}
            <a href="https://openrouter.ai/privacy" target="_blank" rel="noopener noreferrer">OpenRouter privacy</a>.
          </p>
        </div>
      </dialog>
    </div>
  );
}
