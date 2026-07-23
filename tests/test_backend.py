import unittest

from backend.core.engine import Engine
from backend.frameworks.loader import FrameworkLoader


class BackendContractTests(unittest.TestCase):
    def test_engine_generates_an_optimized_prompt(self):
        engine = Engine()
        result = engine.optimize("Write a blog post about AI trends")

        self.assertIn("optimized_prompt", result)
        self.assertEqual(result["framework_used"], "CO-STAR")
        self.assertIn("Context:", result["optimized_prompt"])

    def test_simple_translation_uses_no_framework(self):
        engine = Engine()
        result = engine.optimize("Translate 'Good morning' into German")

        self.assertEqual(result["framework_used"], "No Framework Required")
        self.assertIn("German", result["optimized_prompt"])

    def test_manual_mode_honors_the_selected_framework(self):
        engine = Engine()
        result = engine.optimize("Write a short email to a client", mode="manual", selected_framework="RTF")

        self.assertEqual(result["framework_used"], "RTF")
        self.assertIn("Role:", result["optimized_prompt"])

    def test_framework_loader_discovers_the_documented_framework_catalog(self):
        frameworks = FrameworkLoader().load()

        self.assertGreaterEqual(len(frameworks), 15)


if __name__ == "__main__":
    unittest.main()
