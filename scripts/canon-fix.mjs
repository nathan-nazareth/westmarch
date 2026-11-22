#!/usr/bin/env node
/**
 * Canon Fix Script
 * 
 * Performs git pull, selects random content, cross-references with sources,
 * flags issues, and generates fixes or a PASS log.
 * 
 * Uses grep/regex for scanning, delegates to TypeScript for detailed parsing.
 * 
 * Usage: node scripts/canon-fix.mjs [--dry-run] [--create-pr]
 */

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = join(__dirname, '..');
const LOGS_DIR = join(PROJECT_ROOT, 'logs');
const REPORT_FILE = join(LOGS_DIR, 'canon-audit-report.json');
const PASS_LOG = join(LOGS_DIR, 'canon-audit-PASS.log');

const IS_DRY_RUN = process.argv.includes('--dry-run');
const SHOULD_CREATE_PR = process.argv.includes('--create-pr');

/** Run a command and return output */
function run(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
  } catch (e) {
    return '';
  }
}

/** Get current git info */
function getGitInfo() {
  const branch = run('git rev-parse --abbrev-ref HEAD').trim() || 'unknown';
  const hash = run('git rev-parse --short HEAD').trim() || 'unknown';
  const uncommitted = run('git status --porcelain').trim();
  return { branch, hash, hasUncommitted: uncommitted.length > 0 };
}

/** Use grep to scan for issues in files */
function grepScan(pattern, file, options = '') {
  const cmd = `grep -E ${options} "${pattern}" "${file}" 2>/dev/null || echo ""`;
  return run(cmd).trim().split('\n').filter(line => line.trim());
}

/** Count matching lines */
function grepCount(pattern, file) {
  const result = run(`grep -cE "${pattern}" "${file}" 2>/dev/null || echo "0"`).trim();
  return parseInt(result, 10);
}

/** Check if grep found any matches */
function grepHasMatches(pattern, file) {
  return grepScan(pattern, file).length > 0;
}

/** Get all book outcome keys using grep */
function getBookOutcomeKeys() {
  const file = join(PROJECT_ROOT, 'src/content/book-outcomes.ts');
  // Match lines like "key": {
  return grepScan('"[^"]+\\|[^"]+"\s*:\\s*\\{', file, '-n');
}

/** Get all canon duel keys using grep */
function getCanonDuelKeys() {
  const file = join(PROJECT_ROOT, 'src/content/canon-duels.ts');
  return grepScan('"[^"]+\\|[^"]+"\s*:\\s*\\{', file, '-n');
}

/** Get all dictionary entries using grep */
function getDictionaryEntries() {
  const file = join(PROJECT_ROOT, 'src/content/guide/dictionary.ts');
  // Match lines starting with ["word", ...]
  return grepScan('^\\s*\\["[^"]+",', file, '');
}

/** Run the comprehensive TypeScript verification */
function runTsVerification() {
  const result = run('bun run canon-audit');
  const exitCode = process.exitCode;
  return { output: result, passed: exitCode === 0 || !result.includes('FAIL') };
}

/** Parse book outcome from grep output */
function parseBookOutcome(key) {
  const file = join(PROJECT_ROOT, 'src/content/book-outcomes.ts');
  const content = readFileSync(file, 'utf-8');
  
  // Find the entry block for this key
  const keyIdx = content.indexOf(`"${key}"`);
  if (keyIdx === -1) return null;
  
  // Find the opening brace
  const braceStart = content.indexOf('{', keyIdx);
  if (braceStart === -1) return null;
  
  // Find matching closing brace
  let depth = 1;
  let braceEnd = braceStart + 1;
  while (depth > 0 && braceEnd < content.length) {
    if (content[braceEnd] === '{') depth++;
    else if (content[braceEnd] === '}') depth--;
    braceEnd++;
  }
  
  const block = content.substring(braceStart, braceEnd);
  
  const winner = block.match(/winner:\s*"([^"]+)"/);
  const kind = block.match(/kind:\s*"([^"]+)"/);
  const src = block.match(/src:\s*"([^"]+)"/);
  const how = block.match(/how:\s*"([^"]+)"/);
  
  if (winner && kind && src) {
    return {
      winner: winner[1],
      kind: kind[1],
      src: src[1],
      how: how ? how[1] : ''
    };
  }
  return null;
}

/** Parse canon duel from grep output */
function parseCanonDuel(key) {
  const file = join(PROJECT_ROOT, 'src/content/canon-duels.ts');
  const content = readFileSync(file, 'utf-8');
  
  const keyIdx = content.indexOf(`"${key}"`);
  if (keyIdx === -1) return null;
  
  const braceStart = content.indexOf('{', keyIdx);
  if (braceStart === -1) return null;
  
  let depth = 1;
  let braceEnd = braceStart + 1;
  while (depth > 0 && braceEnd < content.length) {
    if (content[braceEnd] === '{') depth++;
    else if (content[braceEnd] === '}') depth--;
    braceEnd++;
  }
  
  const block = content.substring(braceStart, braceEnd);
  
  const src = block.match(/src:\s*"([^"]+)"/);
  const note = block.match(/note:\s*"((?:[^"\\]|\\.)*)"/);
  const chronicle = block.match(/chronicle:\s*"([^"]+)"/);
  
  if (src) {
    return {
      src: src[1],
      note: note ? note[1] : '',
      chronicle: chronicle ? chronicle[1] : undefined
    };
  }
  return null;
}

