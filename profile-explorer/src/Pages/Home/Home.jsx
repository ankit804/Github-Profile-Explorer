import { useState } from "react";
import "./Home.css";
import { FaSearch } from "react-icons/fa";
import Notfound from "../../Component/Notfound";

function Home() {
    const [user, setUser] = useState("");
    const [data, setData] = useState(null);
    const [error, setError] = useState("");

async function searchUser() {
    const username = user.trim();

    if (!username) {
        setError("Please enter a GitHub username.");
        return;
    }

    setError("");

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
    }
}

    return (
        <main>
            <h1 className="maintext">Explore Github Profiles.</h1>
            <p className="below-text">
                Discover developers and their work.
            </p>

            <div className="main">
                <input
                    type="text"
                    className="search-user"
                    placeholder="Enter the username..."
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                />

                <button onClick={searchUser}>
                    <span>
                        <FaSearch />
                    </span>
                </button>
            </div>

            {data && (
                <div className="each-card" key={data.id}>
                    <img
                        src={data.avatar_url}
                        alt="avatar"
                    />

                    <h1>{data.name}</h1>
                    <h2>{data.login}</h2>

                    <a href={`/profile/${data.login}`}>
                        View Profile
                    </a>
                </div>
            )}

            {error && <Notfound error={error} />}
        </main>
    );
}

export default Home;