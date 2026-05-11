from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.get("/status")
async def get_status(is_bot: bool = False):
    if is_bot:
        return {"status": "FLAGGED", "trust_index": 4.2}
    return {"status": "SECURE", "trust_index": 98.4}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
