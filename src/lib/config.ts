import siteConfig from '../../site.config.json';

/**
 * Central place for URLs and identity. Defaults live in /site.config.json and can be
 * overridden at build time with VITE_REPO_URL and VITE_SITE_URL (see .env.example).
 */
const trimSlash = (value: string) => value.replace(/\/+$/, '');

export const SITE_NAME = siteConfig.name;
export const SITE_TAGLINE = siteConfig.tagline;
export const REPO_URL = trimSlash(import.meta.env.VITE_REPO_URL || siteConfig.repoUrl);
export const SITE_URL = trimSlash(import.meta.env.VITE_SITE_URL || siteConfig.siteUrl);
export const MAINTAINER = siteConfig.maintainer;

export const ISSUES_URL = `${REPO_URL}/issues`;
export const GOOD_FIRST_ISSUES_URL = `${REPO_URL}/issues?q=${encodeURIComponent(
  'is:issue is:open label:"good first issue"',
)}`;
export const NEW_TOOL_ISSUE_URL = `${REPO_URL}/issues/new?template=new_tool_proposal.yml`;
export const BUG_REPORT_URL = `${REPO_URL}/issues/new?template=bug_report.yml`;
export const CONTRIBUTING_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;
export const ADD_TOOL_GUIDE_URL = `${REPO_URL}/blob/main/docs/adding-a-tool.md`;
export const MAINTAINER_URL = `https://github.com/${MAINTAINER.github}`;

export const PRIVACY_LAST_UPDATED = '2026-12-20';
