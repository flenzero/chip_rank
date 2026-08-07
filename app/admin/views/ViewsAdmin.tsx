"use client";

import { type FormEvent, useState } from "react";

type Stats = {
  totalViews: number;
  uniqueIps: number;
  byIp: Array<{
    ip: string;
    country: string | null;
    views: number;
    lastSeen: string;
  }>;
  recent: Array<{
    id: number;
    ip: string;
    country: string | null;
    userAgent: string | null;
    createdAt: string;
  }>;
};

export function ViewsAdmin() {
  const [password, setPassword] = useState("");
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadStats(nextPassword: string) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `/api/views/stats?password=${encodeURIComponent(nextPassword)}`,
      );
      const payload = (await response.json()) as Stats & { error?: string };
      if (!response.ok) {
        setStats(null);
        setError(payload.error || "加载失败");
        return;
      }
      setStats(payload);
    } catch {
      setStats(null);
      setError("网络错误，请稍后重试");
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void loadStats(password);
  }

  return (
    <main className="views-admin">
      <header className="views-admin-header">
        <p className="views-admin-eyebrow">ChipRank</p>
        <h1>首页访问记录</h1>
        <p>同一 IP 30 分钟内只计一次。密码验证后查看汇总。</p>
      </header>

      <form className="views-admin-form" onSubmit={onSubmit}>
        <label>
          密码
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "加载中…" : stats ? "刷新" : "查看"}
        </button>
      </form>

      {error ? <p className="views-admin-error">{error}</p> : null}

      {stats ? (
        <section className="views-admin-panel">
          <div className="views-admin-summary">
            <div>
              <strong>{stats.totalViews}</strong>
              <span>有效打开次数</span>
            </div>
            <div>
              <strong>{stats.uniqueIps}</strong>
              <span>独立 IP</span>
            </div>
          </div>

          <h2>按 IP</h2>
          <div className="views-admin-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>IP</th>
                  <th>国家</th>
                  <th>次数</th>
                  <th>最近访问</th>
                </tr>
              </thead>
              <tbody>
                {stats.byIp.map((row) => (
                  <tr key={row.ip}>
                    <td>{row.ip}</td>
                    <td>{row.country || "—"}</td>
                    <td>{row.views}</td>
                    <td>{formatTime(row.lastSeen)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>最近记录</h2>
          <div className="views-admin-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>时间</th>
                  <th>IP</th>
                  <th>国家</th>
                  <th>UA</th>
                </tr>
              </thead>
              <tbody>
                {stats.recent.map((row) => (
                  <tr key={row.id}>
                    <td>{formatTime(row.createdAt)}</td>
                    <td>{row.ip}</td>
                    <td>{row.country || "—"}</td>
                    <td className="views-admin-ua">{row.userAgent || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </main>
  );
}

function formatTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("zh-CN", { hour12: false });
}
