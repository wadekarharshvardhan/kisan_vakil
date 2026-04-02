from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.analyze import router as analyze_router
from routes.history import router as history_router
import uvicorn

app = FastAPI(
    title="Kisan Vakil Backend",
    description="Scalable, AI-powered agricultural contract analysis system for Bharat's farmers.",
    version="1.0.0"
)

# CORS configuration to allow access from local/production frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routes
app.include_router(analyze_router, prefix="/api", tags=["Analysis"])
app.include_router(history_router, prefix="/api", tags=["History"])

@app.get("/")
async def root():
    return {
        "status": "online",
        "service": "Kisan Vakil AI Intelligence System",
        "region": "Bharat"
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
