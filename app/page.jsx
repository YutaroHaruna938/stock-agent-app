export default function HomePage() {
  return (
    <div className="mobile-container">
      <header>
        <h1>VirtualPortfo.AI - 戦略モード</h1>
        <button className="icon-btn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </button>
      </header>

      <div className="content-area">
        <div className="top-panel">
          {/* Left Column: Basic Conditions */}
          <div className="panel-col">
            <h2>1. 基本条件の設定</h2>
            <div>
              <label>運用可能資産額</label>
              <div className="input-group">
                <input type="text" defaultValue="¥1,000,000" />
              </div>
            </div>
            <div>
              <label>投資時間軸</label>
              <div className="input-group">
                <select defaultValue="中期スイング">
                  <option>中期スイング</option>
                  <option>短期デイトレ</option>
                  <option>長期保有</option>
                </select>
              </div>
            </div>
            <div>
              <label>リスク許容度</label>
              <input type="range" min="1" max="5" defaultValue="3" />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "10px",
                  color: "#64748b",
                  marginTop: "2px",
                }}
              >
                <span>低</span>
                <span>高</span>
              </div>
            </div>
          </div>

          {/* Right Column: Market Recognition */}
          <div className="panel-col">
            <h2>2. 相場認識</h2>
            <div className="market-item">
              <div className="market-row">
                <span>USD/JPY</span>
                <span className="market-val">151.20</span>
              </div>
              <div className="trend-chart">
                <div className="trend-line"></div>
              </div>
              <div
                style={{
                  textAlign: "right",
                  fontSize: "10px",
                  color: "#94a3b8",
                  marginTop: "2px",
                }}
              >
                横ばい
              </div>
            </div>
            <div className="market-item">
              <div className="market-row">
                <span>日米金利</span>
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#34d399",
                  fontWeight: "bold",
                }}
              >
                TREND: 縮小傾向
              </div>
            </div>
            <div className="market-item">
              <div className="market-row">
                <span>TOPIX乖離</span>
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#fbbf24",
                  fontWeight: "bold",
                }}
              >
                +1.5% (中立)
              </div>
            </div>
          </div>
        </div>

        {/* Strategy Summary */}
        <h2>3. AIの戦略サマリー</h2>
        <div className="strategy-summary">
          <p style={{ margin: 0 }}>
            現在の日米金利差縮小観測に伴い、円高圧力が限定的であることから、輸出関連のバリュー株を中心に選定。RSIが低水準にある銘柄への押し目買いが有効な局面と判断しました。
          </p>
        </div>

        {/* Recommended Stocks */}
        <h2>4. 戦略提案（推奨銘柄）</h2>
        <div className="stock-card">
          <div className="stock-header">
            <div>
              <span className="stock-code">7203</span>
              <span className="stock-name">トヨタ自動車</span>
            </div>
          </div>
          <div className="badges">
            <span className="badge highlight">押し目</span>
            <span className="badge">ROE 11%</span>
            <span className="badge">PBR 0.9倍</span>
            <span className="badge">利回り 3.8%</span>
            <span className="badge">RSI 35</span>
          </div>
          <div className="trade-details">
            <div className="trade-item">
              <span>指値</span> <span>¥3,100</span>
            </div>
            <div className="trade-item">
              <span>株数</span> <span>200株</span>
            </div>
            <div className="trade-item">
              <span>概算</span> <span>¥620,000</span>
            </div>
            <div className="trade-item">
              <span>損切</span>{" "}
              <span style={{ color: "#f87171" }}>¥2,950</span>
            </div>
          </div>
          <a href="#" className="details-link">
            詳細を見る ▼
          </a>
        </div>
        <div className="stock-card-peek"></div>

        <button className="main-action-btn">
          この戦略で仮想ポートフォリオを構築する
        </button>
      </div>

      {/* Chat UI Section */}
      <div className="chat-section">
        <div className="chat-header">
          AI投資エージェント <div className="status-dot"></div>
        </div>
        <div className="chat-history">
          <div className="message ai">
            <div className="avatar">AI</div>
            <div className="bubble">
              今回の戦略案を作成しました。ご要望があれば調整します。
            </div>
          </div>
          <div className="message user">
            <div className="bubble">
              トヨタの損切りラインをもう少し広くしたい。
            </div>
            <div className="avatar">U</div>
          </div>
          <div className="message ai">
            <div className="avatar">AI</div>
            <div className="bubble">
              損切りラインを変更しますか？（承認待ち）
            </div>
          </div>
        </div>
        <div className="suggest-chips">
          <div className="chip">現在の相場環境は？</div>
          <div className="chip">他の推奨銘柄はある？</div>
          <div className="chip">リスクを下げたい</div>
        </div>
        <div className="chat-input-area">
          <input
            type="text"
            className="chat-input"
            placeholder="メッセージを入力..."
          />
          <button className="send-btn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

