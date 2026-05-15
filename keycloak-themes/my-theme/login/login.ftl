<#import "template.ftl" as layout>
<@layout.registrationLayout displayMessage=!messagesPerField.existsError('username','password') displayInfo=realm.password && realm.registrationAllowed && !registrationDisabled??; section>

<#if section = "header">
    ${msg("loginTitle",(realm.displayName!''))}

<#elseif section = "form">
<!DOCTYPE html>
<html lang="${locale.currentLanguageTag}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${msg("loginTitle",(realm.displayNameHtml!''))?no_esc}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@500&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #0f1117;
      font-family: 'DM Sans', sans-serif;
    }

    .kc-page {
      width: 100%;
      max-width: 900px;
      min-height: 520px;
      display: flex;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 40px 80px rgba(0,0,0,0.5);
      margin: 2rem;
    }

    /* ── Left panel ── */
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

    .orb {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
    }

    .orb-1 {
      width: 360px; height: 360px;
      background: radial-gradient(circle, rgba(83,74,183,0.5) 0%, transparent 70%);
      top: -100px; left: -100px;
    }

    .orb-2 {
      width: 280px; height: 280px;
      background: radial-gradient(circle, rgba(29,158,117,0.3) 0%, transparent 70%);
      bottom: 40px; right: -80px;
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

    .kc-logo-icon svg { width: 20px; height: 20px; fill: white; }

    .kc-logo-name {
      color: white;
      font-size: 15px;
      font-weight: 500;
      letter-spacing: 0.02em;
    }

    .kc-tagline { position: relative; z-index: 1; }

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

    .kc-dots { display: flex; gap: 6px; position: relative; z-index: 1; }

    .kc-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
    }

    /* ── Right panel ── */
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

    /* Alert messages */
    .kc-alert {
      padding: 10px 14px;
      border-radius: 10px;
      font-size: 13px;
      margin-bottom: 1.2rem;
      border: 1px solid transparent;
    }
    .kc-alert.error { background: #fff0f0; border-color: #ffd0d0; color: #c0392b; }
    .kc-alert.info  { background: #eef6ff; border-color: #c3ddf9; color: #1a6bb5; }
    .kc-alert.success { background: #eefaf4; border-color: #b9ecd5; color: #1a7a47; }

    /* Form fields */
    .form-group { margin-bottom: 1.1rem; }

    .form-group label {
      display: block;
      font-size: 11px;
      font-weight: 500;
      color: #999;
      margin-bottom: 6px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .form-group input {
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
    }

    .form-group input:focus {
      border-color: #534AB7;
      background: #fff;
      box-shadow: 0 0 0 3px rgba(83,74,183,0.1);
    }

    .form-group input.error-input { border-color: #e74c3c; }

    .form-group input::placeholder { color: #ccc; }

    .field-error {
      font-size: 12px;
      color: #e74c3c;
      margin-top: 5px;
    }

    /* Row: remember me + forgot */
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

    /* Submit button */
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

    /* Divider */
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

    /* Social / SSO buttons */
    .kc-sso-list { display: flex; flex-direction: column; gap: 10px; }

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
    }

    .kc-sso-btn:hover { background: #f0f0f0; border-color: #d5d5d5; }

    /* Footer */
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
      .kc-page { border-radius: 0; margin: 0; min-height: 100vh; }
      .kc-right { padding: 2rem 1.5rem; }
    }
  </style>
</head>
<body>

<div class="kc-page">
  <!-- Left decorative panel -->
  <div class="kc-left">
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>

    <div class="kc-logo">
      <div class="kc-logo-icon">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2zm-1 13l-3-3 1.41-1.41L11 12.17l4.59-4.58L17 9l-6 6z"/>
        </svg>
      </div>
      <span class="kc-logo-name">${(realm.displayName)!'My App'}</span>
    </div>

    <div class="kc-tagline">
      <h2>Secure access,<br>seamlessly yours.</h2>
      <p>Enterprise-grade authentication, beautifully simple.</p>
    </div>

    <div class="kc-dots">
      <div class="kc-dot" style="background:#534AB7"></div>
      <div class="kc-dot" style="background:rgba(255,255,255,0.2)"></div>
      <div class="kc-dot" style="background:rgba(255,255,255,0.2)"></div>
    </div>
  </div>

  <!-- Right form panel -->
  <div class="kc-right">
    <div class="kc-badge">
      <div class="kc-badge-dot"></div>
      Secured by Keycloak
    </div>

    <h1 class="kc-title">Welcome back</h1>
    <p class="kc-subtitle">Sign in to continue to your workspace.</p>

    <#if message?has_content && (message.type != 'warning' || !isAppInitiatedAction??)>
      <div class="kc-alert ${message.type}">
        ${kcSanitize(message.summary)?no_esc}
      </div>
    </#if>

    <form id="kc-form-login" action="${url.loginAction}" method="post">

      <div class="form-group">
        <label for="username">
          <#if !realm.loginWithEmailAllowed>${msg("username")}
          <#elseif !realm.registrationEmailAsUsername>${msg("usernameOrEmail")}
          <#else>${msg("email")}
          </#if>
        </label>
        <input
          tabindex="1"
          id="username"
          name="username"
          type="text"
          autocomplete="username"
          placeholder="you@example.com"
          class="${messagesPerField.existsError('username','password')?then('error-input', '')}"
          value="${(login.username!'')}"
          autofocus
        />
        <#if messagesPerField.existsError('username','password')>
          <div class="field-error">${kcSanitize(messagesPerField.getFirstError('username','password'))?no_esc}</div>
        </#if>
      </div>

      <div class="form-group">
        <label for="password">${msg("password")}</label>
        <input
          tabindex="2"
          id="password"
          name="password"
          type="password"
          autocomplete="current-password"
          placeholder="••••••••"
          class="${messagesPerField.existsError('username','password')?then('error-input', '')}"
        />
      </div>

      <div class="kc-row">
        <#if realm.rememberMe && !usernameEditDisabled??>
          <label class="remember-wrap">
            <input tabindex="3" type="checkbox" name="rememberMe" <#if login.rememberMe??>checked</#if>>
            ${msg("rememberMe")}
          </label>
        </#if>

        <#if realm.resetPasswordAllowed>
          <a tabindex="5" href="${url.loginResetCredentialsUrl}" class="forgot-link">
            ${msg("doForgotPassword")}
          </a>
        </#if>
      </div>

      <input type="hidden" id="id-hidden-input" name="credentialId"
        <#if auth.selectedCredential?has_content>value="${auth.selectedCredential}"</#if>
      />

      <button tabindex="4" type="submit" class="kc-btn">
        ${msg("doLogIn")} →
      </button>

    </form>

    <#if realm.password && social.providers??>
      <div class="kc-divider">or continue with</div>
      <div class="kc-sso-list">
        <#list social.providers as p>
          <a href="${p.loginUrl}" class="kc-sso-btn" id="social-${p.alias}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="7" width="20" height="14" rx="2"/>
              <path d="M16 3H8L2 7h20z"/>
            </svg>
            ${p.displayName}
          </a>
        </#list>
      </div>
    </#if>

    <#if realm.password && realm.registrationAllowed && !registrationDisabled??>
      <div class="kc-footer">
        ${msg("noAccount")} <a href="${url.registrationUrl}">${msg("doRegister")}</a>
      </div>
    </#if>

  </div>
</div>

</body>
</html>
</#if>
</@layout.registrationLayout>