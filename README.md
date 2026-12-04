# HerRights-AI
An AI-powered bilingual workplace rights awareness and assistance platform for working women in India, providing legal information, interactive complaint guidance, chatbot support and access to trusted legal resources in English and Malayalam.
## Live Project Website

[Click here to access HerRights-AI](https://febaraphael.github.io/HerRights-AI/)


## Main features

- English and Malayalam interface with a remembered language preference
- Light and dark themes
- Workplace harassment, equal-pay and maternity-benefits awareness pages
- Knowledge-based HerRights AI Assistant prototype
- Step-by-step complaint guidance
- Local complaint-letter generator with copy, edit, download and print actions
- Searchable official legal-resource directory
- Local anonymous feedback and awareness quiz
- Local prototype dashboard
- Privacy and legal disclaimers
- Responsive desktop and mobile layout

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- JSON locale and legal knowledge files
- Browser local storage
- Static hosting compatible with GitHub Pages

No backend, paid API or environment variable is required for the prototype.

## Folder structure

```text
HerRights-AI/
├── index.html
├── rights.html
├── chatbot.html
├── complaint.html
├── resources.html
├── about.html
├── feedback.html
├── privacy.html
├── css/style.css
├── js/
│   ├── main.js
│   ├── language.js
│   ├── chatbot.js
│   ├── complaint.js
│   └── feedback.js
├── data/
│   ├── legal-knowledge.json
│   └── locales/
│       ├── en.json
│       └── ml.json
├── assets/
└── README.md
```

## Preview in GitHub Codespaces

1. Open the repository in Codespaces.
2. Run in the terminal:

```bash
cd /workspaces/HerRights-AI
python3 -m http.server 8000
```

3. Open the Ports panel or follow the forwarded-port notification.
4. Open port `8000`.
5. Open `/index.html` from the forwarded URL.

Stop the server with `Ctrl+C`.

## Deploy with GitHub Pages

1. Commit and push the repository to GitHub with your approval.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the default branch and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

Relative links and assets are configured for repository-root hosting.

## Assistant and integrations

The current assistant is explicitly a knowledge-based prototype. It matches questions to entries in `data/legal-knowledge.json` and is not live generative AI.

For a future Microsoft Copilot Studio integration:

1. Create and configure a Copilot Studio agent.
2. Keep API credentials and service secrets in a secure backend or approved integration layer.
3. Never place keys or passwords in JavaScript or public GitHub files.
4. Add an external-AI disclosure before sending chat text.
5. Send only necessary input and never send identity documents or unnecessary personal information.
6. Provide a consent layer and retain the local assistant as an alternative.

Power Automate may later support approved feedback collection or professional-referral workflows. It must not submit complaints or share data without informed consent.

## Prototype limitations

- This is general legal awareness, not professional legal advice.
- Malayalam translations and legal content require human legal review.
- The assistant uses local keyword matching, not natural-language or generative AI.
- Feedback and quiz values remain in the current browser only.
- Complaint guidance does not submit complaints or make eligibility determinations.
- The letter generator produces sample text that may need professional review.
- External links should be verified again before public deployment.

## Legal review requirements

Before public deployment, a qualified professional should verify:

- Current commencement and applicability of the POSH Act, Code on Wages and Code on Social Security
- Applicable rules and notifications
- Eligibility criteria and complaint procedures
- Internal Committee and Local Committee requirements
- External legal references and official URLs
- Malayalam translations
- Privacy and disclaimer wording

Do not fabricate penalties, deadlines or eligibility requirements.
