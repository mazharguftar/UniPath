import unittest
from unittest.mock import patch

from app import app


class AdmissionTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()
        self.marks = dict(matric_obtained=90, matric_total=100,
                          inter_obtained=80, inter_total=100, entry_test_marks=120)

    @patch("app.query", return_value=[])
    def test_fallback_without_closing_record(self, query):
        response = self.client.post("/api/predict-admission", json=self.marks)
        self.assertEqual(response.status_code, 200)
        result = response.get_json()
        self.assertEqual(result["aggregate"], 73)
        self.assertIsNone(result["closing_merit_last_year"])

    @patch("app.query", return_value=[])
    @patch("app.query_one")
    def test_department_formula_and_closing_boundary(self, query_one, query):
        query_one.side_effect = [
            dict(matric_weightage=10, fsc_weightage=40, entry_test_weightage=50),
            dict(closing=68),
        ]
        result = self.client.post("/api/predict-admission", json={
            **self.marks, "university_id": "1", "department": "AI"
        }).get_json()
        self.assertEqual(result["aggregate"], 71)
        self.assertEqual(result["chance"], "High")
