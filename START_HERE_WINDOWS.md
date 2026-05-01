# Start here on Windows

After extracting this ZIP, open PowerShell in the extracted folder. The folder must contain `package.json` directly.

Check:

```powershell
dir package.json
```

Then run:

```powershell
npm install
npm run dev
```

If npm says it cannot find `package.json`, you are in the wrong folder. Run:

```powershell
dir
```

If you see another folder named `anime-channel-vite-fsd`, enter it:

```powershell
cd .\anime-channel-vite-fsd
npm install
npm run dev
```
