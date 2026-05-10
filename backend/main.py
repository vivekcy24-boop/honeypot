from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import time

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

stats = {"honeypot_hits": 0}

@app.get("/health")
def health_check():
    return {"status": "PASS", "hits": stats["honeypot_hits"]}

@app.post("/calculate-entropy")
def calculate(data: dict):
    timings = data.get("timings", [])
    if len(timings) < 2: return {"entropy": 0.85}
    # Calculate simple variance
    intervals = [abs(t2 - t1) for t1, t2 in zip(timings, timings[1:])]
    avg = sum(intervals) / len(intervals)
    variance = sum((x - avg) ** 2 for x in intervals) / len(intervals)
    # Human-like variance gives higher entropy
    score = min(1.0, max(0.05, variance * 500))
    return {"entropy": round(score, 3)}

@app.get("/api/admin/config-backup")
async def honeypot_trap():
    stats["honeypot_hits"] += 1
    return {"status": "unauthorized"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
