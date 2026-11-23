const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";

module.exports = async function leetcode(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const response = await fetch(LEETCODE_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com/",
        "User-Agent": "Mozilla/5.0 portfolio-leetcode-stats",
      },
      body: JSON.stringify(req.body),
    });
    const body = await response.json();
    return res.status(response.status).json(body);
  } catch {
    return res.status(502).json({ error: "Unable to reach LeetCode right now" });
  }
};
