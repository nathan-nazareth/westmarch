const { execSync } = require('child_process');
try {
  const result = execSync('npx tsc --noEmit src/content/guide/dictionary.ts 2>&1', { encoding: 'utf8', maxBuffer: 10*1024*1024 });
  console.log(result);
} catch (e) {
  console.log('STDOUT:', e.stdout?.substring(0, 2000));
  console.log('STDERR:', e.stderr?.substring(0, 2000));
}
