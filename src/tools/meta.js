import fs from 'node:fs';
import console from 'node:console';
import fsExtra from 'fs-extra';
import terminalKit from 'terminal-kit';
import pathAssist from 'node:path';
import shell from 'shelljs';
import { fileURLToPath } from 'node:url';

const { terminal: term } = terminalKit;

/**
 * Absolute path of this module file.
 */
export const fileName = fileURLToPath(import.meta.url);

/**
 * Absolute path of folder which contain this module file.
 */
export const folderName = pathAssist.dirname(fileName);

/**
 * Run shell command.
 * @param {string} command the command will run
 * @param {object} [options] shelljs exec options, such as { silent: true }
 * @returns {*} shelljs result, it contain code/stdout/stderr
 */
export function exec(command, options) {
  return shell.exec(command, options);
}

/**
 * Change current working directory of process.
 * @param {*} path target directory path
 */
export function cd(path) {
  process.chdir(path);
}

/**
 * Resolve path to absolute path, base on current working directory.
 * @param {*} path path will resolve
 */
export function resolvePath(path) {
  return pathAssist.resolve(path);
}

/**
 * Check value is object, array, buffer and other reference value are object too.
 * @param {*} value value will check
 * @returns {boolean} is object or not
 */
export function isObject(value) {
  return value !== null && typeof value === 'object';
}

/**
 * Check value is array.
 * @param {*} value value will check
 */
export function isArray(value) {
  return Array.isArray(value);
}

/**
 * Exit current process.
 */
export function exit() {
  // eslint-disable-next-line unicorn/no-process-exit
  return process.exit();
}

/**
 * Get process argument collection, same as process.argv.
 */
export function getArgumentCollection() {
  return process.argv;
}

/**
 * Check value in the collection.
 * @param {Array} collection value collection
 * @param {*} target the target value will be checked
 */
export function checkInCollection(collection, target) {
  let isResult = false;

  if (!isArray(collection)) {
    return isResult;
  }

  return collection.includes(target);
}

/**
 * Check value is empty, trim and remove whitespace before check,
 * object value always return false.
 * @param {*} v value will check
 * @returns {boolean} empty or not
 */
export function checkStringIsEmpty(v) {
  if (isObject(v)) {
    return false;
  }

  let text = ((v || undefined) == undefined ? '' : String(v))
    .trim()
    .replaceAll(/[\t\r\n]/g, ' ')
    .replaceAll(/\s*/g, '');

  while (text.includes('  ')) {
    text = text.replaceAll(/ {2}/g, ' ');
  }

  return !text;
}

/**
 * Merge objects into source object, source object will be changed, and return it.
 * @param {*} source source object will merge into
 * @param {...*} mergeData objects will merge into source object
 * @returns {*} merged source object
 */
export function assignObject(source, ...mergeData) {
  let result = source;

  if (!Array.isArray(mergeData)) {
    if (!isObject(mergeData)) {
      return result;
    }

    return Object.assign(source, mergeData);
  }

  for (const o of mergeData) {
    if (!isObject(o)) {
      continue;
    }

    result = Object.assign(result, o);
  }

  return result;
}

/**
 * Escape message for terminal-kit, it parse "%" as format and "^" as markup.
 * @param {*} message the message will print
 * @returns {string} escaped message
 */
function formatPromptMessage(message) {
  return String(message).replaceAll('%', '%%').replaceAll('^', '^^');
}

/**
 * Print a split line in gray.
 */
export function promptLine() {
  term.gray('----------------------------------------\r\n');
}

/**
 * Print an empty line.
 */
export function promptEmptyLine() {
  console.log('');
}

/**
 * Print success message in green.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptSuccess(message, emptyLine = true) {
  term.green(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print tip message, title in red and message in white.
 * @param {*} title tip title
 * @param {*} message tip message
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptTip(title, message, emptyLine = true) {
  term
    .red(`${formatPromptMessage(title)}: `)
    .white(formatPromptMessage(message));

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print warn message in magenta.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptWarn(message, emptyLine = true) {
  term.magenta(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print info message in white.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptInfo(message, emptyLine = true) {
  term.white(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print error by console.error.
 * @param {*} error error will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptError(error, emptyLine = true) {
  console.error(error);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print message with terminal-kit style config.
 * @param {*} message message will print
 * @param {*} config style config, support bold, dim, italic, underline, blink, inverse, strike
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptMessage(message, config, emptyLine = true) {
  let o = term;

  const {
    bold = false,
    dim = false,
    italic = false,
    underline = false,
    blink = false,
    inverse = false,
    strike = false,
  } = { ...config };

  if (bold) {
    o = o.bold;
  }

  if (dim) {
    o = o.dim;
  }

  if (italic) {
    o = o.italic;
  }

  if (underline) {
    o = o.underline;
  }

  if (blink) {
    o = o.blink;
  }

  if (inverse) {
    o = o.inverse;
  }

  if (strike) {
    o = o.strike;
  }

  o(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print message in black.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptBlack(message, emptyLine = true) {
  term.black(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print message with black background.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptBackgroundBlack(message, emptyLine = true) {
  term.bgBlack(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print message in red.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptRed(message, emptyLine = true) {
  term.red(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print message with red background.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptBackgroundRed(message, emptyLine = true) {
  term.bgRed(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print message in green.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptGreen(message, emptyLine = true) {
  term.green(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Print message with green background.
 * @param {*} message message will print
 * @param {boolean} [emptyLine] print an empty line after message, default true
 */
