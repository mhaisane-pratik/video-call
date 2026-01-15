import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PreJoin() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();

  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    requestPermissions();
    return () => stopStream();
  }, []);

  const requestPermissions = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      setStream(mediaStream);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch {
      setError("Camera or microphone permission denied");
    }
  };

  const stopStream = () => {
    stream?.getTracks().forEach(track => track.stop());
  };

  const toggleCamera = () => {
    stream?.getVideoTracks().forEach(track => {
      track.enabled = !cameraOn;
    });
    setCameraOn(!cameraOn);
  };

  const toggleMic = () => {
    stream?.getAudioTracks().forEach(track => {
      track.enabled = !micOn;
    });
    setMicOn(!micOn);
  };

  const joinMeeting = () => {
    stopStream();
    navigate("/meeting");
  };

  return (
    <div style={styles.container}>
      <h2>Ready to join?</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        style={styles.video}
      />

      <div style={styles.controls}>
        <button onClick={toggleMic}>
          {micOn ? "Mute Mic" : "Unmute Mic"}
        </button>

        <button onClick={toggleCamera}>
          {cameraOn ? "Turn Camera Off" : "Turn Camera On"}
        </button>

        <button style={styles.joinBtn} onClick={joinMeeting}>
          Join Meeting
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8fafc",
    gap: 20,
  },
  video: {
    width: 420,
    height: 260,
    background: "#000",
    borderRadius: 12,
  },
  controls: {
    display: "flex",
    gap: 12,
  },
  joinBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: 8,
    fontWeight: 600,
    cursor: "pointer",
  },
};
