/**
 * Run shell command.
 * @param {string} command the command will run
 * @param {object} [options] shelljs exec options, such as { silent: true }
 * @returns {*} shelljs result, it contain code/stdout/stderr
 */
export function exec(command: string, options?: object): any;
/**
 * Change current working directory of process.
 * @param {*} path target directory path
 */
export function cd(path: any): void;
/**
 * Resolve path to absolute path, base on current working directory.
 * @param {*} path path will resolve
 */
export function resolvePath(path: any): string;
/**
 * Check value is object, array, buffer and other reference value are object too.
 * @param {*} value value will check
 * @returns {boolean} is object or not
 */
export function isObject(value: any): boolean;
/**
 * Check value is array.
 * @param {*} value value will check
 */
export function isArray(value: any): value is any[];
/**
 * Exit current process.
 */
export function exit(): never;
/**
 * Get process argument collection, same as process.argv.
 */
export function getArgumentCollection(): string[];
/**
 * Check value in the collection.
 * @param {Array} collection value collection
 * @param {*} target the target value will be checked
 */
export function checkInCollection(collection: any[], target: any): boolean;
/**
 * Check value is empty, trim and remove whitespace before check,
 * object value always return false.
 * @param {*} v value will check
 * @returns {boolean} empty or not
 */
export function checkStringIsEmpty(v: any): boolean;
/**
 * Merge objects into source object, source object will be changed, and return it.
 * @param {*} source source object will merge into
 * @param {...*} mergeData objects will merge into source object
 * @returns {*} merged source object
 */
export function assignObject(source: any, ...mergeData: any[]): any;
/**
 * Print a split line in gray.
 */
export function promptLine(): void;
/**
 * Print an empty line.
 */
export function promptEmptyLine(): void;
/**
 * Print success message in green.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptSuccess(message: any, emptyLine?: boolean): void;
/**
 * Print tip message, title in red and message in white.
 * @param {*} title tip title
 * @param {*} message tip message
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptTip(title: any, message: any, emptyLine?: boolean): void;
/**
 * Print warn message in magenta.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptWarn(message: any, emptyLine?: boolean): void;
/**
 * Print info message in white.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptInfo(message: any, emptyLine?: boolean): void;
/**
 * Print error by console.error.
 * @param {*} error error will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptError(error: any, emptyLine?: boolean): void;
/**
 * Print message with terminal-kit style config.
 * @param {*} message message will print
 * @param {*} config style config, support bold, dim, italic, underline, blink, inverse, strike
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptMessage(
  message: any,
  config: any,
  emptyLine?: boolean,
): void;
/**
 * Print message in black.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptBlack(message: any, emptyLine?: boolean): void;
/**
 * Print message with black background.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptBackgroundBlack(message: any, emptyLine?: boolean): void;
/**
 * Print message in red.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptRed(message: any, emptyLine?: boolean): void;
/**
 * Print message with red background.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptBackgroundRed(message: any, emptyLine?: boolean): void;
/**
 * Print message in green.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptGreen(message: any, emptyLine?: boolean): void;
/**
 * Print message with green background.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptBackgroundGreen(message: any, emptyLine?: boolean): void;
/**
 * Check path exist, invalid path will throw error.
 * @param {*} path path will check
 * @returns {boolean} exist or not
 */
export function existPathSync(path: any): boolean;
/**
 * Check path exist and it is file, invalid path will throw error.
 * @param {*} path path will check
 */
export function existFileSync(path: any): boolean;
/**
 * Check path exist and it is directory, invalid path will throw error.
 * @param {*} path path will check
 */
export function existDirectorySync(path: any): boolean;
/**
 * Create directory recursively, empty path will print error and ignore.
 * @param {*} path directory path will create
 */
export function mkdirSync(path: any): void;
/**
 * Write file, ignore write when target file exist unless options.coverFile is true.
 * @param {*} path file path will write
 * @param {*} content file content
 * @param {{ coverFile?: boolean }} [options] write options, coverFile default false
 */
export function writeFileSync(
  path: any,
  content: any,
  options?: {
    coverFile?: boolean;
  },
): boolean;
/**
 * Create main folder and relative folder, then write file, target file will be ignored when
 * exist unless coverFile is true.
 * @param {*} folderPath main folder path
 * @param {*} relativePath relative folder path under main folder
 * @param {*} fileName file name
 * @param {*} fileContent file content
 * @param {boolean} [coverFile] cover exist file or not, default false
 */
