#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/../.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
swiftc -target wasm32-unknown-none-wasm -enable-experimental-feature Embedded \
  -parse-as-library -wmo -Osize -Xfrontend -function-sections \
  -Xfrontend -disable-stack-protector -emit-object swift/reader/*.swift -o "$tmp/search.o"
wasm-ld --no-entry --export=rank_page --export=open_question --export=open_library --export=open_page \
  --export=turn_page --export=reader_back --export=screen_kind --export=screen_item \
  --export=screen_page --export=screen_question --export=screen_citation --export=__heap_base --export-memory \
  --gc-sections --strip-all "$tmp/search.o" -o public/projects/rag-scholar/page-search.wasm
