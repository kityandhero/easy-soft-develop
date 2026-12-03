/**
 * Clean target paths with node_modules by external rimraf command, design rules see .clinerules.
 * @param {*} preCmd command will run before clean
 * @param {...*} targets target path list will remove with node_modules
 */
export function clean(preCmd: any, ...targets: any[]): void;
