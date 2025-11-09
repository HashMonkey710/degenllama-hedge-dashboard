// dashboard/app/page.tsx
"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Trade = { ts: string; symbol: string; side: "buy"|"sell"; qty: number; px: number; pnl?: number; agent: string; };
type AgentPerf = { agent: string; sharpe: number; dd: number; pnl: number; status: "running"|"paused"|"cooldown" };

export default function Page() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [agents, setAgents] = useState<AgentPerf[]>([]);
  const [pnl, setPnl] = useState<number>(0);

  useEffect(() => {
    // Example WS hookup; replace with real endpoint
    const ws = new WebSocket(process.env.NEXT_PUBLIC_WS_URL || "wss://example.com/ws");
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === "trade_executed") setTrades(t => [msg.data, ...t].slice(0, 50));
        if (msg.type === "agent_status") setAgents(msg.data);
        if (msg.type === "pnl_updated") setPnl(msg.data.value);
      } catch {}
    };
    return () => ws.close();
  }, []);

  return (
    <main style={{padding: 24, maxWidth: 1200, margin: "0 auto"}}>
      <motion.div initial={{opacity: 0, y: -10}} animate={{opacity: 1, y: 0}} transition={{duration: 0.6}}>
        <div style={{display: "flex", alignItems: "center", gap: 16}}>
          <h1 className="neon">DegenLlama Hedge — Command Center</h1>
          <span className="badge">LIVE BETA</span>
        </div>
      </motion.div>

      <div className="grid" style={{gridTemplateColumns: "1fr 1fr 1fr", marginTop: 20}}>
        <motion.div className="card" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.05}}>
          <h2>Total P&L</h2>
          <div className="stat neon">${"{"+ "pnl.toFixed(2)" +"}"}</div>
        </motion.div>
        <motion.div className="card" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.1}}>
          <h2>Mode</h2>
          <div className="stat">{"{process.env.NEXT_PUBLIC_MODE || 'PAPER'}"}</div>
        </motion.div>
        <motion.div className="card" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.15}}>
          <h2>Agents</h2>
          <div className="stat">{agents.length}</div>
        </motion.div>
      </div>

      <div className="grid" style={{gridTemplateColumns: "2fr 1fr", marginTop: 20}}>
        <motion.div className="card" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.2}}>
          <h2>Recent Trades</h2>
          <div style={{display:"grid", gridTemplateColumns:"120px 100px 80px 100px 80px 1fr", gap:12, fontSize:14, color:"#a9bad6"}}>
            <div>Time</div><div>Symbol</div><div>Side</div><div>Qty</div><div>Px</div><div>Agent</div>
          </div>
          <div style={{marginTop:10}}>
            {trades.map((t, i) => (
              <div key={i} style={{display:"grid", gridTemplateColumns:"120px 100px 80px 100px 80px 1fr", gap:12, padding:"8px 0", borderBottom:"1px solid rgba(126,249,198,0.1)"}}>
                <div>{new Date(t.ts).toLocaleTimeString()}</div>
                <div>{t.symbol}</div>
                <div style={{color: t.side === "buy" ? "#7ef9c6" : "#ff6b6b"}}>{t.side.toUpperCase()}</div>
                <div>{t.qty}</div>
                <div>{t.px}</div>
                <div>{t.agent}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="card" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.25}}>
          <h2>Agent Leaderboard</h2>
          <div style={{marginTop: 6}}>
            {agents.map((a,i)=>(
              <div key={i} style={{display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid rgba(126,249,198,0.1)"}}>
                <div style={{fontWeight:600}}>{a.agent}</div>
                <div>Sharpe {a.sharpe.toFixed(2)} • DD {a.dd.toFixed(1)}%</div>
                <div>${"{"+ "a.pnl.toFixed(2)" +"}"}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
