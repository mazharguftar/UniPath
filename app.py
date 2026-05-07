"""
UniPath Flask Backend
Connects Next.js frontend to PostgreSQL (Supabase or local).
Run: python app.py  (or  gunicorn app:app)
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
import psycopg2
import psycopg2.extras
import os
import re
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", os.getenv("FRONTEND_URL", "*")])

# ─── DB Connection ─────────────────────────────────────────────────────────────
def get_db():
    return psycopg2.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=os.getenv("DB_PORT", "5432"),
        dbname=os.getenv("DB_NAME", "unipath"),
        user=os.getenv("DB_USER", "postgres"),
        password=os.getenv("DB_PASSWORD", ""),
        cursor_factory=psycopg2.extras.RealDictCursor
    )

def query(sql, params=None):
    conn = get_db()
    try:
        cur = conn.cursor()
        cur.execute(sql, params or [])
        rows = cur.fetchall()
        return [dict(r) for r in rows]
    finally:
        conn.close()

def query_one(sql, params=None):
    rows = query(sql, params)
    return rows[0] if rows else None

# ─── Health Check ──────────────────────────────────────────────────────────────
@app.route("/")
def health():
    return jsonify({"status": "ok", "app": "UniPath API"})

# ─── Filter Options ────────────────────────────────────────────────────────────
@app.route("/api/filter-options")
def filter_options():
    cities      = query("SELECT city_name FROM locations ORDER BY city_name")
    provinces   = query("SELECT province_name FROM provinces ORDER BY province_name")
    departments = query("SELECT dept_name FROM departments ORDER BY dept_name")
    universities = query("SELECT uni_id::TEXT AS id, uni_name AS name FROM university WHERE is_active=TRUE ORDER BY uni_name")
    years = query(
        "SELECT DISTINCT merit_year AS year FROM merit_list ORDER BY merit_year DESC"
    )
    return jsonify({
        "cities":       [r["city_name"]      for r in cities],
        "provinces":    [r["province_name"]  for r in provinces],
        "departments":  [r["dept_name"]      for r in departments],
        "universities": universities,
        "years":        [r["year"]           for r in years],
    })

# ─── Universities ──────────────────────────────────────────────────────────────
@app.route("/api/universities")
def universities():
    search    = request.args.get("search", "").strip()
    city      = request.args.get("city", "").strip()
    uni_type  = request.args.get("type", "").strip()
    dept      = request.args.get("department", "").strip()
    no_math   = request.args.get("without_math", "").strip()
    status    = request.args.get("status", "").strip()
    sort      = request.args.get("sort", "name").strip()

    sql = """
        SELECT
            u.uni_id::TEXT                         AS id,
            u.uni_name                             AS name,
            LOWER(REGEXP_REPLACE(u.uni_name,' ','-','g')) AS slug,
            u.logo_url                             AS logo,
            NULL::TEXT                             AS image,
            l.city_name                            AS city,
            p.province_name                        AS province,
            u.sector                               AS type,
            NULL::INT                              AS ranking,
            (
                SELECT MAX(a.deadline)
                FROM admission a
                WHERE a.uni_id = u.uni_id AND a.is_open = TRUE
            )                                      AS deadline,
            CASE
                WHEN EXISTS(
                    SELECT 1 FROM admission a2
                    WHERE a2.uni_id = u.uni_id AND a2.is_open = TRUE
                      AND a2.deadline >= CURRENT_DATE
                ) THEN 'Open'
                WHEN EXISTS(
                    SELECT 1 FROM admission a3
                    WHERE a3.uni_id = u.uni_id AND a3.is_open = TRUE
                      AND a3.deadline BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '7 days'
                ) THEN 'Closing Soon'
                ELSE 'Closed'
            END                                    AS admission_status,
            u.website                              AS official_apply_link,
            COALESCE(
                (SELECT bool_or(ud.allows_non_math_students)
                 FROM university_departments ud WHERE ud.uni_id = u.uni_id),
                FALSE
            )                                      AS without_math,
            (
                SELECT CONCAT(
                    MIN(ml.merit_closing_score)::TEXT, '%%–',
                    MAX(ml.merit_closing_score)::TEXT, '%%'
                )
                FROM merit_list ml
                WHERE ml.uni_id = u.uni_id
                  AND ml.merit_year = (
                      SELECT MAX(ml2.merit_year) FROM merit_list ml2 WHERE ml2.uni_id=u.uni_id
                  )
            )                                      AS merit,
            EXISTS(
                SELECT 1 FROM scholarship_availability sa
                JOIN scholarship sc ON sa.scholarship_id=sc.scholarship_id
                WHERE sa.uni_id=u.uni_id AND sc.is_open=TRUE
            )                                      AS scholarship_available
        FROM university u
        JOIN locations l ON u.location_id = l.location_id
        JOIN provinces p ON l.province_id  = p.province_id
        WHERE u.is_active = TRUE
    """
    params = []

    if search:
        sql += " AND (u.uni_name ILIKE %s OR l.city_name ILIKE %s)"
        params += [f"%{search}%", f"%{search}%"]
    if city:
        sql += " AND l.city_name ILIKE %s"
        params.append(f"%{city}%")
    if uni_type:
        sql += " AND u.sector = %s"
        params.append(uni_type)
    if dept:
        sql += """ AND EXISTS(
            SELECT 1 FROM university_departments ud
            JOIN departments d ON ud.dept_id=d.dept_id
            WHERE ud.uni_id=u.uni_id AND d.dept_name ILIKE %s
        )"""
        params.append(f"%{dept}%")
    if no_math == "true":
        sql += """ AND EXISTS(
            SELECT 1 FROM university_departments ud2
            WHERE ud2.uni_id=u.uni_id AND ud2.allows_non_math_students=TRUE
        )"""
    if status == "Open":
        sql += " AND EXISTS(SELECT 1 FROM admission a WHERE a.uni_id=u.uni_id AND a.is_open=TRUE)"
    elif status == "Closed":
        sql += " AND NOT EXISTS(SELECT 1 FROM admission a WHERE a.uni_id=u.uni_id AND a.is_open=TRUE)"

    order = {
        "name":     "u.uni_name ASC",
        "deadline": "deadline DESC NULLS LAST",
        "merit":    "u.uni_name ASC",
    }.get(sort, "u.uni_name ASC")
    sql += f" ORDER BY {order}"

    return jsonify(query(sql, params))

# ─── University Departments ────────────────────────────────────────────────────
@app.route("/api/universities/<uni_id>/departments")
def university_departments(uni_id):
    rows = query("""
        SELECT
            ud.dept_id::TEXT AS id,
            ud.uni_id::TEXT  AS university_id,
            d.dept_name      AS department_name,
            'Bachelor'       AS degree_type,
            CASE WHEN ud.allows_non_math_students
                 THEN 'Open to non-math students'
                 ELSE 'Math required' END AS eligibility
        FROM university_departments ud
        JOIN departments d ON ud.dept_id = d.dept_id
        WHERE ud.uni_id = %s
        ORDER BY d.dept_name
    """, [uni_id])
    return jsonify(rows)

# ─── Scholarships ──────────────────────────────────────────────────────────────
@app.route("/api/scholarships")
def scholarships():
    search    = request.args.get("search", "").strip()
    province  = request.args.get("province", "").strip()
    sch_type  = request.args.get("scholarship_type", "").strip()
    fund_type = request.args.get("funding_type", "").strip()
    elig_type = request.args.get("eligibility_type", "").strip()
    dept      = request.args.get("department", "").strip()
    status    = request.args.get("status", "").strip()
    sort      = request.args.get("sort", "deadline").strip()

    sql = """
        SELECT
            s.scholarship_id::TEXT          AS id,
            s.title,
            LOWER(REGEXP_REPLACE(s.title,' ','-','g')) AS slug,
            NULL::TEXT                      AS image,
            COALESCE(
                (SELECT u.uni_name FROM scholarship_availability sa
                 JOIN university u ON sa.uni_id=u.uni_id
                 WHERE sa.scholarship_id=s.scholarship_id LIMIT 1),
                'Multiple Universities'
            )                               AS university_name,
            NULL::TEXT                      AS logo,
            p.province_name                 AS province,
            COALESCE(
                (SELECT l.city_name FROM scholarship_availability sa
                 JOIN university u ON sa.uni_id=u.uni_id
                 JOIN locations l ON u.location_id=l.location_id
                 WHERE sa.scholarship_id=s.scholarship_id LIMIT 1),
                'Nationwide'
            )                               AS city,
            s.scholarship_type,
            'Partial'                       AS funding_type,
            s.scholarship_type              AS eligibility_type,
            'General'                       AS department,
            s.amount_pkr::TEXT              AS amount,
            s.eligible_criteria             AS benefits,
            s.deadline::TEXT                AS deadline,
            s.apply_link,
            CASE WHEN s.is_open THEN 'Open' ELSE 'Closed' END AS status,
            FALSE                           AS featured
        FROM scholarship s
        LEFT JOIN provinces p ON s.province_id = p.province_id
        WHERE 1=1
    """
    params = []

    if search:
        sql += " AND s.title ILIKE %s"
        params.append(f"%{search}%")
    if province:
        sql += " AND p.province_name ILIKE %s"
        params.append(f"%{province}%")
    if sch_type:
        sql += " AND s.scholarship_type = %s"
        params.append(sch_type)
    if elig_type:
        sql += " AND s.scholarship_type = %s"
        params.append(elig_type)
    if status == "Open":
        sql += " AND s.is_open = TRUE"
    elif status == "Closed":
        sql += " AND s.is_open = FALSE"

    order = {
        "deadline": "s.deadline ASC NULLS LAST",
        "amount":   "s.amount_pkr DESC NULLS LAST",
        "title":    "s.title ASC",
    }.get(sort, "s.deadline ASC NULLS LAST")
    sql += f" ORDER BY {order}"

    return jsonify(query(sql, params))

# ─── Scholarship Trends ────────────────────────────────────────────────────────
@app.route("/api/scholarships/<scholarship_id>/trends")
def scholarship_trends(scholarship_id):
    # We don't have a trends table in the schema — return mock trend from merit_list data
    rows = query("""
        SELECT
            s.scholarship_id::TEXT AS id,
            s.scholarship_id::TEXT AS scholarship_id,
            EXTRACT(YEAR FROM CURRENT_DATE)::INT AS year,
            0 AS average_selected_aggregate,
            0 AS minimum_selected_aggregate
        FROM scholarship s
        WHERE s.scholarship_id = %s
    """, [scholarship_id])
    return jsonify(rows)

# ─── Merit Lists ───────────────────────────────────────────────────────────────
@app.route("/api/merit-lists")
def merit_lists():
    search   = request.args.get("search", "").strip()
    uni_name = request.args.get("university", "").strip()
    dept     = request.args.get("department", "").strip()
    city     = request.args.get("city", "").strip()
    year     = request.args.get("year", "").strip()
    uni_type = request.args.get("university_type", "").strip()
    sort     = request.args.get("sort", "closing_merit").strip()

    sql = """
        SELECT
            ml.list_id::TEXT            AS id,
            ml.uni_id::TEXT             AS university_id,
            u.uni_name                  AS university_name,
            l.city_name                 AS campus,
            d.dept_name                 AS department,
            l.city_name                 AS city,
            p.province_name             AS province,
            u.sector                    AS university_type,
            ml.merit_year               AS year,
            COALESCE(
                LAG(ml.merit_closing_score) OVER (
                    PARTITION BY ml.uni_id, ml.dept_id ORDER BY ml.merit_year
                ), ml.merit_closing_score
            )                           AS opening_merit,
            ml.merit_closing_score      AS closing_merit,
            CASE
                WHEN ml.merit_closing_score > LAG(ml.merit_closing_score) OVER (
                    PARTITION BY ml.uni_id, ml.dept_id ORDER BY ml.merit_year
                ) THEN 'Increasing'
                WHEN ml.merit_closing_score < LAG(ml.merit_closing_score) OVER (
                    PARTITION BY ml.uni_id, ml.dept_id ORDER BY ml.merit_year
                ) THEN 'Decreasing'
                ELSE 'Stable'
            END                         AS merit_trend,
            CASE WHEN EXISTS(
                SELECT 1 FROM admission a
                WHERE a.uni_id=u.uni_id AND a.is_open=TRUE
            ) THEN 'Open' ELSE 'Closed' END AS status
        FROM merit_list ml
        JOIN university u  ON ml.uni_id  = u.uni_id
        JOIN departments d ON ml.dept_id = d.dept_id
        JOIN locations l   ON u.location_id = l.location_id
        JOIN provinces p   ON l.province_id  = p.province_id
        WHERE 1=1
    """
    params = []

    if search:
        sql += " AND (u.uni_name ILIKE %s OR d.dept_name ILIKE %s)"
        params += [f"%{search}%", f"%{search}%"]
    if uni_name:
        sql += " AND u.uni_name ILIKE %s"
        params.append(f"%{uni_name}%")
    if dept:
        sql += " AND d.dept_name ILIKE %s"
        params.append(f"%{dept}%")
    if city:
        sql += " AND l.city_name ILIKE %s"
        params.append(f"%{city}%")
    if year:
        sql += " AND ml.merit_year = %s"
        params.append(int(year))
    if uni_type:
        sql += " AND u.sector = %s"
        params.append(uni_type)

    # wrap in subquery so window functions work in WHERE
    full_sql = f"""
        SELECT * FROM ({sql}) AS sub
        ORDER BY {
            {
                'closing_merit': 'closing_merit DESC',
                'university':    'university_name ASC',
                'department':    'department ASC',
                'year':          'year DESC',
            }.get(sort, 'closing_merit DESC')
        }
    """
    return jsonify(query(full_sql, params))

# ─── Formulas ──────────────────────────────────────────────────────────────────
@app.route("/api/formulas")
def formulas():
    uni_id = request.args.get("university_id", "").strip()
    sql = """
        SELECT
            ua.formula_id::TEXT         AS id,
            ua.uni_id::TEXT             AS university_id,
            COALESCE(d.dept_name,'All') AS department,
            ua.matric_weightage         AS matric_weight,
            ua.fsc_weightage            AS inter_weight,
            0                           AS olevel_weight,
            0                           AS alevel_weight,
            ua.entry_test_weightage     AS entry_test_weight
        FROM university_aggregate ua
        LEFT JOIN departments d ON ua.dept_id = d.dept_id
        WHERE 1=1
    """
    params = []
    if uni_id:
        sql += " AND ua.uni_id = %s"
        params.append(uni_id)
    sql += " ORDER BY ua.effective_year DESC"
    return jsonify(query(sql, params))

# ─── Admission Predictor ───────────────────────────────────────────────────────
@app.route("/api/predict-admission", methods=["POST"])
def predict_admission():
    data = request.get_json() or {}

    qual = data.get("qualification_type", "matric_fsc")
    uni_id  = data.get("university_id")
    dept    = data.get("department", "")

    # Calculate percentages
    if qual == "matric_fsc":
        matric_pct = safe_pct(data.get("matric_obtained"), data.get("matric_total"))
        inter_pct  = safe_pct(data.get("inter_obtained"),  data.get("inter_total"))
    else:
        matric_pct = safe_pct(data.get("olevel_obtained"), data.get("olevel_total"))
        inter_pct  = safe_pct(data.get("alevel_obtained"), data.get("alevel_total"))

    entry_pct = safe_pct(data.get("entry_test_marks"), 200)  # default total 200

    # Get formula for this uni+dept
    formula = query_one("""
        SELECT ua.*, COALESCE(d.dept_name,'All') AS dept_name
        FROM university_aggregate ua
        LEFT JOIN departments d ON ua.dept_id = d.dept_id
        WHERE ua.uni_id = %s
        AND (d.dept_name ILIKE %s OR ua.dept_id IS NULL)
        ORDER BY ua.effective_year DESC, ua.dept_id NULLS LAST
        LIMIT 1
    """, [uni_id, f"%{dept}%"]) if uni_id else None

    if not formula:
        # Default weightage: 10% matric, 50% inter, 40% test
        matric_w, inter_w, test_w = 10, 50, 40
    else:
        matric_w = float(formula["matric_weightage"])
        inter_w  = float(formula["fsc_weightage"])
        test_w   = float(formula["entry_test_weightage"])

    aggregate = round(
        (matric_pct * matric_w / 100) +
        (inter_pct  * inter_w  / 100) +
        (entry_pct  * test_w   / 100),
        2
    )

    # Get last closing merit for this uni+dept
    merit = query_one("""
        SELECT ml.merit_closing_score AS closing, ml.merit_year
        FROM merit_list ml
        JOIN departments d ON ml.dept_id=d.dept_id
        WHERE ml.uni_id=%s AND d.dept_name ILIKE %s
        ORDER BY ml.merit_year DESC
        LIMIT 1
    """, [uni_id, f"%{dept}%"]) if uni_id else None

    closing = float(merit["closing"]) if merit else None

    if closing is None:
        chance = "Moderate"
        chance_msg = "Not enough historical data. Your aggregate looks reasonable."
    elif aggregate >= closing + 3:
        chance = "High"
        chance_msg = f"Your aggregate ({aggregate}%) is well above last year's closing merit ({closing}%)."
    elif aggregate >= closing - 3:
        chance = "Moderate"
        chance_msg = f"Your aggregate ({aggregate}%) is close to last year's closing merit ({closing}%)."
    else:
        chance = "Low"
        chance_msg = f"Your aggregate ({aggregate}%) is below last year's closing merit ({closing}%). Consider other options."

    # Merit trend data
    trend_rows = query("""
        SELECT ml.merit_year AS year, ml.merit_closing_score AS closing_merit
        FROM merit_list ml
        JOIN departments d ON ml.dept_id=d.dept_id
        WHERE ml.uni_id=%s AND d.dept_name ILIKE %s
        ORDER BY ml.merit_year ASC
    """, [uni_id, f"%{dept}%"]) if uni_id else []

    # Safe universities (where aggregate is comfortably above closing)
    safe_unis = query("""
        SELECT DISTINCT u.uni_name AS name, d.dept_name AS department, l.city_name AS city
        FROM merit_list ml
        JOIN university u  ON ml.uni_id=u.uni_id
        JOIN departments d ON ml.dept_id=d.dept_id
        JOIN locations l   ON u.location_id=l.location_id
        WHERE ml.merit_closing_score <= %s - 3
          AND d.dept_name ILIKE %s
          AND u.is_active=TRUE
        ORDER BY ml.merit_closing_score DESC
        LIMIT 5
    """, [aggregate, f"%{dept}%"])

    insights = []
    if entry_pct < 50:
        insights.append("Your entry test score is below 50%. Improving it will significantly boost your aggregate.")
    if inter_pct < 60:
        insights.append("Your FSc/A-Level marks have the highest weightage — focus on boosting this.")
    if aggregate >= 75:
        insights.append("Strong aggregate! You qualify for most merit-based scholarships.")
    if not insights:
        insights.append("Keep preparing — consistency is key to admission success.")

    return jsonify({
        "aggregate": aggregate,
        "chance": chance,
        "chance_message": chance_msg,
        "closing_merit_last_year": closing,
        "merit_trend": "Stable",
        "minimum_entry_test_required": None,
        "formula_breakdown": {
            "matric": round(matric_pct * matric_w / 100, 2),
            "inter":  round(inter_pct  * inter_w  / 100, 2),
            "entry_test": round(entry_pct * test_w / 100, 2),
        },
        "trend_data": [{"year": r["year"], "closing_merit": float(r["closing_merit"])} for r in trend_rows],
        "safe_universities": safe_unis,
        "insights": insights,
    })

# ─── Scholarship Predictor ─────────────────────────────────────────────────────
@app.route("/api/predict-scholarship", methods=["POST"])
def predict_scholarship():
    data = request.get_json() or {}
    qual = data.get("qualification_type", "matric_fsc")

    if qual == "matric_fsc":
        matric_pct = safe_pct(data.get("matric_obtained"), data.get("matric_total"))
        inter_pct  = safe_pct(data.get("inter_obtained"),  data.get("inter_total"))
    else:
        matric_pct = safe_pct(data.get("olevel_obtained"), data.get("olevel_total"))
        inter_pct  = safe_pct(data.get("alevel_obtained"), data.get("alevel_total"))

    entry_pct = safe_pct(data.get("entry_test_marks"), 200)
    aggregate = round(
        (matric_pct * 10 / 100) +
        (inter_pct  * 50 / 100) +
        (entry_pct  * 40 / 100),
        2
    )

    prefs = data.get("scholarship_preferences", [])
    dept  = data.get("interested_department", "")

    scholarships = query("""
        SELECT
            s.scholarship_id::TEXT AS id,
            s.title,
            LOWER(REGEXP_REPLACE(s.title,' ','-','g')) AS slug,
            NULL::TEXT AS image,
            s.scholarship_type,
            'Partial' AS funding_type,
            s.scholarship_type AS eligibility_type,
            s.amount_pkr::TEXT AS amount,
            s.eligible_criteria AS benefits,
            s.deadline::TEXT AS deadline,
            s.apply_link,
            s.is_open,
            CASE WHEN s.is_open THEN 'Open' ELSE 'Closed' END AS status,
            FALSE AS featured,
            p.province_name AS province,
            'Nationwide' AS city,
            'Multiple Universities' AS university_name,
            NULL::TEXT AS logo,
            'General' AS department
        FROM scholarship s
        LEFT JOIN provinces p ON s.province_id=p.province_id
        WHERE s.is_open=TRUE
        ORDER BY s.deadline ASC NULLS LAST
        LIMIT 20
    """)

    recommended = []
    for sch in scholarships:
        sch_type = sch.get("scholarship_type", "")
        if sch_type == "Merit":
            if aggregate >= 80:
                chance, score, msg = "High", 90, "Excellent aggregate for merit scholarship."
            elif aggregate >= 70:
                chance, score, msg = "Moderate", 60, "Good aggregate. You may qualify."
            else:
                chance, score, msg = "Low", 30, "Merit scholarships typically require 70%+ aggregate."
        elif sch_type == "Need-Based":
            chance, score, msg = "Moderate", 55, "Need-based — prepare supporting financial documents."
        else:
            chance, score, msg = "Moderate", 50, "Check eligibility criteria carefully."

        recommended.append({
            "scholarship": sch,
            "chance": chance,
            "message": msg,
            "eligibility_score": score,
        })

    recommended.sort(key=lambda x: x["eligibility_score"], reverse=True)

    return jsonify({
        "aggregate": aggregate,
        "recommended": recommended[:10],
    })

# ─── Chatbot ───────────────────────────────────────────────────────────────────
@app.route("/api/chat", methods=["POST"])
def chat():
    data    = request.get_json() or {}
    message = data.get("message", "").strip().lower()

    # Simple rule-based chatbot (no external AI key needed)
    cards = []
    reply = ""

    if any(w in message for w in ["university", "college", "uni"]):
        unis = query("""
            SELECT u.uni_name, l.city_name, u.sector
            FROM university u
            JOIN locations l ON u.location_id=l.location_id
            WHERE u.is_active=TRUE
            ORDER BY u.uni_name
            LIMIT 5
        """)
        reply = f"Here are some universities I found. Currently we have {len(unis)} in our database. Use the Universities page for full search & filters."
        cards = [{"name": r["uni_name"], "city": r["city_name"], "type": r["sector"]} for r in unis]

    elif any(w in message for w in ["scholarship", "funding", "stipend"]):
        schs = query("""
            SELECT s.title, s.scholarship_type, s.deadline::TEXT
            FROM scholarship s WHERE s.is_open=TRUE
            ORDER BY s.deadline ASC NULLS LAST LIMIT 5
        """)
        reply = "Here are some open scholarships. Visit the Scholarships page for full details and filters."
        cards = [{"title": r["title"], "type": r["scholarship_type"], "deadline": r["deadline"]} for r in schs]

    elif any(w in message for w in ["merit", "aggregate", "closing"]):
        reply = "To check merit lists, go to the Merit List page. You can filter by university, department, city, and year. The Admission Predictor page calculates your aggregate automatically!"

    elif any(w in message for w in ["ecat", "mdcat", "nat", "nts", "test"]):
        reply = "Entry tests like ECAT, MDCAT, and NTS-NAT are key for admissions. Use the Admission Predictor to see how your score affects your aggregate for different universities."

    elif any(w in message for w in ["hello", "hi", "salam", "help"]):
        reply = "Assalam o Alaikum! 👋 I'm UniPath AI. I can help you find universities, scholarships, merit lists, and predict your admission chances. What would you like to know?"

    else:
        reply = "I can help you with:\n• University search & info\n• Scholarship listings\n• Merit list data\n• Admission aggregate prediction\n\nTry asking: 'Show me top universities' or 'Any open scholarships?'"

    return jsonify({"reply": reply, "cards": cards})

# ─── Helper ────────────────────────────────────────────────────────────────────
def safe_pct(obtained, total):
    try:
        o, t = float(obtained), float(total)
        if t <= 0:
            return 0.0
        return round((o / t) * 100, 2)
    except (TypeError, ValueError, ZeroDivisionError):
        return 0.0

# ─── Error Handlers ────────────────────────────────────────────────────────────
@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Not found"}), 404

@app.errorhandler(500)
def server_error(e):
    return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)

# ─── AUTH ROUTES ────────────────────────────────────────────────────────────────
import jwt
import bcrypt
import datetime

SECRET_KEY = os.getenv("JWT_SECRET_KEY", "unipath-secret-change-in-production")

def generate_token(user_id: int, email: str, role_id: int) -> str:
    payload = {
        "user_id": user_id,
        "email": email,
        "role_id": role_id,
        "exp": datetime.datetime.utcnow() + datetime.timedelta(days=7)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")

def decode_token(token: str) -> dict:
    return jwt.decode(token, SECRET_KEY, algorithms=["HS256"])

def require_auth(f):
    from functools import wraps
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get("Authorization", "")
        if not auth_header.startswith("Bearer "):
            return jsonify({"error": "No token provided"}), 401
        try:
            token = auth_header.split(" ")[1]
            payload = decode_token(token)
            request.user = payload
        except Exception:
            return jsonify({"error": "Invalid or expired token"}), 401
        return f(*args, **kwargs)
    return decorated


@app.route("/api/auth/signup", methods=["POST"])
def auth_signup():
    data = request.get_json() or {}
    full_name = data.get("full_name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not full_name or len(full_name) < 2:
        return jsonify({"error": "Full name must be at least 2 characters"}), 400
    if not email or not re.match(r'^[^\s@]+@[^\s@]+\.[^\s@]+$', email):
        return jsonify({"error": "Valid email is required"}), 400
    if not password or len(password) < 8:
        return jsonify({"error": "Password must be at least 8 characters"}), 400

    # Check duplicate email
    existing = query_one("SELECT user_id FROM users WHERE LOWER(email)=%s", [email])
    if existing:
        return jsonify({"error": "Email already registered"}), 409

    # Hash password
    pw_hash = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

    conn = get_db()
    try:
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO users (full_name, email, password_hash, role_id, is_active) VALUES (%s, %s, %s, 3, TRUE) RETURNING user_id",
            [full_name, email, pw_hash]
        )
        user_id = cur.fetchone()["user_id"]
        conn.commit()
    finally:
        conn.close()

    token = generate_token(user_id, email, 3)
    return jsonify({
        "access_token": token,
        "user": {"user_id": user_id, "full_name": full_name, "email": email, "role_id": 3}
    }), 201


@app.route("/api/auth/login", methods=["POST"])
def auth_login():
    data = request.get_json() or {}
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    user = query_one(
        "SELECT user_id, full_name, email, password_hash, role_id, is_active, locked_until FROM users WHERE LOWER(email)=%s",
        [email]
    )
    if not user:
        return jsonify({"error": "Invalid email or password"}), 401

    if not user["is_active"]:
        return jsonify({"error": "Account is inactive"}), 403

    if user["locked_until"] and user["locked_until"] > datetime.datetime.now(datetime.timezone.utc):
        return jsonify({"error": f"Account locked until {user['locked_until']}"}), 403

    if not bcrypt.checkpw(password.encode(), user["password_hash"].encode()):
        return jsonify({"error": "Invalid email or password"}), 401

    token = generate_token(user["user_id"], user["email"], user["role_id"])
    return jsonify({
        "access_token": token,
        "user": {"user_id": user["user_id"], "full_name": user["full_name"], "email": user["email"], "role_id": user["role_id"]}
    })


@app.route("/api/auth/profile")
@require_auth
def auth_profile():
    user = query_one(
        "SELECT user_id, full_name, email, role_id, is_active, created_at FROM users WHERE user_id=%s",
        [request.user["user_id"]]
    )
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify(user)


@app.route("/api/auth/logout", methods=["POST"])
@require_auth
def auth_logout():
    return jsonify({"message": "Logged out successfully"})
