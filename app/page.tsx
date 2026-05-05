import { Thread } from "@/components/thread";
import { Sidebar } from "@/components/sidebar";

export default function Home() {
  return (
    <div
      className="app-shell"
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        backgroundColor: "#1a1a1a",
        color: "#e8e8e8",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      <Sidebar />
      <main
        className="main-area"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          height: "100vh",
          overflow: "hidden",
          backgroundColor: "#1a1a1a",
        }}
      >
        <Thread />
      </main>
    </div>
  );
}
