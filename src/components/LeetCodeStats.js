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
      currentCalendar: userCalendar(year: $currentYear) { submissionCalendar }
      previousCalendar: userCalendar(year: $previousYear) { submissionCalendar }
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

const getActivityStats = (calendars) => {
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
  let streak = 0;
  const cursor = countByDate[todayKey] ? today : yesterday;

  while (countByDate[localDateKey(cursor)]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { submissionsToday: countByDate[todayKey] || 0, streak };
};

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
        const activity = getActivityStats([
          user.currentCalendar?.submissionCalendar,
          user.previousCalendar?.submissionCalendar,
        ]);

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
              <span className="lc-brand-mark" aria-hidden="true"><i /></span>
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
              <span><strong>{formatCount(stats.streak)}</strong> day current streak</span>
              <a href={PROFILE_URL} target="_blank" rel="noopener noreferrer">View profile ↗</a>
            </div>
            <p className="lc-note">Daily activity counts submissions. LeetCode does not provide a public accepted-solve count by day.</p>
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
