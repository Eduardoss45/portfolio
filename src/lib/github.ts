import 'server-only';

interface GitHubFileResponse {
  content: string;
  encoding: string;
}

interface GitHubErrorResponse {
  message?: string;
}

const GITHUB_API_URL = 'https://api.github.com';
const GITHUB_API_VERSION = '2022-11-28';

function getGitHubConfig() {
  const owner = process.env.GITHUB_DATA_OWNER;
  const repository = process.env.GITHUB_DATA_REPO;
  const token = process.env.GITHUB_TOKEN;

  if (!owner || !repository) {
    throw new Error(
      'Missing GitHub configuration: GITHUB_DATA_OWNER and GITHUB_DATA_REPO are required.'
    );
  }

  return { owner, repository, token };
}

export async function fetchGitHubFile<T>(path: string): Promise<T> {
  const { owner, repository, token } = getGitHubConfig();

  const encodedPath = path.split('/').map(encodeURIComponent).join('/');

  const url = `${GITHUB_API_URL}/repos/${owner}/${repository}/contents/${encodedPath}`;

  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': GITHUB_API_VERSION,
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    let message = `GitHub API request failed with status ${response.status}.`;

    try {
      const error = (await response.json()) as GitHubErrorResponse;
      if (error.message) {
        message = error.message;
      }
    } catch {}

    throw new Error(`Failed to fetch "${path}": ${message}`);
  }

  const file = (await response.json()) as GitHubFileResponse;

  if (file.encoding !== 'base64' || !file.content) {
    throw new Error(`Invalid GitHub response for "${path}".`);
  }

  const content = Buffer.from(file.content, 'base64').toString('utf-8');

  try {
    return JSON.parse(content) as T;
  } catch {
    throw new Error(`Invalid JSON content in "${path}".`);
  }
}
