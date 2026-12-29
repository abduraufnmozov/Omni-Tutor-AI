# OmniTutor AI

OmniTutor is a Python web app that generates multiple-choice study quizzes with a local Qwen3 model through Ollama. No Gemini key, cloud API, or Python package installation is required.

## Run locally on Windows

1. Install Python 3.10 or newer.
2. Install [Ollama](https://ollama.com/download) and open a new terminal.
3. Download the model once: `ollama pull qwen3:4b` (about 2.5 GB). CPU-only computers may take a little longer to generate quizzes.
4. In the project folder, run `python server.py`.
5. Open <http://localhost:3000>.

If `ollama` is not recognized after installation, restart VS Code and open a new terminal. The demo quiz works even if Ollama is not running. To stop the web server, press `Ctrl+C` in its terminal.

Run the Python tests with `python -m unittest -v`.

The local model can take time on a CPU and may make mistakes. Check important study answers against a trusted source.

## Server settings and limits

- `HOST`, `PORT`, `OLLAMA_HOST`, `OLLAMA_MODEL` are environment variables.
- `ALLOWED_HOSTS` (default `localhost,127.0.0.1,::1`): add your IP or domain if you expose the server, otherwise it answers 421.
- `GET /health` reports server and Ollama status. `POST /api/quiz` streams progress with `Accept: text/event-stream`.
- Limits: 10 requests per minute per IP, 2 generations at once, identical requests cached for 10 minutes.
- There is no login or HTTPS. Do not expose it to the internet without a reverse proxy that adds both.

## MVP scope

- Saved quiz sessions in the browser. Topic-based quizzes, with grade and language selection.
- Four answer options, immediate feedback, and explanations.
- Uzbek, English, and Russian quiz content.
- A sample quiz that works without the local model.

Image-based lesson import, accounts, saved learning history, and voice conversations are not included yet.
