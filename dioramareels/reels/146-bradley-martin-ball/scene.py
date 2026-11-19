import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "cinematic"))
from elite_scene import build_film  # noqa: E402,F401  (the film is all in script.json)
