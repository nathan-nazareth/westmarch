import pa11y from 'pa11y';

const results = await pa11y('http://localhost:3000/arena', {
  chromeLaunchConfig: {
    executablePath: '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--single-process'],
    timeout: 60000
  },
  timeout: 60000,
  wait: 3000,
  standard: 'WCAG2AA',
  ignore: ['WCAG2AA_ColorContrast', 'WCAG2AA_PlaceholderInLabel']
});

console.log("Issues count:", results.issues.length);
console.log(JSON.stringify(results.issues, null, 2));
