import type { PageProps } from "keycloakify/login/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

export default function LoginOtp(props: PageProps<Extract<KcContext, { pageId: "login-otp.ftl" }>, I18n>) {
    const { kcContext, i18n, Template, classes } = props;
    const { url, realm, otpLogin, messagesPerField } = kcContext;
    const realmName = realm.name;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={false}
            classes={classes}
            displayMessage={false}
            displayInfo={false}
            displayRequiredFields={false}
            headerNode={<></>}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@500&display=swap');
                html,
                body {
                    background: #0f1117 !important;
                }
                #root,
                #kc-container,
                #kc-container-wrapper,
                #kc-content,
                #kc-content-wrapper {
                    min-height: 100vh !important;
                    margin: 0 !important;
                    padding: 0 !important;
                }
                #kc-header,
                #kc-header-wrapper,
                #kc-page-title,
                #kc-info,
                #kc-info-wrapper,
                #kc-form-options,
                #kc-username,
                #kc-username-wrapper,
                #kc-attempted-username,
                #reset-login,
                .login-pf-page-header,
                .login-pf-header,
                .login-pf-page .login-pf-signup,
                .login-pf-accounts {
                    display: none !important;
                }
                a[href*="login-actions/restart"],
                a[href*="restart"] {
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
                    width: 360px;
                    height: 360px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(83,74,183,0.5) 0%, transparent 70%);
                    top: -100px;
                    left: -100px;
                    pointer-events: none;
                }
                .orb-2 {
                    position: absolute;
                    width: 280px;
                    height: 280px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(29,158,117,0.3) 0%, transparent 70%);
                    bottom: 40px;
                    right: -80px;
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
                    width: 38px;
                    height: 38px;
                    background: linear-gradient(135deg, #534AB7, #1D9E75);
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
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
                    max-width: 220px;
                }
                .kc-dots {
                    display: flex;
                    gap: 6px;
                    position: relative;
                    z-index: 1;
                }
                .kc-dot {
                    width: 6px;
                    height: 6px;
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
                    width: 6px;
                    height: 6px;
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
                    background: #fff0f0;
                    border: 1px solid #ffd0d0;
                    color: #c0392b;
                }
                .form-group {
                    margin-bottom: 1.1rem;
                }
                .form-label {
                    display: block;
                    font-size: 11px;
                    font-weight: 500;
                    color: #999;
                    margin-bottom: 6px;
                    letter-spacing: 0.06em;
                    text-transform: uppercase;
                }
                .form-input,
                .form-select {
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
                .form-input:focus,
                .form-select:focus {
                    border-color: #534AB7;
                    background: #fff;
                    box-shadow: 0 0 0 3px rgba(83,74,183,0.1);
                }
                .form-input.input-error {
                    border-color: #e74c3c;
                }
                .field-error {
                    font-size: 12px;
                    color: #e74c3c;
                    margin-top: 5px;
                }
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
                    margin-top: 0.4rem;
                }
                .kc-btn:hover {
                    opacity: 0.88;
                }
                .kc-btn:active {
                    transform: scale(0.99);
                }
                @media (max-width: 640px) {
                    .kc-left {
                        display: none;
                    }
                    .kc-card {
                        border-radius: 0;
                        min-height: 100vh;
                    }
                    .kc-right {
                        padding: 2rem 1.5rem;
                    }
                }
                .kc-restart {
                    margin-top: 16px;
                    text-align: center;
                }
                .kc-restart a {
                    font-size: 13px;
                    color: #534AB7;
                    text-decoration: none;
                    font-weight: 500;
                }
                .kc-restart a:hover {
                    text-decoration: underline;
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
                                Verify access,
                                <br />
                                securely yours.
                            </h2>
                            <p>Enter your one-time code to complete secure authentication.</p>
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
                            Secured by {realmName}
                        </div>
                        <h1 className="kc-title">Two-factor verification</h1>
                        <p className="kc-subtitle">Enter the one-time code from your authenticator app.</p>
                        {messagesPerField.existsError("totp") && <div className="kc-alert">{messagesPerField.getFirstError("totp")}</div>}
                        <form id="kc-otp-login-form" action={url.loginAction} method="post">
                            {otpLogin.userOtpCredentials.length > 1 && (
                                <div className="form-group">
                                    <label htmlFor="selectedCredentialId" className="form-label">
                                        Authenticator
                                    </label>
                                    <select id="selectedCredentialId" name="selectedCredentialId" className="form-select">
                                        {otpLogin.userOtpCredentials.map(otpCredential => (
                                            <option key={otpCredential.id} value={otpCredential.id}>
                                                {otpCredential.userLabel}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}
                            <div className="form-group">
                                <label htmlFor="otp" className="form-label">
                                    One-time code
                                </label>
                                <input id="otp" name="otp" type="text" autoFocus autoComplete="one-time-code" className="form-input" />
                                {messagesPerField.existsError("otp") && <div className="field-error">{messagesPerField.getFirstError("otp")}</div>}
                            </div>
                            <button name="login" id="kc-login" type="submit" className="kc-btn">
                                Sign In →
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </Template>
    );
}
