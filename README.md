# UniPath

UniPath is a student project for exploring university admissions in Pakistan. The repository contains a Next.js interface, a Flask API and PostgreSQL queries for admission formulas and historical merit lists.

## Follow an admission estimate

```mermaid
flowchart TD
  A[Admission form] --> B[Flask admission API]
  B --> C[(PostgreSQL)]
  C --> B
  B --> D[Weighted aggregate and historical comparison]
```

The [API](app.py) converts school marks to percentages and assumes the entry test is out of 200. It looks up stored weights for the university and department. Its fallback weights are 10% matric, 50% intermediate and 40% entry test. The High, Moderate and Low labels compare the result to the historical closing score. Missing history currently returns Moderate. These labels have no calibrated probability attached.

The [standalone widget](components/dashboard/merit-calculator.tsx) uses a separate 10/40/50 formula on three inputs out of 1100. Some [dashboard cards](components/dashboard/university-cards.tsx) and [chat answers](components/dashboard/ai-chatbot.tsx) contain sample values. Check current official prospectuses before relying on a formula.

## Run locally

Clone this repository and enter its root directory. For the API, install Python 3.12, create and activate a virtual environment, then run:

```sh
pip install -r requirements.txt
python -m unittest discover -s tests
python app.py
```

The root API endpoint returns a health response. Database-backed endpoints require a PostgreSQL database with the expected schema and records. See [.env.example](.env.example) for configuration. The tests exercise the Flask endpoint with mocked database reads.

In a second terminal, run `npm install` and `npm run dev` for the Next.js interface. See [.env.local.example](.env.local.example) for frontend settings. The repository includes deployment configuration for [Render](render.yaml) and [Vercel](vercel.json).
