#!/bin/bash
# Сборка артефактов для Docker. После — закоммитьте и запушьте:
#   git add dist server/target/bff-1.0.0.jar
#   git commit -m "build: artifacts for docker"
#   git push
set -e

echo "Building frontend..."
npm ci
npm run build

echo "Building Java BFF..."
mvn -f server/pom.xml package -q -DskipTests

echo "Done. Commit and push: git add dist server/target/bff-1.0.0.jar && git commit -m 'build' && git push"
