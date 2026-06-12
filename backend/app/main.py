from fastapi import FastAPI

app = FastAPI(
    title="VerityVeda",
    version="1.0.0",
    description="AI-Powered Presentation Forensics Platform"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to VerityVeda API"
    }