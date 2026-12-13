import { Link } from "react-router-dom";
import "./About.css";

function About() {
    return (
        <main className="about-page">
            <section className="about-intro">
                <p className="about-label">ABOUT PROFILE EXPLORER</p>
                <h1>Discover the people behind the code.</h1>
                <p className="about-lead">
                    Profile Explorer makes it easy to look up a GitHub developer
                    and get a quick view of their public work.
                </p>
                <Link className="about-button" to="/">Explore a profile</Link>
            </section>

            <section className="about-details" aria-label="What you can do">
                <article className="about-card">
                    <h2>Search a developer</h2>
                    <p>Enter a GitHub username to find a profile in a few seconds.</p>
                </article>
                <article className="about-card">
                    <h2>Get the highlights</h2>
                    <p>See profile details like a short bio, followers, and repository count.</p>
                </article>
                <article className="about-card">
                    <h2>Browse public work</h2>
                    <p>Explore repository descriptions, languages, stars, and forks.</p>
                </article>
            </section>

            <p className="about-note">Profile information and repositories are provided by GitHub.</p>
        </main>
    );
}

export default About;
