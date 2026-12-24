from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="LiveGIS API")

# 允许前端访问（开发阶段）
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Item(BaseModel):
    name: str
    description: str | None = None


@app.get("/")
def hello():
    return {"message": "hello"}


@app.get("/greet/{SHikan}")
def greet(name: str):
    return {"message":f"你好，SHikan"}


@app.post("/items")
def create_item(item: Item):
    return {"received": item}