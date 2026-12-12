# AzurePrep

A free, open-source AZ-900 practice exam application built with React and Vite. It runs entirely in the browser and is designed for deployment to Cloudflare Pages' free static hosting tier.

## Features

- 500 source-provided AZ-900 questions across three domains.
- 60-question randomized exam attempts, sampled without replacement with guaranteed coverage of all three domains (proportional 16 / 23 / 21 allocation).
- Shuffled question order and answer-option order on each attempt.
- True/False questions retained in their original two-choice format.
- Question grid, progress indicator, back/forward navigation, and submission confirmation.
- Score summary, domain breakdown, and configurable 70% practice benchmark.
- Review filters for all, incorrect, correct, and unanswered questions.
- Persistent active exam and completed history using browser `localStorage`.
- Responsive desktop, tablet, and mobile interface.
- No backend, database, login, API keys, analytics, or external API calls.

## Question-bank import note

The supplied CSV contains 500 rows with the expected four columns and domain totals:

| Domain | Questions |
|---|---:|
| Cloud concepts | 135 |
| Azure architecture and services | 190 |
| Azure management and governance | 175 |
| **Total** | **500** |

**Important source-format finding:** 399 rows contain four A–D options. 101 rows are explicitly written as True/False statements and have `TRUE`/`FALSE` in the Answer column, with no A–D options. AzurePrep preserves these 101 as two-choice True/False questions instead of inventing two distractors. All original question wording, correct-answer labels, and explanations are retained. This is the only faithful interpretation of the supplied CSV; the bank therefore has 399 four-option questions and 101 two-option questions.

The original CSV's answer field for multiple-choice items identifies the correct A–D label. The question text is split into its stem and option text at the embedded A), B), C), and D) markers. IDs are stable row-based identifiers (`az900-001` through `az900-500`).

## Technology stack

- React 18
- Vite 6
- JavaScript / JSX
- CSS
- JSON question bank
- Browser `localStorage`
- GitHub + Cloudflare Pages

## Repository structure

```text
azureprep/
├── public/
│   ├── _redirects
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── QuestionCard.jsx
│   │   ├── ExamProgress.jsx
│   │   ├── QuestionNavigation.jsx
│   │   ├── ResultsDashboard.jsx
│   │   └── ExplanationCard.jsx
│   ├── data/
│   │   ├── questions.json
│   │   └── import-audit.json
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Exam.jsx
│   │   └── Review.jsx
│   ├── utils/
│   │   ├── randomize.js
│   │   ├── scoring.js
│   │   ├── storage.js
│   │   └── validation.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── scripts/
│   ├── validate-questions.js
│   └── test-core.js
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── LICENSE
```

## Local installation

Requires Node.js 18+ and npm.

```bash
npm install
npm run validate:questions
npm run test:core
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

Vite writes the static site to `dist/`.

## Question validation

```bash
npm run validate:questions
npm run test:core
```

The validator checks row count, unique IDs, domains, question text, choice count by question type, correct-answer membership, and explanations. It also checks for duplicate question stems. The source has 500 unique question strings.

## Question bank format

Questions are stored in `src/data/questions.json`. Each object includes:

- `id`
- `domain`
- `type` (`multiple-choice` or `true-false`)
- `question`
- `options` (four options for multiple-choice; two for True/False)
- `correctAnswer` (the option label)
- `explanation`

Question content remains separate from application code so the bank can be updated independently. Do not apply the application's MIT license to question content unless the rights holder explicitly chooses to do so. The original question-bank owner retains all rights not expressly licensed.

## Browser storage and privacy

Completed attempts and an in-progress exam are stored locally in the visitor's browser. No user information is transmitted. Clearing browser site data also clears locally saved attempts. The Review page includes a control to clear saved attempt history.

## Screenshots

Add screenshots here after deployment, for example:

- `docs/screenshots/home.png`
- `docs/screenshots/exam.png`
- `docs/screenshots/results.png`
- `docs/screenshots/review.png`

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Keep question content changes source-backed and preserve its licensing.
4. Run `npm run validate:questions` and `npm run build`.
5. Open a pull request describing the change.

## GitHub publishing

Create an empty GitHub repository named `azureprep`, then from the project directory:

```bash
git init
git add .
git commit -m "Initial AzurePrep release"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/azureprep.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not commit `node_modules/` or `dist/`.

## Cloudflare Pages deployment

1. Sign in to Cloudflare.
2. Open **Workers & Pages**.
3. Select **Create application** and then **Pages**.
4. Choose **Connect to Git** and authorize GitHub if prompted.
5. Select the `azureprep` repository.
6. Configure the build:
   - **Framework preset:** Vite (or None)
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
7. Save and deploy.
8. Cloudflare provides a `*.pages.dev` URL when the build completes.

Every push to the configured production branch triggers a new deployment. Pull requests and other branches can be configured as preview deployments.

The included `public/_redirects` file rewrites application paths to `index.html`, so client-side routes continue to work after a refresh.

### Custom domain later

In the Pages project, open **Custom domains**, choose **Set up a custom domain**, and follow Cloudflare's DNS instructions. A custom domain is optional; the generated `pages.dev` domain works without one.

## License

The application source code is licensed under the MIT License in `LICENSE`. The question bank and explanations are excluded from that license and remain subject to the rights of their original owner.

## Disclaimer

AzurePrep is an independent educational resource. It is not affiliated with, sponsored by, or endorsed by Microsoft. Microsoft, Azure, and AZ-900 are trademarks of the Microsoft group of companies. Practice scores are not guarantees of performance on the official certification exam.
