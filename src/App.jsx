import { useCallback, useEffect, useRef, useState } from 'react';
import { MOCK_DETAILS, RECEIPT, VALID_TRRN } from './data.js';
import { downloadReceiptPdf } from './pdf.js';

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCaptcha = () =>
  Array.from({ length: 5 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('');

function Captcha({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 50);
    grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.5, '#868686'); grad.addColorStop(1, '#ffffff');
    g.fillStyle = grad; g.fillRect(0, 0, 190, 50);
    g.fillStyle = '#111'; g.font = 'bold 17px Arial'; g.textBaseline = 'middle';
    text.split('').forEach((ch, i) => g.fillText(ch, 18 + i * 32, 14 + Math.random() * 24));
  }, [text]);
  return <canvas ref={ref} width="190" height="50" className="captcha" aria-label="captcha" />;
}

function Panel({ icon, title, bodyClass = '', children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="panel">
      <div className="panel-heading">
        <h5 className="panel-title"><i className={`fa ${icon} olre-icon`} />{' '}{title}</h5>
        <a className="toggle-icon" onClick={() => setOpen(!open)} role="button">
          <i className={`fa ${open ? 'fa-minus-square' : 'fa-plus-square'}`} />
        </a>
      </div>
      {open && <div className={`panel-body ${bodyClass}`}>{children}</div>}
    </div>
  );
}

export default function App() {
  const [trrn, setTrrn] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [captchaText, setCaptchaText] = useState(newCaptcha);
  const [result, setResult] = useState(null); // null | 'found' | 'notfound' | 'badcaptcha'
  const [loading, setLoading] = useState(false);
  const trrnRef = useRef(null);
  const capRef = useRef(null);

  const refresh = useCallback(() => setCaptchaText(newCaptcha()), []);
  const block = (e) => e.preventDefault();

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x'].includes(e.key.toLowerCase())) e.preventDefault();
    if (e.shiftKey && e.key === 'Insert') e.preventDefault();
  };
  const onBeforeInput = (e) => {
    const t = e.nativeEvent.inputType;
    if (['insertFromPaste', 'insertFromDrop', 'insertFromYank', 'deleteByCut'].includes(t)) e.preventDefault();
  };
  const onChange = (e) => setTrrn(e.target.value.replace(/\D/g, '').slice(0, 13));

  const search = () => {
    if (loading) return;
    if (!trrn && !captcha) { alert('Enter TRRN \nEnter captcha'); return; }
    if (!trrn) { alert('Enter TRRN'); trrnRef.current?.focus(); return; }
    if (!captcha) { alert('Enter captcha'); capRef.current?.focus(); return; }

    setLoading(true); // blockUI-style loader
    setTimeout(() => {
      const captchaOk = captcha.toUpperCase() === captchaText;
      const ok = !captchaOk ? 'badcaptcha' : trrn === VALID_TRRN ? 'found' : 'notfound';
      setResult(ok);
      if (ok !== 'found') {
      setCaptcha('');
      refresh();
    }
      setLoading(false);
    }, 900);
  };

  const reset = () => {
    setTrrn(''); setCaptcha(''); setResult(null); refresh(); trrnRef.current?.focus();
  };

  return (
    <>
      <header className="navbar-fixed">
        <img className="header-logo" src="/epfo-logo.png" alt="EPFO" />
        <div className="brand">
          <div className="header-text">Employees' Provident Fund Organisation, India</div>
          <div className="header-sub-text">Ministry of Labour &amp; Employment, Government of India</div>
        </div>
      </header>

      <div className="epfo-container">
        <div className="page-col">
          <div className="breadcrumb-wrap">
            <ol className="breadcrumb"><li><a href="#home" onClick={(e) => e.preventDefault()}>Home</a></li></ol>
          </div>
          <div className="space first" />

          <Panel icon="fa-search" title="Search TRRN">
            <div className="row">
              <div className="c4"><span className="lbl">TRRN :&nbsp;<font color="red">*</font></span></div>
              <div className="c7">
                <input
                  ref={trrnRef} autoFocus className="inp" type="text" inputMode="numeric" maxLength={13}
                  value={trrn} onChange={onChange} autoComplete="off"
                  onPaste={block} onCopy={block} onCut={block} onDrop={block} onDragOver={block}
                  onContextMenu={block} onKeyDown={onKeyDown} onBeforeInput={onBeforeInput}
                />
              </div>
            </div>
            <div className="space" />
            <div className="row"><div className="c4" /><div className="c7"><Captcha text={captchaText} /></div></div>
            <div className="space" />
            <div className="row">
              <div className="c4"><span className="lbl">Enter Captcha :&nbsp;<font color="red">*</font></span></div>
              <div className="c7">
                <input ref={capRef} className="inp" type="text" maxLength={10} value={captcha}
                  autoComplete="off" onChange={(e) => setCaptcha(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && search()} />
              </div>
            </div>
            <div className="space" />
            <div className="row">
              <div className="c11">
                <button className="btn" onClick={search} title="Click to search TRRN details"><i className="fa fa-search" />Search</button>{' '}
                <button className="btn" onClick={reset}><i className="fa fa-refresh" /> Reset</button>
              </div>
            </div>
          </Panel>

          {result && (
            <Panel icon="fa-list" title="Details" bodyClass="details-body">
              {result === 'found' ? (
                <>
                  <div className="dl-row">
                    <a href="#download" onClick={(e) => { e.preventDefault(); downloadReceiptPdf(RECEIPT); }}>
                      Download PDF
                    </a>
                  </div>
                  <div className="table-wrap">
                    <table className="details">
                      <tbody>
                        {MOCK_DETAILS.map(([k, v]) => (<tr key={k}><td>{k}</td><td>{v}</td></tr>))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <p className="no-data">
                  {result === 'badcaptcha'
                    ? 'Please enter valid TRRN & Captcha.'
                    : 'No details found to display for this TRRN.'}
                </p>
              )}
            </Panel>
          )}
        </div>
      </div>

      <footer id="footer">
        <div>Designed, Developed and Hosted by: Employees' Provident Fund Organisation, India</div>
        <div>Last Updated WED 9 Sept 2026 (PV 3.0.3)</div>
        <div className="small">Best viewed in 1280 x 1024 screen resolution.</div>
      </footer>

      {loading && (
        <>
          <div className="blockUI overlay" />
          <div className="blockUI msg"><h4>Loading...</h4></div>
        </>
      )}
    </>
  );
}
