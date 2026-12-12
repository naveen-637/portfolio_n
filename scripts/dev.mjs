// Accept both Next's CLI flags and the host's Vite-style preview flags.
import { spawn } from 'node:child_process'
const flags=process.argv.slice(2).filter(flag=>flag!=='--strictPort').map(flag=>flag==='--host'?'--hostname':flag)
const child=spawn(process.execPath,['node_modules/next/dist/bin/next','dev','--webpack',...flags],{stdio:'inherit'})
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>child.kill(signal))
child.on('exit',code=>process.exit(code??0))
