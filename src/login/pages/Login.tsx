import { clsx } from "keycloakify/tools/clsx";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default function Login(props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>) {
    const { kcContext, i18n, Template, classes } = props;
    const { url, login, messagesPerField, realm, social } = kcContext;
    const realmName = kcContext.realm.name;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={false}
            classes={classes}
            displayMessage={!messagesPerField.existsError("username", "password")}
            headerNode={null}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@500&display=swap');
                html,
                body {
                    margin: 0 !important;
                    padding: 0 !important;
                    width: 100%;
                    min-height: 100%;
                    background: #ffffff !important;
                }
                #kc-header,
                #kc-header-wrapper,
                .login-pf-page-header {
                    display: none !important;
                }
                .kc-root {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #0f1117;
                    font-family: 'DM Sans', sans-serif;
                    padding: 1rem;
                }
                .kc-card {
                    width: 100%;
                    max-width: 900px;
                    min-height: 520px;
                    display: flex;
                    border-radius: 20px;
                    overflow: hidden;
                    box-shadow: 0 30px 70px rgba(15, 17, 23, 0.12);
                }
                .kc-left {
                    flex: 1;
                    background: #0f1117;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    padding: 3rem;
                    position: relative;
                    overflow: hidden;
                    min-width: 260px;
                    border-right: 1px solid rgba(255,255,255,0.06);
                }
                .orb-1 {
                    position: absolute;
                    width: 360px; height: 360px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(83,74,183,0.5) 0%, transparent 70%);
                    top: -100px; left: -100px;
                    pointer-events: none;
                }
                .orb-2 {
                    position: absolute;
                    width: 280px; height: 280px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(29,158,117,0.3) 0%, transparent 70%);
                    bottom: 40px; right: -80px;
                    pointer-events: none;
                }
                .kc-logo {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    position: relative;
                    z-index: 1;
                }
                .kc-logo-icon {
                    width: 38px; height: 38px;
                    background: linear-gradient(135deg, #534AB7, #1D9E75);
                    border-radius: 10px;
                    display: flex; align-items: center; justify-content: center;
                }
                .kc-logo-name {
                    color: white;
                    font-size: 15px;
                    font-weight: 500;
                    letter-spacing: 0.02em;
                }
                .kc-tagline {
                    position: relative;
                    z-index: 1;
                }
                .kc-tagline h2 {
                    font-family: 'Playfair Display', serif;
                    color: white;
                    font-size: 30px;
                    line-height: 1.35;
                    font-weight: 500;
                    margin-bottom: 12px;
                }
                .kc-tagline p {
                    color: rgba(255,255,255,0.4);
                    font-size: 13px;
                    line-height: 1.75;
                    max-width: 200px;
                }
                .kc-dots {
                    display: flex;
                    gap: 6px;
                    position: relative;
                    z-index: 1;
                }
                .kc-dot {
                    width: 6px; height: 6px;
                    border-radius: 50%;
                }
                .kc-right {
                    flex: 1.2;
                    background: #ffffff;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    padding: 3rem 2.8rem;
                }
                .kc-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                    background: #f5f5f5;
                    border: 1px solid #ebebeb;
                    border-radius: 999px;
                    padding: 5px 14px;
                    font-size: 12px;
                    color: #666;
                    margin-bottom: 1.5rem;
                    width: fit-content;
                }
                .kc-badge-dot {
                    width: 6px; height: 6px;
                    border-radius: 50%;
                    background: #1D9E75;
                }
                .kc-title {
                    font-size: 28px;
                    font-weight: 500;
                    color: #111;
                    margin-bottom: 6px;
                    letter-spacing: -0.02em;
                }
                .kc-subtitle {
                    font-size: 14px;
                    color: #888;
                    margin-bottom: 2rem;
                    line-height: 1.6;
                }
                .kc-alert {
                    padding: 10px 14px;
                    border-radius: 10px;
                    font-size: 13px;
                    margin-bottom: 1.2rem;
                    border: 1px solid transparent;
                    background: #fff0f0;
                    border-color: #ffd0d0;
                    color: #c0392b;
                }
                .form-group { margin-bottom: 1.1rem; }
                .form-label {
                    display: block;
                    font-size: 11px;
                    font-weight: 500;
                    color: #999;
                    margin-bottom: 6px;
                    letter-spacing: 0.06em;
                    text-transform: uppercase;
                }
                .form-input {
                    width: 100%;
                    height: 44px;
                    border: 1px solid #e5e5e5;
                    border-radius: 10px;
                    padding: 0 14px;
                    font-size: 14px;
                    color: #111;
                    background: #fafafa;
                    font-family: 'DM Sans', sans-serif;
                    outline: none;
                    transition: border-color 0.15s, background 0.15s, box-shadow 0.15s;
                    box-sizing: border-box;
                }
                .form-input:focus {
                    border-color: #534AB7;
                    background: #fff;
                    box-shadow: 0 0 0 3px rgba(83,74,183,0.1);
                }
                .form-input.input-error { border-color: #e74c3c; }
                .form-input::placeholder { color: #ccc; }
                .field-error {
                    font-size: 12px;
                    color: #e74c3c;
                    margin-top: 5px;
                }
                .kc-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 1.5rem;
                }
                .remember-wrap {
                    display: flex;
                    align-items: center;
                    gap: 7px;
                    font-size: 13px;
                    color: #666;
                    cursor: pointer;
                }
                .remember-wrap input[type="checkbox"] {
                    width: 16px; height: 16px;
                    accent-color: #534AB7;
                    cursor: pointer;
                }
                .forgot-link {
                    font-size: 13px;
                    color: #534AB7;
                    text-decoration: none;
                    font-weight: 500;
                }
                .forgot-link:hover { text-decoration: underline; }
                .kc-btn {
                    width: 100%;
                    height: 46px;
                    background: linear-gradient(135deg, #534AB7 0%, #3C3489 100%);
                    border: none;
                    border-radius: 10px;
                    color: white;
                    font-size: 14px;
                    font-weight: 500;
                    cursor: pointer;
                    font-family: 'DM Sans', sans-serif;
                    letter-spacing: 0.02em;
                    transition: opacity 0.15s, transform 0.1s;
                }
                .kc-btn:hover { opacity: 0.88; }
                .kc-btn:active { transform: scale(0.99); }
                .kc-divider {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin: 1.4rem 0;
                    font-size: 12px;
                    color: #bbb;
                }
                .kc-divider::before, .kc-divider::after {
                    content: '';
                    flex: 1;
                    height: 1px;
                    background: #ebebeb;
                }
                .kc-sso-btn {
                    width: 100%;
                    height: 42px;
                    border: 1px solid #e5e5e5;
                    border-radius: 10px;
                    background: #fafafa;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;
                    font-size: 13px;
                    color: #333;
                    cursor: pointer;
                    font-family: 'DM Sans', sans-serif;
                    text-decoration: none;
                    transition: background 0.15s, border-color 0.15s;
                    margin-bottom: 8px;
                }
                .kc-sso-btn:hover { background: #f0f0f0; border-color: #d5d5d5; }
                .kc-footer {
                    font-size: 12px;
                    color: #bbb;
                    margin-top: 1.5rem;
                    text-align: center;
                }
                .kc-footer a { color: #534AB7; text-decoration: none; font-weight: 500; }
                .kc-footer a:hover { text-decoration: underline; }
                @media (max-width: 640px) {
                    .kc-left { display: none; }
                    .kc-card { border-radius: 0; min-height: 100vh; }
                    .kc-right { padding: 2rem 1.5rem; }
                }
            `}</style>
            <div className="kc-root">
                <div className="kc-card">
                    <div className="kc-left">
                        <div className="orb-1" />
                        <div className="orb-2" />
                        <div className="kc-logo">
                            <div className="kc-logo-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                                    <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2zm-1 13l-3-3 1.41-1.41L11 12.17l4.59-4.58L17 9l-6 6z" />
                                </svg>
                            </div>
                            <span className="kc-logo-name">{realmName}</span>
                        </div>
                        <div className="kc-tagline">
                            <h2>
                                Secure access,
                                <br />
                                seamlessly yours.
                            </h2>
                            <p>Enterprise-grade authentication, beautifully simple.</p>
                        </div>
                        <div className="kc-dots">
                            <div className="kc-dot" style={{ background: "#534AB7" }} />
                            <div className="kc-dot" style={{ background: "rgba(255,255,255,0.2)" }} />
                            <div className="kc-dot" style={{ background: "rgba(255,255,255,0.2)" }} />
                        </div>
                    </div>
                    <div className="kc-right">
                        <div className="kc-badge">
                            <div className="kc-badge-dot" />
                            Secured by Keycloak
                        </div>
                        <h1 className="kc-title">Welcome back</h1>
                        <p className="kc-subtitle">Sign in to continue to your workspace.</p>
                        {messagesPerField.existsError("username", "password") && (
                            <div className="kc-alert">{messagesPerField.getFirstError("username", "password")}</div>
                        )}
                        <form id="kc-form-login" action={url.loginAction} method="post">
                            <div className="form-group">
                                <label htmlFor="username" className="form-label">
                                    Username or Email
                                </label>
                                <input
                                    tabIndex={1}
                                    id="username"
                                    name="username"
                                    defaultValue={login.username ?? ""}
                                    type="text"
                                    autoFocus
                                    autoComplete="username"
                                    placeholder="you@example.com"
                                    className={clsx("form-input", messagesPerField.existsError("username") && "input-error")}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="password" className="form-label">
                                    Password
                                </label>
                                <input
                                    tabIndex={2}
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    className={clsx("form-input", messagesPerField.existsError("password") && "input-error")}
                                />
                            </div>
                            <div className="kc-row">
                                {realm.rememberMe && (
                                    <label className="remember-wrap">
                                        <input tabIndex={3} type="checkbox" name="rememberMe" defaultChecked={!!login.rememberMe} />
                                        Remember me
                                    </label>
                                )}
                                {realm.resetPasswordAllowed && (
                                    <a tabIndex={5} href={url.loginResetCredentialsUrl} className="forgot-link">
                                        Forgot password?
                                    </a>
                                )}
                            </div>
                            <button tabIndex={4} name="login" id="kc-login" type="submit" className="kc-btn">
                                Sign In →
                            </button>
                        </form>
                        {social?.providers && social.providers.length > 0 && (
                            <>
                                <div className="kc-divider">or continue with</div>
                                {social.providers.map(p => (
                                    <a key={p.alias} href={p.loginUrl} className="kc-sso-btn" id={`social-${p.alias}`}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="2" y="7" width="20" height="14" rx="2" />
                                            <path d="M16 3H8L2 7h20z" />
                                        </svg>
                                        {p.displayName}
                                    </a>
                                ))}
                            </>
                        )}
                        {realm.registrationAllowed && (
                            <div className="kc-footer">
                                Don&apos;t have an account? <a href={url.registrationUrl}>Request access</a>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Template>
    );
}
