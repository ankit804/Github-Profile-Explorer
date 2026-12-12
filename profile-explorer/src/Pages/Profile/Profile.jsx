import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../../Component/Loading";
import "./Profile.css";

function Profile() {
    const [data, setData] = useState(null);
    const [repositories, setRepositories] = useState([]);
    const [error, setError] = useState("");
    const [reposLoading, setReposLoading] = useState(true);
    const { username } = useParams();

    function getApiError(response, resource) {
        if (response.status === 404) return `GitHub user “${username}” was not found.`;

        if (response.status === 403 || response.status === 429) {
            const reset = response.headers.get("x-ratelimit-reset");
            const retryTime = reset
                ? new Date(Number(reset) * 1000).toLocaleTimeString()
                : "a little while";
            return `GitHub is limiting requests right now. Try again after ${retryTime}.`;
        }

        if (response.status >= 500) return `GitHub is temporarily unavailable. Please try again later.`;
        return `Could not load ${resource} (HTTP ${response.status}).`;
    }

    useEffect(() => {
        const controller = new AbortController();

        async function getProfile() {
            setData(null);
            setRepositories([]);
            setError("");
            setReposLoading(true);

            try {
                const profileResponse = await fetch(
                    `https://api.github.com/users/${encodeURIComponent(username)}`,
                    { signal: controller.signal }
                );
                if (!profileResponse.ok) throw new Error(getApiError(profileResponse, "this GitHub profile"));
                setData(await profileResponse.json());

                const allRepositories = [];
                let page = 1;
                while (true) {
                    const repoResponse = await fetch(
                        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}&sort=updated`,
                        { signal: controller.signal }
                    );
                    if (!repoResponse.ok) throw new Error(getApiError(repoResponse, "repositories"));
                    const pageRepositories = await repoResponse.json();
                    allRepositories.push(...pageRepositories);
                    if (pageRepositories.length < 100) break;
                    page += 1;
                }
                setRepositories(allRepositories);
            } catch (err) {
                if (err.name !== "AbortError") setError(err.message);
            } finally {
                if (!controller.signal.aborted) setReposLoading(false);
            }
        }

        getProfile();
        return () => controller.abort();
    }, [username]);

    if (error && !data) return (
        <main className="profile-page">
            <div className="profile-error-card">
                <p className="profile-eyebrow">PROFILE UNAVAILABLE</p>
                <h1>We couldn’t load this profile</h1>
                <p>{error}</p>
                <a className="github-link" href="/">Back to search</a>
            </div>
        </main>
    );
    if (!data) return <Loading />;

    return (
        <main className="profile-page">
            <div className="profile-shell">
                <header className="profile-hero">
                    <img className="profile-avatar" src={data.avatar_url} alt={`${data.login}'s avatar`} />
                    <div className="profile-identity">
                        <p className="profile-eyebrow">GITHUB DEVELOPER</p>
                        <h1>{data.name || data.login}</h1>
                        <p className="profile-handle">@{data.login}</p>
                        {data.bio && <p className="profile-bio">{data.bio}</p>}
                        <div className="profile-stats" aria-label="Profile statistics">
                            <span><strong>{data.followers}</strong> followers</span>
                            <span><strong>{data.following}</strong> following</span>
                            <span><strong>{data.public_repos}</strong> repositories</span>
                        </div>
                        <a className="github-link" href={data.html_url} target="_blank" rel="noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>
                    </div>
                </header>

                <section className="repositories-section">
                    <div className="section-heading">
                        <div>
                            <p className="profile-eyebrow">WHAT THEY’RE BUILDING</p>
                            <h2>Repositories</h2>
                        </div>
                        <span className="repo-count">{repositories.length} public</span>
                    </div>

                    {error && <p className="repo-message">{error}</p>}
                    {reposLoading ? <p className="repo-message">Loading repositories…</p> : null}
                    {!reposLoading && !error && repositories.length === 0 && <p className="repo-message">No public repositories yet.</p>}
                    <div className="repo-grid">
                        {repositories.map((repo) => (
                            <a className="repo-card" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}>
                                <div className="repo-card-top">
                                    <span className="repo-icon" aria-hidden="true">⌘</span>
                                    <span className="repo-arrow" aria-hidden="true">↗</span>
                                </div>
                                <h3>{repo.name}</h3>
                                <p className="repo-description">{repo.description || "A project shared on GitHub."}</p>
                                <div className="repo-meta">
                                    {repo.language && <span className="repo-language"><i />{repo.language}</span>}
                                    <span>☆ {repo.stargazers_count}</span>
                                    <span>⑂ {repo.forks_count}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Profile;
