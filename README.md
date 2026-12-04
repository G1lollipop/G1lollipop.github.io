# Hongbo Yu — Engineering Portfolio

A one-page site for recruiters and hiring managers: who I am, what I'm looking for, where I've worked, and what I've built, with each result linked to the benchmark or evaluation behind it.

**Live site:** [g1lollipop.github.io](https://g1lollipop.github.io/)

## What's on the page

1. **At a glance**: target role and availability, education, internships, focus and core stack, plus four headline results.
2. **Strengths**: backend services, distributed systems and applied AI, each with proof.
3. **Experience**: Autoagents (agent development) and Aqumon (backend development).
4. **Projects**: Atlas, FitCore and LSM-KV, with links to code, benchmarks, failure tests and evaluations.
5. **Skills, education and contact**, with the resume PDF one click away from anywhere on the page.

The numbers on the page match the resume in `assets/Hongbo_Yu_Resume.pdf`. When the resume changes, update both.

## How it is built

Plain HTML and CSS: `index.html` holds the content and `styles.css` the layout, including mobile, focus and print styles. There is no JavaScript and no build step.

To preview locally, run `python -m http.server 8765` from the repository root and open `http://localhost:8765`.

## Publishing

GitHub Pages serves the repository root on the `master` branch at [g1lollipop.github.io](https://g1lollipop.github.io/).
