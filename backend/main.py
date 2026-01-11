"""
Backend API for Pipeline Analysis

Endpoint:
POST /pipelines/parse

Response format:
{ num_nodes: int, num_edges: int, is_dag: bool }
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Dict
import networkx as nx

app = FastAPI(
    title="Pipeline Graph Analyzer API",
    version="1.0",
    description="Analyzes pipeline graphs to determine if they form a Directed Acyclic Graph (DAG)"
)

# Allow frontend to communicate with backend during local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- Models ----------

class NodeData(BaseModel):
    id: str
    nodeType: str

    class Config:
        extra = "allow"


class Node(BaseModel):
    id: str
    type: str = Field(..., description="Node type")
    position: Dict[str, float]
    data: NodeData


class Edge(BaseModel):
    source: str = Field(..., description="Source node ID")
    target: str = Field(..., description="Target node ID")


class PipelineRequest(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


# ---------- Core Logic ----------

def analyze_pipeline_graph(nodes: List[Node], edges: List[Edge]) -> dict:
    # Basic counts required by the assignment
    num_nodes = len(nodes)
    num_edges = len(edges)

    # An empty or edge-less graph cannot contain cycles
    if num_nodes == 0 or num_edges == 0:
        return {
            "num_nodes": num_nodes,
            "num_edges": num_edges,
            "is_dag": True
        }

    # Extract node IDs to build the graph
    node_ids = [node.id for node in nodes]

    # Create a directed graph from nodes and edges
    graph = nx.DiGraph()
    graph.add_nodes_from(node_ids)

    for edge in edges:
        # Only add edges that reference existing nodes
        if edge.source in node_ids and edge.target in node_ids:
            graph.add_edge(edge.source, edge.target)

    # Check whether the graph contains any cycles
    is_dag = nx.is_directed_acyclic_graph(graph)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }



# ---------- API Endpoints or Routes ----------

@app.get("/")
def health_check():
    """Simple health check endpoint"""
    return {"status": "healthy", "message": "Pipeline Graph Analyzer API is running"}


@app.post("/pipelines/parse", response_model=PipelineResponse)
def parse_pipeline(pipeline: PipelineRequest):
    try:
        return analyze_pipeline_graph(pipeline.nodes, pipeline.edges)
    except Exception as e:
        # This ensures frontend always gets {num_nodes, num_edges, is_dag}
        return {
            "num_nodes": len(pipeline.nodes) if hasattr(pipeline, 'nodes') else 0,
            "num_edges": len(pipeline.edges) if hasattr(pipeline, 'edges') else 0,
            "is_dag": False  # On any error, assume it's not a DAG
        }


# ---------- Server Startup ----------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)