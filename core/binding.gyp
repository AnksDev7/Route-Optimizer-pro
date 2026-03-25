{
  "targets": [
    {
      "target_name": "route_engine",
      "cflags!": [ "-fno-exceptions" ],
      "cflags_cc!": [ "-fno-exceptions" ],
      "sources": [ 
        "./src/Graph.cpp", 
        "./bindings/addon.cpp" 
      ],
      "include_dirs": [
        "<!@(node -p \"require('node-addon-api').include\")",
        "./include"
      ],
      "dependencies": [
        "<!(node -p \"require('node-addon-api').gyp\")"
      ],
      'defines': [ 'NAPI_DISABLE_CPP_EXCEPTIONS', '_USE_MATH_DEFINES' ]
    }
  ]
}