
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
	...nextVitals,
	...nextTs,
	globalIgnores([
		// Generated files and temporary scaffold
		".next/**",
		"out/**",
		"build/**",
		"mrfixit-temp/**",
		"next-env.d.ts",
	]),
]);

export default eslintConfig;
