#include <napi.h>
#include "../include/Graph.h"

// This function will be called from Node.js
Napi::Value FindShortestPath(const Napi::CallbackInfo &info)
{
    Napi::Env env = info.Env();

    // 1. Parse Input: Expecting an array of nodes and start/end IDs
    Napi::Array inputNodes = info[0].As<Napi::Array>();
    std::string startNode = info[1].As<Napi::String>();
    std::string endNode = info[2].As<Napi::String>();

    Graph g;

    // 2. Populate the Graph
    for (uint32_t i = 0; i < inputNodes.Length(); i++)
    {
        Napi::Object obj = inputNodes.Get(i).As<Napi::Object>();
        std::string id = obj.Get("id").As<Napi::String>();
        double lat = obj.Get("lat").As<Napi::Number>();
        double lon = obj.Get("lng").As<Napi::Number>();
        g.addNode(id, lat, lon);
    }

    // For this RAD prototype, let's auto-connect all nodes (Complete Graph)
    // In a real app, you'd load specific road segments here.
    for (uint32_t i = 0; i < inputNodes.Length(); i++)
    {
        for (uint32_t j = i + 1; j < inputNodes.Length(); j++)
        {
            std::string u = inputNodes.Get(i).As<Napi::Object>().Get("id").As<Napi::String>();
            std::string v = inputNodes.Get(j).As<Napi::Object>().Get("id").As<Napi::String>();
            g.addEdge(u, v);
        }
    }

    // 3. Execute Dijkstra
    std::vector<std::string> path = g.findShortestPath(startNode, endNode);

    // 4. Convert C++ vector back to JS Array
    Napi::Array result = Napi::Array::New(env, path.size());
    for (size_t i = 0; i < path.size(); i++)
    {
        result.Set(i, Napi::String::New(env, path[i]));
    }

    return result;
}

Napi::Value SolveTSP(const Napi::CallbackInfo &info)
{
    Napi::Env env = info.Env();
    Napi::Array inputNodes = info[0].As<Napi::Array>();
    std::string startNode = info[1].As<Napi::String>();

    Graph g;
    for (uint32_t i = 0; i < inputNodes.Length(); i++)
    {
        Napi::Object obj = inputNodes.Get(i).As<Napi::Object>();
        g.addNode(obj.Get("id").As<Napi::String>(),
                  obj.Get("lat").As<Napi::Number>(),
                  obj.Get("lng").As<Napi::Number>());
    }

    std::vector<std::string> tour = g.solveTSP(startNode);

    Napi::Array result = Napi::Array::New(env, tour.size());
    for (size_t i = 0; i < tour.size(); i++)
    {
        result.Set(i, Napi::String::New(env, tour[i]));
    }
    return result;
}

// Initialize the Addon
Napi::Object Init(Napi::Env env, Napi::Object exports)
{
    // In your Init function, add:
    exports.Set(Napi::String::New(env, "findShortestPath"),
                Napi::Function::New(env, FindShortestPath));
    exports.Set(Napi::String::New(env, "solveTSP"),
                Napi::Function::New(env, SolveTSP));

    return exports;
}

NODE_API_MODULE(route_engine, Init)
