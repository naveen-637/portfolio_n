import {defineConfig,globalIgnores} from 'eslint/config'
import vitals from 'eslint-config-next/core-web-vitals'
export default defineConfig([...vitals,globalIgnores(['out/**','.next/**','docs/**','next-env.d.ts']),
{files:['reference/**/*.{js,jsx}','components/ReferenceLayers.jsx'],rules:{'react-hooks/immutability':'off','react-hooks/refs':'off','react-hooks/set-state-in-effect':'off','react-hooks/preserve-manual-memoization':'off','react-hooks/exhaustive-deps':'off'}}])