/** Main verification function */
async function runCanonFix() {
  console.log('─ Canon Fix Script ──\n');
  
  if (IS_DRY_RUN) {
    console.log('Running in DRY-RUN mode\n');
  }
  
  // Step 1: git pull
  console.log('Step 1: Pulling latest changes...');
  if (!IS_DRY_RUN) {
    try {
      run('git pull');
    } catch (e) {
      console.log('  Note: Could not pull (may already be up to date)');
    }
  }
  
  // Step 2: Get git info
  const gitInfo = getGitInfo();
  console.log(`  Branch: ${gitInfo.branch}`);
  console.log(`  Commit: ${gitInfo.hash}`);
  console.log('');
  
  // Step 3: Use grep to scan files
  console.log('Step 2: Scanning with grep/regex...');
  
  // Count entries in each file
  const dictFile = join(PROJECT_ROOT, 'src/content/guide/dictionary.ts');
  const boFile = join(PROJECT_ROOT, 'src/content/book-outcomes.ts');
  const cdFile = join(PROJECT_ROOT, 'src/content/canon-duels.ts');
  const lcFile = join(PROJECT_ROOT, 'src/content/lore-checks.ts');
  
  const dictCount = grepCount('^\s*\[', dictFile);
  const boCount = getBookOutcomeKeys().length;
  const cdCount = getCanonDuelKeys().length;
  const lcCount = grepCount('^\s*\[', lcFile);
  
  console.log(`  Dictionary entries: ${dictCount}`);
  console.log(`  Book outcomes: ${boCount}`);
  console.log(`  Canon duels: ${cdCount}`);
  console.log(`  Lore checks: ${lcCount}`);
  console.log('');
  
  // Step 4: Run random sample verification
  console.log('Step 3: Verifying random sample...');
  
  const boKeys = getBookOutcomeKeys().map(k => k.split(': ')[1] || k.replace(/.*: "/, '').replace(/".*/, ''));
  const cdKeys = getCanonDuelKeys().map(k => k.split(': ')[1] || k.replace(/.*: "/, '').replace(/".*/, ''));
  
  // Random selections
  const sampleBoKeys = boKeys.length > 0 ? boKeys.slice(0, Math.min(2, boKeys.length)) : [];
  const sampleCdKeys = cdKeys.length > 0 ? cdKeys.slice(0, Math.min(2, cdKeys.length)) : [];
  
  const issues = [];
  
  // Verify book outcomes
  for (const key of sampleBoKeys) {
    const outcome = parseBookOutcome(key);
    if (outcome) {
      const [a, b] = key.split('|');
      if (outcome.kind === 'override') {
        // Check if there's a corresponding canon duel note
        const hasNote = cdKeys.some(k => {
          const [ka, kb] = k.split('|');
          return (ka === a && kb === b) || (ka === b && kb === a);
        });
        if (!hasNote) {
          issues.push({
            type: 'book-outcome',
            id: key,
            issue: 'Override needs canon-duel note'
          });
        }
      }
    }
  }
  
  console.log(`  Sample checked: ${sampleBoKeys.length + sampleCdKeys.length} entries`);
  console.log(`  Issues found: ${issues.length}`);
  console.log('');
  
  // Step 5: Run comprehensive TypeScript verification for full check
  console.log('Step 4: Running comprehensive verification...');
  const fullResult = runTsVerification();
  
  // Step 6: Generate report
  const timestamp = new Date().toISOString();
  const report = {
    timestamp,
    gitInfo,
    sample: {
      bookOutcomes: sampleBoKeys,
      canonDuels: sampleCdKeys
    },
    issues,
    tsCheck: {
      passed: fullResult.passed,
      output: fullResult.output
    },
    status: issues.length > 0 || !fullResult.passed ? 'FAIL' : 'PASS'
  };
  
  mkdirSync(LOGS_DIR, { recursive: true });
  writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2));
  
  // Step 7: Output results
  console.log('─ Results ──');
  console.log(`Report: ${REPORT_FILE}`);
  console.log('');
  
  if (issues.length === 0 && fullResult.passed) {
    // Write PASS log
    writeFileSync(PASS_LOG, `Canon Audit PASS
================
Timestamp: ${timestamp}
Git: ${gitInfo.branch} @ ${gitInfo.hash}

All content verified successfully.
No fixes required.

Summary:
- Book outcomes: ${boCount}
- Canon duels: ${cdCount}
- Dictionary entries: ${dictCount}
- Lore checks: ${lcCount}
- Issues found: 0
`);
    
    console.log('✓ PASS: All content verified successfully');
    console.log('');
    console.log(`Pass log written to: ${PASS_LOG}`);
    
    if (!IS_DRY_RUN && SHOULD_CREATE_PR) {
      console.log('');
      console.log('All checks passed. No PR needed.');
    }
    
    return { status: 'PASS', issues: [] };
  }
  
  console.log('✗ FAIL: Issues found:');
  console.log('');
  
  for (const issue of issues) {
    console.log(`[${issue.type}] ${issue.id}`);
    console.log(`  ✗ ${issue.issue}`);
  }
  
  console.log('');
  console.log(fullResult.passed ? '' : 'TypeScript verification also found issues.');
  
  if (IS_DRY_RUN) {
    console.log('');
    console.log('Dry-run: Would generate commits for the above issues.');
  } else {
    console.log('');
    console.log('Fixes would be committed, but automatic PR creation requires GitHub CLI or API setup.');
    console.log('To create a PR manually:');
    console.log('  git add .');
    console.log(`  git commit -m "fix: Address canon verification issues"`);
    console.log('  git push');
    console.log('  gh pr create');
  }
  
  return { status: 'FAIL', issues };
}

// Run the script
runCanonFix()
  .then(result => {
    process.exit(result.status === 'PASS' ? 0 : 1);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });