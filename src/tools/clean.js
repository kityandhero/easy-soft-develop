import shell from 'shelljs';

import {
  promptEmptyLine,
  promptInfo,
  promptSuccess,
  promptError,
  exec,
} from './meta.js';

import { loopPackage } from './package.tools.js';
import { getDevelopSubPathVersionNcuConfig } from '../config/develop.subPath.version.ncu.js';

/**
 * try clean
 * @param {*} cmd cmd
 * @param {*} tryTimes tryTimes
 * @returns {boolean} remove success or not
 */
function tryClean(cmd, tryTimes) {
  let currentTryTimes = tryTimes;

  while (currentTryTimes <= 5) {
    if (currentTryTimes > 1) {
      promptInfo(`retry time ${currentTryTimes}`);
    }

    const result = exec(cmd);

    if (result.code === 0) {
      return true;
    }

    currentTryTimes += 1;
  }

  promptInfo(`clean fail, ignore`);

  return false;
}

/**
 * Clean target path of main package.
 * @param {*} command clean command will run
 */
function adjustMainPackageJson(command) {
  promptInfo(`clean main: ${command}`);

  let tryTimes = 1;

  return tryClean(command, tryTimes);
}

/**
 * Clean target path of each children package.
 * @param {*} command clean command will run
 */
function adjustChildrenPackageJson(command) {
  const { paths = [] } = {
    paths: [],
    ...getDevelopSubPathVersionNcuConfig(),
  };

  let allSuccess = true;

  loopPackage(paths, ({ name, relativePath }) => {
    const cmd = `cd ${relativePath} && ${command}`;

    promptInfo(`clean package ${name}: ${cmd}`);

    let tryTimes = 1;

    if (!tryClean(cmd, tryTimes)) {
      allSuccess = false;
    }
  });

  return allSuccess;
}

/**
 * Clean target paths with node_modules by external rimraf command, design rules see .clinerules.
 * @param {*} preCmd command will run before clean
 * @param {...*} targets target path list will remove with node_modules
 */
export function clean(preCmd, ...targets) {
  if (!shell.which('rimraf')) {
    promptError(
      'rimraf command not found, this cli remove path by external rimraf command, make sure it is available in PATH',
    );

    return;
  }

  try {
    const list = [...targets, 'node_modules'];

    const command = list
      .map((o) => {
        if (o) {
          return `rimraf "./${o}"`;
        }
        return '';
      })
      .join(' && ');

    promptInfo(`clean start`);

    if (preCmd) {
      promptInfo(`clean with prepare command: ${preCmd}`);

      exec(preCmd);

      promptEmptyLine();
    }

    const childrenSuccess = adjustChildrenPackageJson(command);

    const mainSuccess = adjustMainPackageJson(command);

    promptEmptyLine();

    if (childrenSuccess && mainSuccess) {
      promptSuccess('clean success');

      return;
    }

    promptError('clean failed', false);
  } catch (error) {
    promptError(error);
  }
}
