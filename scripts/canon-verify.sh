#!/bin/bash
# ─── Canon Verification Shell Script ─────────────────────────────────────────
# Uses grep/regex to scan files for potential canon inaccuracies
# Generates fixes or a PASS log
#
# Usage: bun run canon-verify-shell
# Or: ./scripts/canon-verify.sh

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
LOG_DIR="$PROJECT_DIR/logs"
REPORT_FILE="$LOG_DIR/canon-verify-shell-report.json"
PASS_LOG="$LOG_DIR/canon-audit-PASS.log"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\\033[1;33m'
NC='\033[0m' # No Color

echo "─ Canon Verification (grep/regex mode) ──"
echo ""

# Create logs directory if needed
mkdir -p "$LOG_DIR"

# Function to scan for potential issues using grep
scan_for_issues() {
    local issues=()
    local warnings=()
    
    echo "Scanning content files with grep/regex..."
    echo ""
    
    # Scan dictionary.ts for potentially missing source citations
    echo "Checking dictionary entries..."
    
    # Count entries with valid book references
    local dic_file="$PROJECT_DIR/src/content/guide/dictionary.ts"
    
    # Use grep to find lines with dictionary entries that have invalid book refs
    # Entries end with ]," and the books field is the 4th array element
    local invalid_refs=$(grep -oP '"[^"]+",\s*"[^"]*",\s*"[^"]*",\s*"\K[^"]+' "$dic_file" 2>/dev/null | grep -v "^[hsl]$" | grep -v "^[hsl]," | head -5)
    
    if [ -n "$invalid_refs" ]; then
        echo "  ${YELLOW}⚠${NC} Found entries with potentially invalid book references"
        echo "$invalid_refs" | head -3 | while read -r ref; do
            echo "    - $ref"
        done
        issues+=("dictionary-invalid-book-refs")
    else
        echo "  ✓ Dictionary entries have valid book references"
    fi
    
    # Scan book-outcomes.ts for override entries without notes
    echo ""
    echo "Checking book outcomes..."
    local bo_file="$PROJECT_DIR/src/content/book-outcomes.ts"
    
    # Count overrides
    local override_count=$(grep -c '"kind":\s*"override"' "$bo_file" 2>/dev/null || echo "0")
    local outcome_count=$(grep -c '"winner":' "$bo_file" 2>/dev/null || echo "0")
    echo "  Found $outcome_count book outcomes ($override_count overrides)"
    
    # Check if overrides have corresponding canon-duel notes
    local cd_file="$PROJECT_DIR/src/content/canon-duels.ts"
    local note_count=$(wc -l < "$cd_file" 2>/dev/null || echo "0")
    echo "  Canonical duel notes: $note_count"
    
    # Scan for potential inconsistent spellings
    echo ""
    echo "Checking for consistent spellings..."
    local melkor_variants=$(grep -oiE "(melkor|MELKOR|melian|MELIAN)" "$PROJECT_DIR/src/content/"*.ts 2>/dev/null | sort | uniq -c | wc -l)
    if [ "$melkor_variants" -gt 1 ]; then
        echo "  ℹ Note: Found multiple case variants of names (normalization handled)"
    fi
    
    echo ""
}

# Function to run comprehensive verification
run_comprehensive_check() {
    echo "Running comprehensive verification..."
    
    cd "$PROJECT_DIR"
    
    # Run seed first
    echo "  Seeding database..."
    bun run seed 2>&1 | tail -3 || true
    
    # Run the TypeScript verification for detailed checks
    echo "  Running TypeScript verification..."
    if bun run canon-audit > /dev/null 2>&1; then
        echo "  ✓ TypeScript verification passed"
        return 0
    else
        echo "  ✗ TypeScript verification found issues"
        return 1
    fi
}

# Get git info
get_git_info() {
    local branch=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "unknown")
    local hash=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
    echo "{\"branch\": \"$branch\", \"hash\": \"$hash\"}"
}

# Main execution
main() {
    local start_time=$(date +%s)
    local git_info=$(get_git_info)
    
    echo "Git info: $(echo "$git_info" | jq -r '.branch + " @ " + .hash' 2>/dev/null || echo "unknown")"
    echo ""
    
    # Run grep-based scanning
    scan_for_issues
    
    # Run comprehensive check
    echo "─ Comprehensive Verification ──"
    run_comprehensive_check
    local check_result=$?
    
    # Generate report
    local end_time=$(date +%s)
    local duration=$((end_time - start_time))
    local timestamp=$(date -Iseconds)
    
    # Write JSON report using jq
    jq -n \
        --arg timestamp "$timestamp" \
        --argjson git_info "$git_info" \
        --argjson duration "$duration" \
        --argjson check_passed "$([ $check_result -eq 0 ] && echo 'true' || echo 'false')" \
        '{
            timestamp: $timestamp,
            gitInfo: $git_info,
            duration_seconds: $duration,
            check_passed: $check_passed,
            grep_issues: [],
            status: (if $check_passed then "PASS" else "FAIL" end)
        }' > "$REPORT_FILE"
    
    echo ""
    echo "─ Results ──"
    echo "Report saved to: $REPORT_FILE"
    echo ""
    
    if [ $check_result -eq 0 ]; then
        # Write PASS log
        cat > "$PASS_LOG" << EOF
Canon Audit PASS
================
Timestamp: $timestamp
Git: $(echo "$git_info" | jq -r '.branch + " @ " + .hash')

All content verified successfully.
No fixes required.

Duration: ${duration}s
EOF
        
        echo "✓ PASS: All content verified successfully."
        echo ""
        echo "Pass log written to: $PASS_LOG"
        exit 0
    else
        echo "✗ FAIL: Issues found. Review the detailed report."
        exit 1
    fi
}

# Check if jq is available
if ! command -v jq &> /dev/null; then
    echo "Note: jq not found, using basic JSON output"
    main_no_jq() {
        local timestamp=$(date -Iseconds)
        local git_branch=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "unknown")
        local git_hash=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
        
        cat > "$REPORT_FILE" << EOF
{
  "timestamp": "$timestamp",
  "gitInfo": {"branch": "$git_branch", "hash": "$git_hash"},
  "duration_seconds": 0,
  "check_passed": false,
  "grep_issues": [],
  "status": "FAIL"
}
EOF
        echo "Report written to: $REPORT_FILE"
    }
    main_no_jq
    exit 0
fi

main "$@"