export function promptBackgroundGreen(message, emptyLine = true) {
  term.bgGreen(`${formatPromptMessage(message)}\r\n`);

  if (emptyLine) {
    promptEmptyLine();
  }
}

/**
 * Check path exist, invalid path will throw error.
 * @param {*} path path will check
 * @returns {boolean} exist or not
 */
export function existPathSync(path) {
  if (!path || typeof path !== 'string') {
    throw new TypeError('file path not allow empty');
  }

  try {
    fs.accessSync(path, fs.constants.F_OK);
  } catch {
    // promptError(error);

    return false;
  }

  return true;
}

/**
 * Check path exist and it is file, invalid path will throw error.
 * @param {*} path path will check
 */
export function existFileSync(path) {
  if (!path || typeof path !== 'string') {
    throw new TypeError('file path not allow empty');
  }

  try {
    fs.accessSync(path, fs.constants.F_OK);
  } catch {
    // promptError(error);

    return false;
  }

  const p = resolvePath(path);

  const state = fs.statSync(p);

  return state.isFile();
}

/**
 * Check path exist and it is directory, invalid path will throw error.
 * @param {*} path path will check
 */
export function existDirectorySync(path) {
  if (!path || typeof path !== 'string') {
    throw new TypeError('directory path not allow empty');
  }

  try {
    fs.accessSync(path, fs.constants.F_OK);
  } catch {
    // promptError(error);

    return false;
  }

  const p = resolvePath(path);

  const state = fs.statSync(p);

  return state.isDirectory();
}

/**
 * Create directory recursively, empty path will print error and ignore.
 * @param {*} path directory path will create
 */
export function mkdirSync(path) {
  if (checkStringIsEmpty(path)) {
    promptError('path disallow empty');

    return;
  }

  fs.mkdirSync(path, { recursive: true });
}

/**
 * Write file, ignore write when target file exist unless options.coverFile is true.
 * @param {*} path file path will write
 * @param {*} content file content
 * @param {{ coverFile?: boolean }} [options] write options, coverFile default false
 */
export function writeFileSync(path, content, options = {}) {
  const { coverFile = false } = options;

  if (coverFile) {
    fs.writeFileSync(path, content, { flag: 'w' });
  } else {
    if (existFileSync(path)) {
      promptInfo(`${path} already exist, ignore create`);

      return false;
    }

    fs.writeFileSync(path, content, { flag: 'wx' });
  }

  return true;
}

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
  folderPath,
  relativePath,
  fileName,
  fileContent,
  coverFile = false,
) {
  mkdirSync(folderPath);

  if (!checkStringIsEmpty(relativePath)) {
    mkdirSync(`${folderPath}/${relativePath}`);
  }

  return writeFileSync(
    `${folderPath}${
      checkStringIsEmpty(relativePath) ? '' : `/${relativePath}`
    }/${fileName}`,
    fileContent,
    {
      coverFile: coverFile,
    },
  );
}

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
  relativePath = '',
  fileName,
  fileContent,
  coverFile = false,
}) {
  return writeFileWithFolderAndNameSync(
    folderPath,
    relativePath,
    fileName,
    fileContent,
    coverFile,
  );
}

/**
 * Write json file, ignore write when target file exist unless options.coverFile is true.
 * @param {*} path json file path
 * @param {*} json json object will write
 * @param {{ coverFile?: boolean }} [options] write options, coverFile default false
 */
export function writeJsonFileSync(path, json, options = {}) {
  const { coverFile = false } = options;

  if (coverFile) {
    fsExtra.writeJsonSync(path, json, { flag: 'w' });
  } else {
    if (existFileSync(path)) {
      promptInfo(`${path} exist, ignore create`);

      return false;
    }

    fsExtra.writeJsonSync(path, json, { flag: 'wx' });
  }

  return true;
}

/**
 * Read json file and return content.
 * @param {*} path json file path
 */
export function readJsonFileSync(path) {
  return fsExtra.readJsonSync(path);
}

/**
 * Remove target path by external rimraf command, design rules see .clinerules.
 * @param {*} path target file or folder path will remove
 */
