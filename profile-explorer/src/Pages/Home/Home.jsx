import { useState } from "react";
import "./Home.css";
import { FaSearch } from "react-icons/fa";
import Notfound from "../../Component/Notfound";

function Home() {
    const [user, setUser] = useState("");
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

async function searchUser(event) {
    event.preventDefault();
    const username = user.trim();

    if (!username) {
        setError("Please enter a GitHub username.");
        return;
    }

    setError("");
    setData(null);
    setLoading(true);

    try {
        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (response.status === 404) {
            throw new Error("GitHub user not found.");
        }

        if (response.status === 403 || response.status === 429) {
            const remaining = response.headers.get("x-ratelimit-remaining");
            const reset = response.headers.get("x-ratelimit-reset");

            if (remaining === "0" && reset) {
                const resetTime = new Date(Number(reset) * 1000);
                throw new Error(
                    `Rate limit exceeded. Try again after ${resetTime.toLocaleTimeString()}.`
                );
            }

            throw new Error("GitHub rate limit exceeded. Please try again later.");
        }

        if (!response.ok) {
            throw new Error("Something went wrong. Please try again.");
        }

        const info = await response.json();
        setData(info);

    } catch (err) {
        setError(err.message);
        setData(null);
    } finally {
        setLoading(false);
    }
}

    return (
        <main className="home-page">
            <section className="home-hero">
                <p className="home-eyebrow">GITHUB PROFILE EXPLORER</p>
                <h1 className="maintext">Find your next favorite developer.</h1>
                <p className="below-text">
                    Search a GitHub username to discover their profile and public projects.
                </p>

            <form className="main" onSubmit={searchUser}>
                <input
                    type="text"
                    className="search-user"
                    placeholder="Try a username, like octocat"
                    aria-label="GitHub username"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={39}
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                />

                <button type="submit" disabled={loading} aria-label="Search GitHub profiles" aria-live="polite">
                    {loading ? "Searching..." : <><FaSearch /> <span>Search</span></>}
                </button>
            </form>
            </section>

            {data && (
                <section className="each-card" key={data.id} aria-label="GitHub profile result">
                    <img
                        src={data.avatar_url}
                        alt={`${data.login}'s avatar`}
                    />

                    <div className="result-copy">
                        <p className="result-label">PROFILE FOUND</p>
                        <h2>{data.name || data.login}</h2>
                        <p className="result-login">@{data.login}</p>
                        {data.bio && <p className="result-bio">{data.bio}</p>}
                        <p className="result-stats">{data.followers} followers <span>·</span> {data.public_repos} public repositories</p>
                    </div>

                    <a className="result-link" href={`/profile/${data.login}`}>
                        View Profile
                    </a>
                </section>
            )}

            {error && <div role="alert"><Notfound error={error} /></div>}
        </main>
    );
}

export default Home;
