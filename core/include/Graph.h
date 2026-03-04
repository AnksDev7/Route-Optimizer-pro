#ifndef GRAPH_H
#define GRAPH_H

#include <vector>
#include <unordered_map>
#include <string>
#include <limits>

struct Node
{
    std::string id;
    double lat;
    double lon;
};

struct Edge
{
    std::string targetId;
    double weight; // Distance in km
};

class Graph
{
private:
    // Maps Node ID to its list of connected Edges
    std::unordered_map<std::string, std::vector<Edge>> adjList;
    // Stores metadata for each node
    std::unordered_map<std::string, Node> nodes;

public:
    void addNode(std::string id, double lat, double lon);
    void addEdge(std::string u, std::string v);

    // The core "Logic" we need for Sprint 1
    std::vector<std::string> findShortestPath(std::string startId, std::string endId);

    // Haversine helper
    static double calculateDistance(double lat1, double lon1, double lat2, double lon2);
};

#endif