export function writeFileWithFolderAndNameSync(
  folderPath: any,
  relativePath: any,
  fileName: any,
  fileContent: any,
  coverFile?: boolean,
): boolean;
/**
 * Write file with object params, same as writeFileWithFolderAndNameSync.
 * @param {object} params params contain folderPath, relativePath, fileName, fileContent and coverFile
 * @param {*} params.folderPath main folder path
 * @param {string} [params.relativePath] relative folder path under main folder, default ''
 * @param {*} params.fileName file name
 * @param {*} params.fileContent file content
 * @param {boolean} [params.coverFile] cover exist file or not, default false
 */
export function writeFileWithOptionsSync({
  folderPath,
  relativePath,
  fileName,
  fileContent,
  coverFile,
}: {
  folderPath: any;
  relativePath?: string | undefined;
  fileName: any;
  fileContent: any;
  coverFile?: boolean | undefined;
}): boolean;
/**
 * Write json file, ignore write when target file exist unless options.coverFile is true.
 * @param {*} path json file path
 * @param {*} json json object will write
 * @param {{ coverFile?: boolean }} [options] write options, coverFile default false
 */
export function writeJsonFileSync(
  path: any,
  json: any,
  options?: {
    coverFile?: boolean;
  },
): boolean;
/**
 * Read json file and return content.
 * @param {*} path json file path
 */
export function readJsonFileSync(path: any): any;
/**
 * Remove target path by external rimraf command, design rules see .clinerules.
 * @param {*} path target file or folder path will remove
 */
export function rimraf(path: any): void;
/**
 * Copy file or folder from source main path to target main path, target will be covered.
 * @param {object} params params contain sourceMainPath, targetMainPath, filepath and callback
 * @param {*} params.sourceMainPath source main path, filepath will append to it
 * @param {*} params.targetMainPath target main path, filepath will append to it
 * @param {*} params.filepath relative path will append to main path
 * @param {*} params.callback callback will run after copy done
 */
export function copyFile({
  sourceMainPath,
  targetMainPath,
  filepath,
  callback,
}: {
  sourceMainPath: any;
  targetMainPath: any;
  filepath: any;
  callback: any;
}): void;
/**
 * Copy file or folder by sync, same as copyFile.
 * @param {object} params params contain sourceMainPath, targetMainPath and filepath
 * @param {*} params.sourceMainPath source main path, filepath will append to it
 * @param {*} params.targetMainPath target main path, filepath will append to it
 * @param {*} params.filepath relative path will append to main path
 */
export function copyFileSync({
  sourceMainPath,
  targetMainPath,
  filepath,
}: {
  sourceMainPath: any;
  targetMainPath: any;
  filepath: any;
}): void;
/**
 * Copy folder from source main path to target main path, target will be covered.
 * @param {object} params params contain sourceMainPath, targetMainPath, filepath and callback
 * @param {*} params.sourceMainPath source main path, filepath will append to it
 * @param {*} params.targetMainPath target main path, filepath will append to it
 * @param {*} params.filepath relative path will append to main path
 * @param {*} params.callback callback will run after copy done
 */
export function copyFolder({
  sourceMainPath,
  targetMainPath,
  filepath,
  callback,
}: {
  sourceMainPath: any;
  targetMainPath: any;
  filepath: any;
  callback: any;
}): void;
/**
 * Copy folder by sync, same as copyFolder.
 * @param {object} params params contain sourceMainPath, targetMainPath and filepath
 * @param {*} params.sourceMainPath source main path, filepath will append to it
 * @param {*} params.targetMainPath target main path, filepath will append to it
 * @param {*} params.filepath relative path will append to main path
 */
export function copyFolderSync({
  sourceMainPath,
  targetMainPath,
  filepath,
}: {
  sourceMainPath: any;
  targetMainPath: any;
  filepath: any;
}): void;
/**
 * Ensure file exist, create it when not exist.
 * @param {object} params params contain path
 * @param {*} params.path file path will touch
 */
export function touchSync({ path }: { path: any }): void;
/**
 * Copy file content from source path to target path, target file will be covered.
 * @param {object} params params contain sourcePath and targetPath
 * @param {*} params.sourcePath source file path
 * @param {*} params.targetPath target file path
 */
export function copyContentSync({
  sourcePath,
  targetPath,
}: {
  sourcePath: any;
  targetPath: any;
}): void;
/**
 * Absolute path of this module file.
 */
export const fileName: string;
/**
 * Absolute path of folder which contain this module file.
 */
export const folderName: string;
