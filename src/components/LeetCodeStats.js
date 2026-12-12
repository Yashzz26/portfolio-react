import React, { useEffect, useState } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import "./LeetCodeStats.css";

const USERNAME = "Yashzz26";
const PROFILE_URL = "https://leetcode.com/u/Yashzz26/";
const formatCount = (value, fallback = "0") => {
  const count = Number(value);
  return Number.isFinite(count) ? count.toLocaleString() : fallback;
};
const QUERY = `
  query userProgress($username: String!, $currentYear: Int!, $previousYear: Int!) {
    matchedUser(username: $username) {
      submitStats {
        acSubmissionNum { difficulty count }
      }
      profile { ranking }
      userCalendar {
        streak
        totalActiveDays
      }
      currentCalendar: userCalendar(year: $currentYear) {
        streak
        totalActiveDays
        submissionCalendar
      }
      previousCalendar: userCalendar(year: $previousYear) {
        submissionCalendar
      }
    }
    allQuestionsCount { difficulty count }
  }
`;

const parseCalendar = (calendar) => {
  if (!calendar) return {};
  try {
    return JSON.parse(calendar);
  } catch {
    return {};
  }
};

const localDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getActivityStats = (calendars, officialStreak, totalActiveDays) => {
  const activity = Object.assign({}, ...calendars.map(parseCalendar));
  const countByDate = Object.entries(activity).reduce((counts, [timestamp, count]) => {
    const dateKey = localDateKey(new Date(Number(timestamp) * 1000));
    counts[dateKey] = (counts[dateKey] || 0) + Number(count);
    return counts;
  }, {});

  const today = new Date();
  const todayKey = localDateKey(today);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  let consecutiveStreak = 0;
  const cursor = countByDate[todayKey] ? today : yesterday;

  while (countByDate[localDateKey(cursor)]) {
    consecutiveStreak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    submissionsToday: countByDate[todayKey] || 0,
    maxStreak: Number(officialStreak) || consecutiveStreak,
    totalActiveDays: Number(totalActiveDays) || Object.keys(countByDate).length,
  };
};

const LeetCodeLogo = () => (
  <svg
    className="lc-brand-svg"
    viewBox="0 0 24 24"
    width="26"
    height="26"
    aria-hidden="true"
  >
    <path
      fill="#FFA116"
      d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0z"
    />
    <path
      fill="#B3B3B3"
      d="M10.617 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"
    />
  </svg>
);

const LeetCodeStats = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const currentYear = new Date().getFullYear();
    fetch("/api/leetcode", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: QUERY,
        variables: {
          username: USERNAME,
          currentYear,
          previousYear: currentYear - 1,
        },
      }),
    })
      .then((response) => {
        if (!response.ok) throw new Error("LeetCode request failed");
        return response.json();
      })
      .then(({ data, errors }) => {
        const user = data && data.matchedUser;
        if (errors || !user) throw new Error("LeetCode profile unavailable");

        const accepted = user.submitStats?.acSubmissionNum || [];
        const available = data.allQuestionsCount || [];
        const getCount = (items, difficulty) =>
          Number(items.find((item) => item.difficulty === difficulty)?.count) || 0;
        const difficulties = ["Easy", "Medium", "Hard"].map((difficulty) => ({
          name: difficulty,
          solved: getCount(accepted, difficulty),
          total: getCount(available, difficulty),
        }));
        const totalSolved = getCount(accepted, "All") ||
          difficulties.reduce((total, item) => total + item.solved, 0);
        const officialStreak =
          user.userCalendar?.streak ?? user.currentCalendar?.streak ?? 0;
        const totalActiveDays =
          user.userCalendar?.totalActiveDays ?? user.currentCalendar?.totalActiveDays ?? 0;
        const activity = getActivityStats(
          [
            user.currentCalendar?.submissionCalendar,
            user.previousCalendar?.submissionCalendar,
          ],
          officialStreak,
          totalActiveDays
        );

        setStats({
          totalSolved,
          ranking: Number(user.profile?.ranking) || null,
          totalQuestions: difficulties.reduce((total, item) => total + item.total, 0),
          difficulties,
          ...activity,
        });
      })
      .catch(() => setError(true));
  }, []);

  return (
    <section
      id="leetcode-stats"
      ref={ref}
      className={`scroll-hidden from-bottom ${isVisible ? "scroll-visible" : ""}`}>
      <h2>LeetCode Progress</h2>
      <div className="lc-panel" aria-live="polite">
        <div className="lc-card-title">LeetCode Dashboard</div>
        {stats ? (
          <>
            <a className="lc-profile-header" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
              <LeetCodeLogo />
              <span className="lc-username">{USERNAME}</span>
              <span className="lc-ranking">
                {stats.ranking ? `#${formatCount(stats.ranking)}` : "Rank unavailable"}
              </span>
            </a>

            <div className="lc-progress-layout">
              <div
                className="lc-total-ring"
                style={{ "--lc-progress": `${Math.min((stats.totalSolved / stats.totalQuestions) * 100, 100)}%` }}
                aria-label={`${stats.totalSolved} problems solved`}>
                <span>{formatCount(stats.totalSolved)}</span>
              </div>

              <div className="lc-difficulty-list">
                {stats.difficulties.map((difficulty) => (
                  <div className={`lc-difficulty lc-${difficulty.name.toLowerCase()}`} key={difficulty.name}>
                    <div className="lc-difficulty-heading">
                      <span>{difficulty.name}</span>
                      <span>{formatCount(difficulty.solved)} / {formatCount(difficulty.total)}</span>
                    </div>
                    <div className="lc-progress-track" aria-label={`${difficulty.name}: ${difficulty.solved} of ${difficulty.total} solved`}>
                      <span style={{ width: `${difficulty.total ? Math.min((difficulty.solved / difficulty.total) * 100, 100) : 0}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lc-activity-row">
              <span><strong>{formatCount(stats.submissionsToday)}</strong> submissions today</span>
              <span><strong>{formatCount(stats.maxStreak)}</strong> day max streak</span>
              <span><strong>{formatCount(stats.totalActiveDays)}</strong> active days</span>
              <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer">View profile ↗</a>
            </div>
            <p className="lc-note">Stats reflect LeetCode’s public calendar (daily Time Travel Ticket streak is private to your signed-in LeetCode header).</p>
          </>
        ) : (
          <p className="lc-message" role={error ? "status" : undefined}>
            {error ? "LeetCode stats are temporarily unavailable." : "Loading LeetCode progress…"}
          </p>
        )}
      </div>
    </section>
  );
};

export default LeetCodeStats;
