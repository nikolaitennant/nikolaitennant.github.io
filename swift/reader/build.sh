#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/../.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
swiftc -target wasm32-unknown-none-wasm -enable-experimental-feature Embedded \
  -parse-as-library -wmo -Osize -Xfrontend -function-sections \
  -Xfrontend -disable-stack-protector -emit-object swift/reader/PageSearch.swift -o "$tmp/search.o"
wasm-ld --no-entry --export=rank_page --export=__heap_base --export-memory \
  --gc-sections --strip-all "$tmp/search.o" -o public/projects/rag-scholar/page-search.wasm
