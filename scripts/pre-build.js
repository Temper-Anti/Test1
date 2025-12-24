import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

console.log('Starting pre-build cleanup...');

try {
  const projectRoot = process.cwd();
  const distDir = join(projectRoot, 'electron-dist');
  const webDistDir = join(projectRoot, 'web-dist');

  console.log('Terminating any running Electron processes...');
  try {
    execSync('powershell -Command "Get-Process | Where-Object {$_.ProcessName -like \'*electron*\' -or $_.ProcessName -like \'*app-builder*\'} | Stop-Process -Force -ErrorAction SilentlyContinue"', { stdio: 'ignore' });
  } catch (e) {
    console.log('No processes to terminate');
  }

  console.log('Waiting for processes to fully terminate...');
  await new Promise(resolve => setTimeout(resolve, 3000));

  console.log('Cleaning up directories using PowerShell...');
  try {
    if (existsSync(distDir)) {
      execSync(`powershell -Command "Remove-Item -Path '${distDir}' -Recurse -Force -ErrorAction SilentlyContinue"`, { stdio: 'inherit' });
      console.log('Electron-dist directory removed');
    }
    if (existsSync(webDistDir)) {
      execSync(`powershell -Command "Remove-Item -Path '${webDistDir}' -Recurse -Force -ErrorAction SilentlyContinue"`, { stdio: 'inherit' });
      console.log('Web-dist directory removed');
    }
  } catch (e) {
    console.log('Directory cleanup completed (some items may have been in use)');
  }

  console.log('Pre-build cleanup completed successfully!');
} catch (error) {
  console.error('Error during pre-build cleanup:', error.message);
  process.exit(1);
}
