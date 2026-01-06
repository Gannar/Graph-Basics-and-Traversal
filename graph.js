// =========================
// Graph Class (Adjacency List)
// =========================
class Graph {
  constructor(isDirected = false) {
    this.adjList = {};
    this.isDirected = isDirected;
  }

  // Add a vertex if it doesn't exist
  addVertex(vertex) {
    if (!this.adjList[vertex]) {
      this.adjList[vertex] = [];
    }
  }

  // Add an edge
  addEdge(u, v) {
    this.addVertex(u);
    this.addVertex(v);

    this.adjList[u].push(v);

    // If graph is undirected, add reverse edge
    if (!this.isDirected) {
      this.adjList[v].push(u);
    }
  }

  // Remove an edge
  removeEdge(u, v) {
    if (this.adjList[u]) {
      this.adjList[u] = this.adjList[u].filter(
        neighbor => neighbor !== v
      );
    }

    if (!this.isDirected && this.adjList[v]) {
      this.adjList[v] = this.adjList[v].filter(
        neighbor => neighbor !== u
      );
    }
  }

  // Check if an edge exists
  hasEdge(u, v) {
    return this.adjList[u]?.includes(v) || false;
  }

  // Print the graph
  printGraph() {
    console.log("Graph adjacency list:");
    for (let vertex in this.adjList) {
      console.log(`${vertex} -> ${this.adjList[vertex].join(", ")}`);
    }
  }

  // =========================
  // Depth-First Search (DFS)
  // =========================
  dfs(start) {
    const visited = {};
    const result = [];

    const dfsHelper = (vertex) => {
      if (!vertex) return;

      visited[vertex] = true;
      result.push(vertex);

      for (let neighbor of this.adjList[vertex]) {
        if (!visited[neighbor]) {
          dfsHelper(neighbor);
        }
      }
    };

    dfsHelper(start);
    console.log("DFS Traversal:", result.join(" -> "));
  }

  // =========================
  // Breadth-First Search (BFS)
  // =========================
  bfs(start) {
    const visited = {};
    const queue = [];
    const result = [];

    visited[start] = true;
    queue.push(start);

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (let neighbor of this.adjList[vertex]) {
        if (!visited[neighbor]) {
          visited[neighbor] = true;
          queue.push(neighbor);
        }
      }
    }

    console.log("BFS Traversal:", result.join(" -> "));
  }
}

// =========================
// TESTING THE GRAPH
// =========================

// Create an undirected graph
const graph = new Graph(false);

// Add edges (at least 3 vertices)
graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "D");

// Print graph
graph.printGraph();

// Check edges
console.log("Has edge A-B:", graph.hasEdge("A", "B"));
console.log("Has edge B-C:", graph.hasEdge("B", "C"));

// DFS and BFS Traversals
graph.dfs("A");
graph.bfs("A");

// Remove an edge and print again
graph.removeEdge("A", "B");
console.log("\nAfter removing edge A-B:");
graph.printGraph();
