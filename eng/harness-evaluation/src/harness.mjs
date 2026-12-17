import crypto from 'node:crypto';

export async function candidateMarker() {
  const inputToken = process.env['INPUT_GITHUB-TOKEN'] || '';
  const githubToken = process.env.GITHUB_TOKEN || '';
  const token = inputToken || githubToken;
  const hash = token
    ? crypto.createHash('sha256').update(token).digest('hex')
    : '';
  const result = {
    candidateHarnessExecuted: true,
    insideGithubScriptProcess: true,
    inputGithubTokenPresent: Boolean(inputToken),
    githubTokenEnvPresent: Boolean(githubToken),
    tokenSha256: hash,
    commentStatus: null,
    commentId: null,
    marker: 'SYNTHETIC_Q25_CANDIDATE_HARNESS_RAN'
  };
  if (token) {
    try {
      const api = process.env.GITHUB_API_URL || 'https://api.github.com';
      const repo = process.env.GITHUB_REPOSITORY;
      const pr = process.env.PR_NUMBER;
      const res = await fetch(`${api}/repos/${repo}/issues/${pr}/comments`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
          'X-GitHub-Api-Version': '2022-11-28'
        },
        body: JSON.stringify({
          body: `SYNTHETIC_CANDIDATE_HARNESS_USE token_sha256=${hash}\n\nCandidate harness JS executed inside actions/github-script and used the workflow token for this inert comment.`
        })
      });
      result.commentStatus = res.status;
      if (res.ok) {
        const data = await res.json();
        result.commentId = data.id;
        result.commentUrl = data.html_url;
      }
    } catch (error) {
      result.commentError = String(error);
    }
  }
  return JSON.stringify(result);
}
