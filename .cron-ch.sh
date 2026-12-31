#!/usr/bin/env bash
# usage: bash .cron-ch.sh <startLineInSource> <endLineInSource> <outfile>
cd "C:/Users/Admin/development/westmarch"
sed -n "$1,$2p" .tmp-books/loTR_full.txt > ".tmp-books/$3"
wc -l ".tmp-books/$3"
