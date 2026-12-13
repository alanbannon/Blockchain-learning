# Web3 Learning Lab

Version 2.1 — Blockchain Learning Assistant.

**[Launch the learning platform](https://alanbannon.github.io/Blockchain-learning/)**

Learn. Experiment. Understand. Practical blockchain education for curious adults without programming experience.

## Integrated Learner’s Handbook — Edition 1

[Open the handbook](https://alanbannon.github.io/Blockchain-learning/handbook.html). Includes 13 chapters, 90 day-aligned sessions, 77 original expanded explanations, 77 worked examples and practice tasks with model answers, 77 interactive checks, 13 conceptual diagrams, 13 review case studies and 110 contextual links into the existing laboratory tabs or glossary. Search lessons, jump to chapters, reveal answers, and use Print / save PDF for the browser-generated A4 edition. Course and handbook link to each other by day; use the course assessment to record progress. Handbook written answers are self-assessed and temporary.

## Learning facilities
- 90-day self-paced course, 13 modules, 77 guided lessons, 13 review days and 166 assessment question appearances.
- 8 foundation lessons and 94 searchable glossary terms in 6 categories.
- Flashcards, targeted revision, randomised knowledge quizzes, repeatable course assessments and browser-local progress.
- 10 fictional security scenarios with feedback and best-score tracking.
- AI tutor prompt builder for separate ChatGPT sessions (topic and level selection, editable prompt, copy and open ChatGPT).

## 12 interactive laboratory activities
1. SHA-256 message hashing.
2. Construct, tamper with and rebuild a hash-linked blockchain.
3. Simplified proof-of-work mining.
4. Merkle tree construction using domain-separated SHA-256 hashes.
5. Five-node toy majority voting between two histories.
6. Virtual wallet with three fictional accounts, fee accounting, transfer preview, confirmation and local transaction history.
7. Constant-product AMM swap quotes, fees, execution shortfall and simulated reserve updates.
8. Collateralised lending, health factor and liquidation threshold.
9. Liquidity provider comparison with simply holding assets (impermanent loss, excluding fees).
10. Stablecoin redemption stress test.
11. Fictional NFT-style artwork certificate registry.
12. Local text/file integrity verification.

## Use and publication
The site is hosted on GitHub Pages from main, root folder. No installation or API key is needed. To run locally, download index.html, labs-v2.js and handbook.html into the same folder and open index.html in a modern browser. Web Crypto SHA-256 requires a compatible secure context; HTTPS hosting is recommended. Clipboard access may be restricted; manual copying is available.

## Safety and limitations
These are simplified educational models, not real blockchain protocols or financial services. No cryptocurrency, actual wallet addresses, secrets, or real transactions are requested. NFT certificates are not minted or independently timestamped on-chain; a matching hash is evidence of content integrity, not proof of authorship, ownership or copyright. Selected files are hashed locally (10 MB limit). Simulated ledger, pool and certificate data reset on reload. This is not investment advice.

The AI tutor prepares a prompt for ChatGPT in a separate tab, not an embedded model. ChatGPT access and usage limits apply separately. Learning records are stored locally in the browser and are not automatically sent to ChatGPT. Progress from earlier releases is retained where available; clearing browser storage removes it. Course completion is not a formal qualification.

## Files
- index.html — core learning material, interface, 90-day course, basic laboratory.
- labs-v2.js — simulation controllers, security assessment and AI tutor.
- handbook.html — integrated, standalone printable handbook.
- handbook-data.js — original supplemental lesson notes used to create the static handbook; update both when revising content.

## Verification
Handbook day links and lab-tab destinations, 13 diagrams, 77 interactive checks and JavaScript syntax verified; correct and incorrect feedback tested using simulated DOM. Actual browser navigation, print pagination, deployment and independent technical proofreading remain to be checked.

JavaScript syntax and element references checked. Simulated DOM tests passed for wallet accounting, duplicate and insufficient-balance handling, constant-product quotes and reserves, lending and liquidity calculations, stablecoin redemption, consensus voting, security scoring, tutor prompt creation, course compatibility and progress reset. Merkle and certificate control flow tested with a mock digest; browser Web Crypto execution and actual live Pages deployment require separate verification.
