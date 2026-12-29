"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./auth-screen.module.css";

function BrandMark() {
  return (
    <span className={styles.brandMark} aria-hidden="true">
      <svg viewBox="0 0 36 36" fill="none">
        <path
          d="M18 3.5 31 11v14L18 32.5 5 25V11L18 3.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="m11.5 21.5 4.1-8 4.8 9 4.1-8"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.2"
        />
      </svg>
    </span>
  );
}

function EyeIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M2.2 10s2.8-5 7.8-5 7.8 5 7.8 5-2.8 5-7.8 5-7.8-5-7.8-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 3 17 17M8.6 5.2A7.4 7.4 0 0 1 10 5c5 0 7.8 5 7.8 5a12.7 12.7 0 0 1-2.1 2.7M5.6 5.8C3.4 7.2 2.2 10 2.2 10s2.8 5 7.8 5c.8 0 1.6-.1 2.3-.4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function TrustPanel() {
  return (
    <aside className={styles.trustPanel} aria-label="About Vendra">
      <div className={styles.panelGlow} />
      <div className={styles.panelTopline}>
        <span className={styles.panelEyebrow}>A clearer way to work together</span>
        <span className={styles.liveBadge}>
          <span />
          Built for better business
        </span>
      </div>

      <div className={styles.panelCopy}>
        <h2>
          Great partnerships
          <br />
          start with <span>clarity.</span>
        </h2>
        <p>
          Bring every supplier, contract, and conversation into one thoughtful
          workspace.
        </p>
      </div>

      <div className={styles.dashboard} aria-hidden="true">
        <div className={styles.dashboardHeader}>
          <div>
            <span className={styles.dashLabel}>PARTNER HEALTH</span>
            <strong>Looking good</strong>
          </div>
          <span className={styles.dashPeriod}>Last 6 months⌄</span>
        </div>
        <div className={styles.chartArea}>
          <div className={styles.chartGuides}>
            <span />
            <span />
            <span />
          </div>
          <svg
            className={styles.chart}
            viewBox="0 0 440 132"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#9ce0b9" stopOpacity=".25" />
                <stop offset="100%" stopColor="#9ce0b9" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 104C28 99 34 83 62 88s36 6 57-12 31-24 54-15 37 15 57-1 38-31 60-19 37 12 56-2 34-29 51-25 26 2 43-10v128H0Z"
              fill="url(#chartFill)"
            />
            <path
              d="M0 104C28 99 34 83 62 88s36 6 57-12 31-24 54-15 37 15 57-1 38-31 60-19 37 12 56-2 34-29 51-25 26 2 43-10"
              fill="none"
              stroke="#a4e6bf"
              strokeLinecap="round"
              strokeWidth="2.5"
            />
            <circle cx="397" cy="19" r="5" fill="#a4e6bf" />
            <circle cx="397" cy="19" r="9" fill="#a4e6bf" fillOpacity=".16" />
          </svg>
          <div className={styles.chartMonths}>
            <span>JAN</span>
            <span>FEB</span>
            <span>MAR</span>
            <span>APR</span>
            <span>MAY</span>
            <span>JUN</span>
          </div>
        </div>
        <div className={styles.dashboardFooter}>
          <span>
            <i className={styles.legendDot} />
            Active partnerships
          </span>
          <strong>+18.6% <small>this quarter</small></strong>
        </div>
      </div>

      <div className={styles.panelFooter}>
        <span className={styles.avatarStack} aria-hidden="true">
          <i>J</i>
          <i>M</i>
          <i>A</i>
          <i>+</i>
        </span>
        <p>
          A little more aligned.
          <br />
          A lot more possible.
        </p>
        <span className={styles.footerStars} aria-label="5 out of 5">
          ★★★★★
        </span>
      </div>
    </aside>
  );
}

export default function AuthScreen({ mode }) {
  const isSignup = mode === "signup";
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice(
      isSignup
        ? "Your account form is ready. Connect a backend to finish creating your account."
        : "Your sign-in form is ready. Connect a backend to authenticate your account.",
    );
  }

  return (
    <main className={styles.shell}>
      <section className={styles.formPanel}>
        <div className={styles.formColumn}>
          <header className={styles.header}>
            <Link className={styles.brand} href="/login" aria-label="Vendra home">
              <BrandMark />
              <span>vendra</span>
            </Link>
            <a className={styles.helpLink} href="mailto:hello@vendra.example">
              Need help?
            </a>
          </header>

          <div className={styles.formContent}>
            <div className={styles.mobileMark}>
              <BrandMark />
            </div>
            <div className={styles.heading}>
              <span className={styles.overline}>
                {isSignup ? "YOUR NEXT CHAPTER STARTS HERE" : "WELCOME BACK"}
              </span>
              <h1>{isSignup ? "Make work flow better." : "Good to have you back."}</h1>
              <p>
                {isSignup
                  ? "Create your Vendra workspace and bring your vendor relationships into focus."
                  : "Sign in to pick up right where your team left off."}
              </p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              {isSignup && (
                <>
                  <div className={styles.field}>
                    <label htmlFor="full-name">Your name</label>
                    <input
                      id="full-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Alex Morgan"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="company">Company name</label>
                    <input
                      id="company"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      placeholder="e.g. Acme Studio"
                      required
                    />
                  </div>
                </>
              )}

              <div className={styles.field}>
                <label htmlFor="email">Work email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                />
              </div>

              <div className={styles.field}>
                <div className={styles.labelRow}>
                  <label htmlFor="password">Password</label>
                  {!isSignup && (
                    <button
                      className={styles.textButton}
                      type="button"
                      onClick={() =>
                        setNotice("Password reset will be available when authentication is connected.")
                      }
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className={styles.passwordWrap}>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    placeholder={isSignup ? "Create a strong password" : "Enter your password"}
                    minLength={8}
                    required
                  />
                  <button
                    className={styles.passwordToggle}
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    <EyeIcon visible={showPassword} />
                  </button>
                </div>
                {isSignup && (
                  <span className={styles.fieldHint}>Use at least 8 characters.</span>
                )}
              </div>

              {isSignup ? (
                <label className={styles.checkRow}>
                  <input type="checkbox" required />
                  <span>
                    I agree to Vendra&apos;s terms of service and privacy policy.
                  </span>
                </label>
              ) : (
                <label className={styles.checkRow}>
                  <input type="checkbox" name="remember" />
                  <span>Keep me signed in</span>
                </label>
              )}

              <button className={styles.submitButton} type="submit">
                {isSignup ? "Create your workspace" : "Sign in to Vendra"}
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4 10h12m-5-5 5 5-5 5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  />
                </svg>
              </button>
              {notice && (
                <p className={styles.notice} role="status">
                  {notice}
                </p>
              )}
            </form>

            <p className={styles.switchPrompt}>
              {isSignup ? "Already have a workspace?" : "New to Vendra?"}{" "}
              <Link href={isSignup ? "/login" : "/signup"}>
                {isSignup ? "Sign in" : "Create an account"}
              </Link>
            </p>
          </div>

          <footer className={styles.formFooter}>
            <span>© 2026 Vendra, Inc.</span>
            <span className={styles.footerDivider} />
            <span>Thoughtful vendor management</span>
          </footer>
        </div>
      </section>

      <TrustPanel />
    </main>
  );
}
