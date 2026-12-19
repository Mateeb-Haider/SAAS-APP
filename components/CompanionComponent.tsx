"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn, configureAssistant, getSubjectColor } from "@/lib/utils";
import { vapi } from "@/lib/vapi.sdk";
import Image from "next/image";
import Lottie, { LottieRefCurrentProps } from "lottie-react";
import soundwaves from "@/constants/soundwaves.json";
import { addToSessionHistory } from "@/lib/actions/companion.actions";
import { Check, Copy, Download, Mic, MicOff, PhoneOff, Play, RotateCcw } from "lucide-react";

enum CallStatus {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  at: Date;
}

const formatClock = (totalSeconds: number) =>
  `${String(Math.floor(totalSeconds / 60)).padStart(2, "0")}:${String(totalSeconds % 60).padStart(2, "0")}`;

const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "lesson";

const CompanionComponent = ({
  companionId,
  subject,
  topic,
  name,
  userName,
  userImage,
  style,
  voice,
}: CompanionComponentProps) => {
  const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [partial, setPartial] = useState<{ role: "user" | "assistant"; content: string } | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);
  const downloadRef = useRef<HTMLDivElement>(null);

  const tutorName = name.trim().replace(/[.,]+$/, "");
  const subjectColor = getSubjectColor(subject) ?? "#E7DBFF";

  useEffect(() => {
    if (isSpeaking) lottieRef.current?.play();
    else lottieRef.current?.stop();
  }, [isSpeaking]);

  useEffect(() => {
    const onCallStart = () => {
      setCallStatus(CallStatus.ACTIVE);
      setSeconds(0);
    };

    const onCallEnd = () => {
      setCallStatus(CallStatus.FINISHED);
      setIsSpeaking(false);
      setPartial(null);
      addToSessionHistory(companionId);
    };

    const onMessage = (message: Message) => {
      if (message.type !== "transcript") return;
      const role = message.role === "user" ? "user" : "assistant";
      if (message.transcriptType === "final") {
        setPartial(null);
        setMessages((prev) => [...prev, { role, content: message.transcript, at: new Date() }]);
      } else {
        setPartial({ role, content: message.transcript });
      }
    };

    const onSpeechStart = () => setIsSpeaking(true);
    const onSpeechEnd = () => setIsSpeaking(false);
    const onError = (error: Error) => console.log("Error", error);

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("message", onMessage);
    vapi.on("error", onError);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("message", onMessage);
      vapi.off("error", onError);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
    };
  }, [companionId]);

  // Session clock while a call is live.
  useEffect(() => {
    if (callStatus !== CallStatus.ACTIVE) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [callStatus]);

  // Keep the newest message in view unless the learner has scrolled up to read.
  useEffect(() => {
    const node = scrollRef.current;
    if (node && stickToBottom.current) node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages, partial]);

  useEffect(() => {
    if (!downloadOpen) return;
    const close = (e: MouseEvent) => {
      if (!downloadRef.current?.contains(e.target as Node)) setDownloadOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [downloadOpen]);

  const handleScroll = () => {
    const node = scrollRef.current;
    if (!node) return;
    stickToBottom.current = node.scrollHeight - node.scrollTop - node.clientHeight < 80;
  };

  const toggleMicrophone = () => {
    const muted = vapi.isMuted();
    vapi.setMuted(!muted);
    setIsMuted(!muted);
  };

  const handleCall = async () => {
    setCallStatus(CallStatus.CONNECTING);
    setMessages([]);
    setPartial(null);
    setIsMuted(false);

    const assistantOverrides = {
      variableValues: { subject, topic, style },
      clientMessages: ["transcript"],
      serverMessages: [],
    };

    // @ts-expect-error Vapi's override typings don't include our variable values
    vapi.start(configureAssistant(voice, style), assistantOverrides);
  };

  const handleDisconnect = () => {
    setCallStatus(CallStatus.FINISHED);
    vapi.stop();
  };

  const buildTranscript = useCallback(
    (format: "txt" | "md") => {
      const date = (messages[0]?.at ?? new Date()).toLocaleString();
      const speaker = (m: ChatMessage) => (m.role === "assistant" ? `${tutorName} (Tutor)` : `${userName} (You)`);

      if (format === "md") {
        const lines = messages.map(
          (m) => `**${speaker(m)}** · _${formatTime(m.at)}_\n\n${m.content}\n`
        );
        return [
          `# Lesson transcript: ${tutorName}`,
          "",
          `- **Subject:** ${subject}`,
          `- **Topic:** ${topic}`,
          `- **Date:** ${date}`,
          `- **Session length:** ${formatClock(seconds)}`,
          "",
          "---",
          "",
          ...lines,
        ].join("\n");
      }

      const lines = messages.map((m) => `[${formatTime(m.at)}] ${speaker(m)}:\n${m.content}\n`);
      return [
        "EduVoice lesson transcript",
        `Companion: ${tutorName} (${subject})`,
        `Topic: ${topic}`,
        `Date: ${date}`,
        `Session length: ${formatClock(seconds)}`,
        "----------------------------------------",
        "",
        ...lines,
      ].join("\n");
    },
    [messages, seconds, subject, topic, tutorName, userName]
  );

  const downloadTranscript = (format: "txt" | "md") => {
    const blob = new Blob([buildTranscript(format)], {
      type: format === "md" ? "text/markdown;charset=utf-8" : "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const day = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `eduvoice-${slugify(tutorName)}-${day}.${format}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloadOpen(false);
  };

  const copyTranscript = async () => {
    try {
      await navigator.clipboard.writeText(buildTranscript("txt"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; the download still works.
    }
  };

  const isLive = callStatus === CallStatus.ACTIVE;
  const statusLabel = {
    [CallStatus.INACTIVE]: "Ready to start",
    [CallStatus.CONNECTING]: "Connecting…",
    [CallStatus.ACTIVE]: isSpeaking ? `${tutorName} is speaking` : "Listening to you",
    [CallStatus.FINISHED]: "Session ended",
  }[callStatus];

  const hasTranscript = messages.length > 0;

  return (
    <section className="ss-grid">
      {/* Left: tutor stage, learner and controls */}
      <div className="ss-left">
        <article
          className={cn("ss-stage", isLive && "is-live", isSpeaking && "is-speaking")}
          style={{ "--subject": subjectColor } as React.CSSProperties}
        >
          <div className={cn("ss-status", `is-${callStatus.toLowerCase()}`)}>
            <span className="ss-status-dot" />
            {statusLabel}
            {(isLive || callStatus === CallStatus.FINISHED) && (
              <span className="ss-status-time">{formatClock(seconds)}</span>
            )}
          </div>

          <div className="ss-avatar-wrap">
            <span className="ss-ring ss-ring-1" aria-hidden="true" />
            <span className="ss-ring ss-ring-2" aria-hidden="true" />
            <div className="ss-avatar">
              <div
                className={cn(
                  "ss-avatar-layer",
                  isLive ? "opacity-0" : "opacity-100",
                  callStatus === CallStatus.CONNECTING && "animate-pulse"
                )}
              >
                <Image src={`/icons/${subject}.svg`} alt={subject} width={120} height={120} className="ss-avatar-icon" />
              </div>
              <div className={cn("ss-avatar-layer", isLive ? "opacity-100" : "opacity-0")}>
                <Lottie lottieRef={lottieRef} animationData={soundwaves} autoplay={false} className="ss-lottie" />
              </div>
            </div>
          </div>

          <div className="ss-stage-foot">
            <p className="ss-stage-name">{tutorName}</p>
            <p className="ss-stage-role">Your {subject} tutor</p>
          </div>
        </article>

        <div className="ss-controls">
          <div className="ss-learner">
            <UserAvatar src={userImage} name={userName} size={52} className="ss-learner-img" />
            <div className="min-w-0">
              <p className="ss-learner-name">{userName}</p>
              <p className="ss-learner-sub">{isLive ? (isMuted ? "Microphone muted" : "Microphone on") : "Learner"}</p>
            </div>
          </div>

          <div className="ss-buttons">
            <button
              type="button"
              className={cn("ss-btn ss-btn-mic", isMuted && "is-muted")}
              onClick={toggleMicrophone}
              disabled={!isLive}
              aria-pressed={isMuted}
              aria-label={isMuted ? "Turn on microphone" : "Turn off microphone"}
            >
              {isMuted ? <MicOff size={18} /> : <Mic size={18} />}
              <span className="max-sm:hidden">{isMuted ? "Unmute" : "Mute"}</span>
            </button>

            <button
              type="button"
              className={cn(
                "ss-btn ss-btn-main",
                isLive && "is-end",
                callStatus === CallStatus.CONNECTING && "animate-pulse"
              )}
              onClick={isLive ? handleDisconnect : handleCall}
              disabled={callStatus === CallStatus.CONNECTING}
            >
              {isLive ? (
                <>
                  <PhoneOff size={18} /> End session
                </>
              ) : callStatus === CallStatus.CONNECTING ? (
                "Connecting…"
              ) : callStatus === CallStatus.FINISHED ? (
                <>
                  <RotateCcw size={18} /> Start again
                </>
              ) : (
                <>
                  <Play size={18} /> Start session
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right: live chat transcript */}
      <article className="ss-chat">
        <header className="ss-chat-head">
          <div>
            <h2 className="ss-chat-title">Live transcript</h2>
            <p className="ss-chat-sub">
              {hasTranscript ? `${messages.length} message${messages.length === 1 ? "" : "s"}` : "Your conversation appears here"}
            </p>
          </div>
          <div className="ss-chat-actions">
            <button
              type="button"
              className="ss-icon-btn"
              onClick={copyTranscript}
              disabled={!hasTranscript}
              aria-label="Copy transcript"
              title="Copy transcript"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <div ref={downloadRef} className="relative">
              <button
                type="button"
                className="ss-download"
                onClick={() => setDownloadOpen((o) => !o)}
                disabled={!hasTranscript}
                aria-haspopup="menu"
                aria-expanded={downloadOpen}
              >
                <Download size={16} /> Download
              </button>
              {downloadOpen && (
                <div role="menu" className="ss-menu">
                  <button type="button" role="menuitem" onClick={() => downloadTranscript("txt")}>
                    Text file <span>.txt</span>
                  </button>
                  <button type="button" role="menuitem" onClick={() => downloadTranscript("md")}>
                    Markdown <span>.md</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div ref={scrollRef} className="ss-chat-body no-scrollbar" onScroll={handleScroll} aria-live="polite">
          {!hasTranscript && !partial ? (
            <div className="ss-empty">
              <div className="ss-empty-icon" style={{ backgroundColor: subjectColor }}>
                <Image src={`/icons/${subject}.svg`} alt="" width={28} height={28} />
              </div>
              <p className="ss-empty-title">
                {callStatus === CallStatus.FINISHED ? "No transcript for this session" : "Start the session and say hello"}
              </p>
              <p className="ss-empty-sub">
                {tutorName} will greet you and introduce <strong>{topic}</strong>. Everything you both say is
                written here, and you can download it after the lesson.
              </p>
            </div>
          ) : (
            <>
              {messages.map((m, i) => (
                <ChatBubble
                  key={i}
                  message={m}
                  tutorName={tutorName}
                  userName={userName}
                  userImage={userImage}
                  subject={subject}
                  subjectColor={subjectColor}
                />
              ))}
              {partial && (
                <ChatBubble
                  message={{ ...partial, at: new Date() }}
                  tutorName={tutorName}
                  userName={userName}
                  userImage={userImage}
                  subject={subject}
                  subjectColor={subjectColor}
                  pending
                />
              )}
              {isLive && isSpeaking && !partial && (
                <div className="ss-typing" aria-label={`${tutorName} is speaking`}>
                  <span /> <span /> <span />
                </div>
              )}
            </>
          )}
        </div>
      </article>
    </section>
  );
};

// The learner photo comes from Clerk (img.clerk.com). Loading it straight in the
// browser (unoptimized) avoids depending on the server-side image optimizer,
// and an initial letter is shown if the photo can't load at all.
const UserAvatar = ({ src, name, size, className, decorative }: {
  src?: string; name: string; size: number; className?: string; decorative?: boolean;
}) => {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <span
        className={cn("ss-avatar-fallback", className)}
        style={{ width: size, height: size, fontSize: Math.round(size * 0.42) }}
        aria-hidden={decorative || undefined}
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : name}
      >
        {(name.trim()[0] ?? "?").toUpperCase()}
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt={decorative ? "" : name}
      width={size}
      height={size}
      unoptimized
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface ChatBubbleProps {
  message: ChatMessage;
  tutorName: string;
  userName: string;
  userImage: string;
  subject: string;
  subjectColor: string;
  pending?: boolean;
}

const ChatBubble = ({ message, tutorName, userName, userImage, subject, subjectColor, pending }: ChatBubbleProps) => {
  const isTutor = message.role === "assistant";
  return (
    <div className={cn("ss-msg", isTutor ? "is-tutor" : "is-user", pending && "is-pending")}>
      <div className="ss-msg-avatar" style={isTutor ? { backgroundColor: subjectColor } : undefined}>
        {isTutor ? (
          <Image src={`/icons/${subject}.svg`} alt="" width={16} height={16} />
        ) : (
          <UserAvatar src={userImage} name={userName} size={32} decorative className="size-8 rounded-full object-cover" />
        )}
      </div>
      <div className="ss-msg-main">
        <p className="ss-msg-meta">
          <span className="ss-msg-name">{isTutor ? tutorName : "You"}</span>
          <span className="ss-msg-tag">{isTutor ? "Tutor" : userName}</span>
          {!pending && <time className="ss-msg-time">{formatTime(message.at)}</time>}
        </p>
        <p className="ss-msg-bubble">{message.content}</p>
      </div>
    </div>
  );
};

export default CompanionComponent;
