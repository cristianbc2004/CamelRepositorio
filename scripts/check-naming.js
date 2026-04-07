const fs = require('fs');
const path = require('path');

const rootDirectory = process.cwd();
const ignoredDirectories = new Set(['.git', 'node_modules', '.expo']);
const componentPattern = /^[A-Z][A-Za-z0-9]*$/;
const filePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*\.(ts|tsx|js|jsx)$/;
const allowedSpecialFiles = new Set([
  '_layout.tsx',
  'nativewind-env.d.ts',
  'babel.config.js',
  'metro.config.js',
  'tailwind.config.js',
]);

const issues = [];

function walk(currentDirectory) {
  for (const entry of fs.readdirSync(currentDirectory, { withFileTypes: true })) {
    if (ignoredDirectories.has(entry.name)) {
      continue;
    }

    const absolutePath = path.join(currentDirectory, entry.name);

    if (entry.isDirectory()) {
      walk(absolutePath);
      continue;
    }

    if (!/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
      continue;
    }

    if (!filePattern.test(entry.name) && !allowedSpecialFiles.has(entry.name)) {
      issues.push(`File must use kebab-case: ${path.relative(rootDirectory, absolutePath)}`);
    }

    const fileContent = fs.readFileSync(absolutePath, 'utf8');
    const exportedNames = fileContent.matchAll(
      /export\s+(?:default\s+function|function|const)\s+([A-Za-z0-9_]+)/g
    );

    for (const [, exportedName] of exportedNames) {
      if (
        exportedName[0] === exportedName[0].toUpperCase() &&
        !componentPattern.test(exportedName)
      ) {
        issues.push(
          `Component/export should use camelCase or PascalCase cleanly: ${exportedName} in ${path.relative(rootDirectory, absolutePath)}`
        );
      }
    }
  }
}

walk(rootDirectory);

if (issues.length > 0) {
  console.error(issues.join('\n'));
  process.exit(1);
}

console.log('Naming conventions look good.');
