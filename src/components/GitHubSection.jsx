import React, { useEffect, useState } from 'react';
import { ExternalLink, FolderGit2, Star, GitBranch, AlertCircle, RefreshCw } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import Reveal from './Reveal';

export default function GitHubSection() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error

  const fetchGitHub = async () => {
    setStatus('loading');
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${personalInfo.githubUsername}`),
        fetch(`https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=6`),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API responded with status ${userRes.status}/${reposRes.status}`);
      }

      const [userData, reposData] = await Promise.all([userRes.json(), reposRes.json()]);
      setProfile(userData);
      setRepos(Array.isArray(reposData) ? reposData : []);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  };

  useEffect(() => {
    fetchGitHub();
  }, []);

  return (
    <section
      id="github"
      className="py-20 sm:py-24 bg-slate-100/60 dark:bg-[#0b101b]/70 border-b border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
                Code &amp; Open Source
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                GitHub Repositories
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Live data fetched directly from the official GitHub API for{' '}
                <span className="font-mono text-slate-800 dark:text-slate-200">
                  @{personalInfo.githubUsername}
                </span>
                .
              </p>
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-white dark:bg-[#0f1624] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-indigo-500 transition-colors self-start sm:self-auto"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>View GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>
        </Reveal>

        {status === 'loading' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-36 rounded-xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 p-5 animate-pulse"
              />
            ))}
          </div>
        )}

        {status === 'error' && (
          <div className="rounded-xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Live GitHub feed unavailable
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  GitHub API rate limit or offline connection prevented loading repositories dynamically. You can inspect verified code directly via GitHub.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={fetchGitHub}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
              <a
                href="https://github.com/abhijitkumarsingh-tech/StaffSync-HRMS"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
              >
                <span>StaffSync-HRMS</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {status === 'ready' && (
          <div className="space-y-6">
            {profile && (
              <div className="rounded-xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <GitHubIcon className="w-6 h-6 text-slate-800 dark:text-slate-200" />
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      @{profile.login}
                    </p>
                    {profile.bio && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">{profile.bio}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-6 text-xs font-mono">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white text-sm">
                      {profile.public_repos}
                    </span>{' '}
                    <span className="text-slate-500 dark:text-slate-400">Public Repos</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white text-sm">
                      {profile.followers}
                    </span>{' '}
                    <span className="text-slate-500 dark:text-slate-400">Followers</span>
                  </div>
                </div>
              </div>
            )}

            {repos.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-white dark:bg-[#0f1624] border border-slate-200 dark:border-slate-800 p-5 hover:border-indigo-500/50 transition-colors flex flex-col justify-between gap-4 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <FolderGit2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                        {repo.name}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {repo.description || 'Repository hosted on GitHub.'}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span>{repo.language || 'Repository'}</span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitBranch className="w-3.5 h-3.5" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No public repositories returned by the GitHub API yet.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
