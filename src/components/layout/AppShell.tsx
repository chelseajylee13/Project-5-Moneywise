import type { PropsWithChildren } from "react";
import { Link, useLocation } from "react-router-dom";

import { useAssessment } from "../../app/AssessmentContext";
import { routePaths } from "../../app/routePaths";
import moneywiseLogo from "../../assets/branding/moneywise-logo.png";

export function AppShell({ children }: PropsWithChildren) {
  const { result } = useAssessment();
  const { pathname } = useLocation();
  const inAssessment = pathname.startsWith("/assessment/") || pathname === routePaths.results || pathname === routePaths.recommendations;
  const inAcademy = pathname === routePaths.academy || pathname.startsWith(`${routePaths.academy}/`);

  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="wordmark" to={routePaths.home} aria-label="Moneywise home">
          <img className="wordmark-logo" src={moneywiseLogo} alt="" aria-hidden="true" />
          <span>moneywise</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link
            to={result ? routePaths.results : routePaths.assessment}
            state={result ? { revealResult: true } : undefined}
            aria-current={inAssessment ? "page" : undefined}
          >Assessment</Link>
          <Link to={routePaths.academy} aria-current={inAcademy ? "page" : undefined}>Academy</Link>
        </nav>
      </header>
      <main className="page-container" tabIndex={-1}>{children}</main>
    </div>
  );
}
