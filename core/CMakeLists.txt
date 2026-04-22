# CMakeLists.txt - Cross-Platform Build Configuration for Route Optimizer C++ Engine
# 
# NOTE: This file is for cross-platform compilation (Linux, macOS, Windows with Visual Studio)
# For Windows development with Node.js, the project uses binding.gyp instead (node-gyp)
#
# PURPOSE:
# - Define project structure and dependencies
# - Configure compiler flags and optimizations
# - Enable code testing and linting
# - Provide alternative build system to node-gyp
#
# WHEN TO USE:
# - Linux/Unix systems: cmake .. && make
# - macOS: cmake .. && make (or use Clion IDE with CMake)
# - Windows: Use with Visual Studio Generator (requires CMake 3.14+)
#   Example: cmake -G "Visual Studio 17 2022" ..

cmake_minimum_required(VERSION 3.14)
project(route_optimizer_engine VERSION 1.0.0 LANGUAGES CXX)

# Set C++ Standard
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Add source files
set(SOURCES
    src/Graph.cpp
    include/Graph.h
)

# Create library
add_library(route_engine STATIC ${SOURCES})

# Include directories
target_include_directories(route_engine PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)

# Compiler flags for optimization and warnings
if(MSVC)
    # Visual Studio
    target_compile_options(route_engine PRIVATE /W4 /WX /O2)
else()
    # GCC/Clang
    target_compile_options(route_engine PRIVATE -Wall -Wextra -Wpedantic -O3)
endif()

# Optional: Enable testing
enable_testing()

# Optional: Add tests subdirectory if tests exist
if(EXISTS "${CMAKE_CURRENT_SOURCE_DIR}/tests/CMakeLists.txt")
    add_subdirectory(tests)
endif()

# Installation rules (optional)
install(TARGETS route_engine
    LIBRARY DESTINATION lib
    ARCHIVE DESTINATION lib
    RUNTIME DESTINATION bin
)
install(DIRECTORY include/ DESTINATION include/route_optimizer)

# Print build information
message(STATUS "Route Optimizer Engine Configuration:")
message(STATUS "  C++ Standard: ${CMAKE_CXX_STANDARD}")
message(STATUS "  BuildType: ${CMAKE_BUILD_TYPE}")
message(STATUS "  Generator: ${CMAKE_GENERATOR}")