export function rimraf(path) {
  if (checkStringIsEmpty(path)) {
    promptWarn(`path is empty: ${path}`);

    return;
  }

  const pathAdjust = resolvePath(path);

  if (!existPathSync(pathAdjust)) {
    promptWarn(`path not exist: "${path}"`);

    return;
  }

  if (!shell.which('rimraf')) {
    promptError(
      'rimraf command not found, this cli remove path by external rimraf command, make sure it is available in PATH',
    );

    return;
  }

  // wrap path with quote to keep space in path, silent let error print by here
  const result = exec(`rimraf "${pathAdjust}"`, { silent: true });

  if (result.code !== 0) {
    promptError(`remove path failed, path: "${path}"`);

    promptError(result.stderr || `exit code: ${result.code}`, false);

    return;
  }

  promptSuccess(`remove path success, path: "${path}"`);
}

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
}) {
  promptInfo(`copy file: "${filepath}".`);

  fs.cp(
    resolvePath(`${sourceMainPath}${filepath}`),
    resolvePath(`${targetMainPath}${filepath}`),
    {
      force: true,
      recursive: true,
    },
    (error) => {
      if (error) {
        promptError(error);
      } else {
        if (callback != undefined) {
          callback();
        }
      }
    },
  );
}

/**
 * Copy file or folder by sync, same as copyFile.
 * @param {object} params params contain sourceMainPath, targetMainPath and filepath
 * @param {*} params.sourceMainPath source main path, filepath will append to it
 * @param {*} params.targetMainPath target main path, filepath will append to it
 * @param {*} params.filepath relative path will append to main path
 */
export function copyFileSync({ sourceMainPath, targetMainPath, filepath }) {
  promptInfo(`copy file: "${filepath}".`);

  fs.cpSync(
    resolvePath(`${sourceMainPath}${filepath}`),
    resolvePath(`${targetMainPath}${filepath}`),
    {
      force: true,
      recursive: true,
    },
  );
}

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
}) {
  promptInfo(`copy folder: "${filepath}".`);

  fs.cp(
    resolvePath(`${sourceMainPath}${filepath}`),
    resolvePath(`${targetMainPath}${filepath}`),
    {
      force: true,
      recursive: true,
    },
    (error) => {
      if (error) {
        promptError(error);
      } else {
        if (callback != undefined) {
          callback();
        }
      }
    },
  );
}

/**
 * Copy folder by sync, same as copyFolder.
 * @param {object} params params contain sourceMainPath, targetMainPath and filepath
 * @param {*} params.sourceMainPath source main path, filepath will append to it
 * @param {*} params.targetMainPath target main path, filepath will append to it
 * @param {*} params.filepath relative path will append to main path
 */
export function copyFolderSync({ sourceMainPath, targetMainPath, filepath }) {
  promptInfo(`copy folder: "${filepath}".`);

  fs.cpSync(
    resolvePath(`${sourceMainPath}${filepath}`),
    resolvePath(`${targetMainPath}${filepath}`),
    {
      force: true,
      recursive: true,
    },
  );
}

/**
 * Ensure file exist, create it when not exist.
 * @param {object} params params contain path
 * @param {*} params.path file path will touch
 */
export function touchSync({ path }) {
  if (checkStringIsEmpty(path)) {
    promptError('touchSync params error: path not allow empty');

    return;
  }

  const pathAdjust = resolvePath(path);

  if (!existPathSync(pathAdjust)) {
    promptInfo(`touch file: "${pathAdjust}" not exist, will create it.`);
  }

  fsExtra.ensureFileSync(pathAdjust);

  // try {
  //   const time = new Date();

  //   fs.utimesSync(pathAdjust, time, time);
  // } catch (e) {
  //   promptInfo(`"${pathAdjust}" not exist, will create it.`);

  //   let fd = fs.openSync(pathAdjust, 'a');

  //   fs.closeSync(fd);
  // }
}

/**
 * Copy file content from source path to target path, target file will be covered.
 * @param {object} params params contain sourcePath and targetPath
 * @param {*} params.sourcePath source file path
 * @param {*} params.targetPath target file path
 */
export function copyContentSync({ sourcePath, targetPath }) {
  if (checkStringIsEmpty(sourcePath)) {
    promptError('copyContentSync params error: sourcePath not allow empty');

    return;
  }

  if (checkStringIsEmpty(targetPath)) {
    promptError('copyContentSync params error: targetMainPath not allow empty');

    return;
  }

  const sourcePathAdjust = resolvePath(sourcePath);
  const targetPathAdjust = resolvePath(targetPath);

  touchSync({ path: targetPath });

  promptTip('copy content', `"${sourcePath}" -> "${targetPath}".`);
  promptTip('source absolute path', sourcePathAdjust);
  promptTip('target absolute path', targetPathAdjust);

  const content = fs.readFileSync(sourcePathAdjust);

  writeFileSync(targetPathAdjust, content, { coverFile: true });
}
