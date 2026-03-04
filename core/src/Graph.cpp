#include "../include/Graph.h"
#include <cmath>
#include <queue>
#include <algorithm>
#include <iostream>

#define EARTH_RADIUS_KM 6371.0

// Helper: Convert degrees to radians
double toRadians(double degree)
{
    return degree * (M_PI / 180.0);
}

// Task 1.2: Haversine Implementation
double Graph::calculateDistance(double lat1, double lon1, double lat2, double lon2)
{
    double dLat = toRadians(lat2 - lat1);
    double dLon = toRadians(lon2 - lon1);

    double a = std::pow(std::sin(dLat / 2), 2) +
               std::cos(toRadians(lat1)) * std::cos(toRadians(lat2)) *
                   std::pow(std::sin(dLon / 2), 2);

    double c = 2 * std::atan2(std::sqrt(a), std::sqrt(1 - a));
    return EARTH_RADIUS_KM * c;
}

void Graph::addNode(std::string id, double lat, double lon)
{
    nodes[id] = {id, lat, lon};
}

void Graph::addEdge(std::string u, std::string v)
{
    if (nodes.find(u) != nodes.end() && nodes.find(v) != nodes.end())
    {
        double weight = calculateDistance(nodes[u].lat, nodes[u].lon, nodes[v].lat, nodes[v].lon);
        adjList[u].push_back({v, weight});
        adjList[v].push_back({u, weight}); // Assuming undirected road network
    }
}

// Task 1.1: Dijkstra's Algorithm
std::vector<std::string> Graph::findShortestPath(std::string startId, std::string endId)
{
    std::unordered_map<std::string, double> distances;
    std::unordered_map<std::string, std::string> previous;

    // Priority queue to store {distance, nodeID}
    auto compare = [](std::pair<double, std::string> a, std::pair<double, std::string> b)
    {
        return a.first > b.first;
    };
    std::priority_queue<std::pair<double, std::string>, std::vector<std::pair<double, std::string>>, decltype(compare)> pq(compare);

    // Initialize distances
    for (auto const &[id, node] : nodes)
    {
        distances[id] = std::numeric_limits<double>::infinity();
    }

    distances[startId] = 0;
    pq.push({0, startId});

    while (!pq.empty())
    {
        std::string u = pq.top().second;
        pq.pop();

        if (u == endId)
            break; // Optimization: stop if we reached the destination

        for (auto &edge : adjList[u])
        {
            double alt = distances[u] + edge.weight;
            if (alt < distances[edge.targetId])
            {
                distances[edge.targetId] = alt;
                previous[edge.targetId] = u;
                pq.push({alt, edge.targetId});
            }
        }
    }

    // Backtrack to find the path
    std::vector<std::string> path;
    for (std::string at = endId; at != ""; at = previous[at])
    {
        path.push_back(at);
        if (at == startId)
            break;
    }
    std::reverse(path.begin(), path.end());

    if (path.front() != startId)
        return {}; // No path found
    return path;
}