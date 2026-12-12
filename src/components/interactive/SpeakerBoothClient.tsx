"use client";

import { AlertTriangle, Mic, Play, RotateCcw, Shield, Square } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

const SPEAKING_TOPICS = [
  "Should college attendance policies be replaced with project-based accountability?",
  "One belief you changed your mind about over the last year—and why.",
  "Why soft skills and structured thinking still decide technical leadership.",
  "If you could launch one campus-wide initiative in 30 days, what problem would it solve?",
  "Is remote work helping or hurting early-career mentorship?",
  "How to turn stage anxiety into structured focus in the first 10 seconds.",
  "Why cross-disciplinary friendships make better startup teams than single-major groups.",
];

const FILLER_WORDS = ["um", "uh", "like", "basically", "actually", "literally", "you know", "so"];

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function SpeakerBoothClient() {
  const [status, setStatus] = useState<"idle" | "recording" | "completed">("idle");
  const [topic, setTopic] = useState<string>(SPEAKING_TOPICS[0]);
  const [secondsLeft, setSecondsLeft] = useState<number>(30);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [transcript, setTranscript] = useState<string>("");
  const [manualTranscript, setManualTranscript] = useState<string>("");
  const [micError, setMicError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const speechSupported = useSyncExternalStore(
    () => () => {},
    () => {
      const w = window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionInstance;
        webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
      };
      return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
    },
    () => false
  );

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timerRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const elapsedRef = useRef<number>(0);

  const cleanupMedia = useCallback(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupMedia();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [cleanupMedia, audioUrl]);

  const stopChallenge = useCallback(() => {
    cleanupMedia();
    setElapsedSeconds(Math.max(elapsedRef.current, 1));
    setStatus("completed");
  }, [cleanupMedia]);

  const drawWaveform = useCallback((analyser: AnalyserNode) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      analyser.getByteTimeDomainData(dataArray);
      ctx.fillStyle = "#0B1020";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#39D5FF";
      ctx.beginPath();

      const sliceWidth = canvas.width / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * canvas.height) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }

      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();
  }, []);

  const startChallenge = async () => {
    setMicError(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }

    const randomTopic = SPEAKING_TOPICS[Math.floor(Math.random() * SPEAKING_TOPICS.length)];
    setTopic(randomTopic);
    setTranscript("");
    setManualTranscript("");
    setSecondsLeft(30);
    setElapsedSeconds(0);
    elapsedRef.current = 0;
    chunksRef.current = [];

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setMicError(
          "Microphone capture is unavailable in this browser context. You can still run the 30-second countdown and enter your speech transcript manually for diagnostics."
        );
      } else {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        // Web Audio waveform
        const AudioContextCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioContextCtor) {
          const audioCtx = new AudioContextCtor();
          audioCtxRef.current = audioCtx;
          const source = audioCtx.createMediaStreamSource(stream);
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 1024;
          source.connect(analyser);
          drawWaveform(analyser);
        }

        // Local-only MediaRecorder
        if (typeof MediaRecorder !== "undefined") {
          const recorder = new MediaRecorder(stream);
          mediaRecorderRef.current = recorder;
          recorder.ondataavailable = (e) => {
            if (e.data.size > 0) chunksRef.current.push(e.data);
          };
          recorder.onstop = () => {
            if (chunksRef.current.length > 0) {
              const blob = new Blob(chunksRef.current, { type: "audio/webm" });
              setAudioUrl(URL.createObjectURL(blob));
            }
          };
          recorder.start();
        }
      }
    } catch {
      setMicError(
        "Microphone permission was declined or unavailable. You can still practice with the 30-second timer and paste or type your transcript afterward."
      );
    }

    // Speech Recognition when supported
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechCtor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (SpeechCtor) {
      try {
        const recognition = new SpeechCtor();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-IN";
        recognition.onresult = (event) => {
          let combined = "";
          for (let i = 0; i < event.results.length; i++) {
            combined += `${event.results[i][0].transcript} `;
          }
          setTranscript(combined.trim());
        };
        recognition.onerror = () => {
          // Non-fatal; manual fallback remains available
        };
        recognition.start();
        recognitionRef.current = recognition;
      } catch {
        // Fallback silently to manual transcript input
      }
    }

    setStatus("recording");
    timerRef.current = window.setInterval(() => {
      elapsedRef.current += 1;
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          stopChallenge();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resetBooth = () => {
    cleanupMedia();
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
    setStatus("idle");
    setSecondsLeft(30);
    setElapsedSeconds(0);
    setTranscript("");
    setManualTranscript("");
    setMicError(null);
  };

  const effectiveTranscript = (transcript || manualTranscript).trim();

  const diagnostics = useMemo(() => {
    const words = effectiveTranscript ? effectiveTranscript.split(/\s+/).filter(Boolean) : [];
    const duration = Math.max(elapsedSeconds || 30 - secondsLeft, 1);
    const wpm = words.length > 0 ? Math.round((words.length / duration) * 60) : 0;

    const lower = effectiveTranscript.toLowerCase();
    let fillerCount = 0;
    const foundFillers: Record<string, number> = {};
    for (const filler of FILLER_WORDS) {
      const regex = new RegExp(`\\b${filler}\\b`, "gi");
      const matches = lower.match(regex);
      if (matches && matches.length > 0) {
        fillerCount += matches.length;
        foundFillers[filler] = matches.length;
      }
    }

    let fluencyIndicator = "Awaiting Speech Input";
    if (words.length >= 10) {
      const fillerRatio = fillerCount / words.length;
      if (wpm >= 110 && wpm <= 165 && fillerRatio <= 0.05) {
        fluencyIndicator = "Steady & Clear Pace";
      } else if (wpm > 165) {
        fluencyIndicator = "Fast Delivery — Pause Between Points";
      } else if (fillerRatio > 0.05) {
        fluencyIndicator = "Moderate — Replace Fillers With Silent Pauses";
      } else {
        fluencyIndicator = "Deliberate — Aim for 115–150 WPM";
      }
    }

    return {
      wordCount: words.length,
      duration,
      wpm,
      fillerCount,
      foundFillers,
      fluencyIndicator,
    };
  }, [effectiveTranscript, elapsedSeconds, secondsLeft]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Privacy & Accuracy Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-cyan/30 bg-indigo/90 p-4 text-xs text-soft-white sm:text-sm">
        <Shield className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
        <p className="text-muted-grey">
          <strong className="text-soft-white">Local-Only Audio Privacy:</strong> Recordings stay
          strictly inside your browser tab and are never uploaded or stored on any server. Metrics
          are indicative practice feedback—not scientifically validated clinical assessments.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Booth Stage */}
        <div className="rounded-3xl border border-white/15 bg-navy p-6 text-soft-white shadow-xl sm:p-8 lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-cyan">
              <span
                className={`h-2 w-2 rounded-full ${
                  status === "recording" ? "bg-rose-500 animate-pulse" : "bg-cyan"
                }`}
              />
              {status === "idle"
                ? "Booth Ready"
                : status === "recording"
                ? "Recording Live"
                : "Session Completed"}
            </span>

            <span className="font-mono text-2xl font-extrabold text-soft-white" aria-live="polite">
              {secondsLeft}s
            </span>
          </div>

          <div className="rounded-2xl border border-white/12 bg-indigo/75 p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-cyan">
              Impromptu Speaking Prompt
            </p>
            <h2 className="mt-2 text-lg font-bold leading-snug text-soft-white sm:text-xl">
              {topic}
            </h2>
          </div>

          {/* Live Waveform Canvas */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy">
            <canvas
              ref={canvasRef}
              width={640}
              height={120}
              aria-label="Live microphone audio waveform visualizer"
              className="block h-28 w-full"
            />
          </div>

          {micError && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>{micError}</p>
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {status !== "recording" ? (
              <button
                type="button"
                onClick={startChallenge}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet px-6 py-3 text-sm font-semibold text-soft-white transition hover:bg-violet-deep"
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
                {status === "idle" ? "Start 30s Challenge" : "New Topic & Restart"}
              </button>
            ) : (
              <button
                type="button"
                onClick={stopChallenge}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-rose-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
              >
                <Square className="h-4 w-4" aria-hidden="true" />
                Stop Recording
              </button>
            )}

            {status !== "idle" && (
              <button
                type="button"
                onClick={resetBooth}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-xs font-semibold text-soft-white hover:border-cyan"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>

          {/* Local Audio Playback */}
          {audioUrl && (
            <div className="rounded-2xl border border-white/10 bg-indigo/60 p-4">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-cyan">
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Local Recording Playback (Browser-Only)
              </p>
              <audio controls src={audioUrl} className="w-full" />
            </div>
          )}
        </div>

        {/* Right: Transcript & Diagnostic Summary */}
        <div className="rounded-3xl border border-ink-dark/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5 space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-ink-dark">Practice Diagnostic Summary</h2>
            <p className="mt-1 text-xs text-ink-body">
              {speechSupported
                ? "Browser speech recognition is supported; you can also edit or paste text below."
                : "Automatic speech-to-text is unavailable in this browser—type or paste your spoken response below to compute WPM and filler words."}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-soft-white p-4">
              <dt className="text-xs font-medium text-ink-body">Duration</dt>
              <dd className="mt-1 font-mono text-2xl font-bold text-ink-dark">
                {status === "idle" ? "--" : `${diagnostics.duration}s`}
              </dd>
            </div>
            <div className="rounded-2xl bg-soft-white p-4">
              <dt className="text-xs font-medium text-ink-body">Approx. Pace</dt>
              <dd className="mt-1 font-mono text-2xl font-bold text-ink-dark">
                {diagnostics.wpm > 0 ? `${diagnostics.wpm} WPM` : "--"}
              </dd>
            </div>
            <div className="rounded-2xl bg-soft-white p-4">
              <dt className="text-xs font-medium text-ink-body">Filler Words</dt>
              <dd className="mt-1 font-mono text-2xl font-bold text-ink-dark">
                {effectiveTranscript ? diagnostics.fillerCount : "--"}
              </dd>
            </div>
            <div className="rounded-2xl bg-soft-white p-4">
              <dt className="text-xs font-medium text-ink-body">Word Count</dt>
              <dd className="mt-1 font-mono text-2xl font-bold text-ink-dark">
                {effectiveTranscript ? diagnostics.wordCount : "--"}
              </dd>
            </div>
          </dl>

          <div className="rounded-2xl border border-violet/20 bg-violet/5 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-violet-deep">
              Indicative Fluency Signal
            </p>
            <p className="mt-1 text-sm font-bold text-ink-dark">{diagnostics.fluencyIndicator}</p>
            {Object.keys(diagnostics.foundFillers).length > 0 && (
              <p className="mt-1.5 text-xs text-ink-body">
                Detected fillers:{" "}
                {Object.entries(diagnostics.foundFillers)
                  .map(([word, count]) => `"${word}" (${count})`)
                  .join(", ")}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booth-transcript-input"
              className="block text-xs font-bold uppercase tracking-wider text-ink-dark"
            >
              Speech Transcript (Live or Manual Fallback)
            </label>
            <textarea
              id="booth-transcript-input"
              rows={5}
              value={transcript || manualTranscript}
              onChange={(e) => {
                setTranscript("");
                setManualTranscript(e.target.value);
              }}
              placeholder="Live speech transcript appears here when supported, or type/paste your 30-second delivery to inspect WPM and filler indicators..."
              className="mt-2 w-full rounded-xl border border-ink-dark/15 bg-soft-white p-3.5 text-sm text-ink-dark placeholder:text-ink-body/55 focus:border-violet focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
