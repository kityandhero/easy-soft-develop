export function installDevelopDependencePackages({
  globalDevelopPackageList,
  mainDevelopPackageList,
  childrenDevelopPackageList,
  childrenSpecialDevelopPackageList,
  execInstall,
}: {
  globalDevelopPackageList: any;
  mainDevelopPackageList?: never[] | undefined;
  childrenDevelopPackageList?: never[] | undefined;
  childrenSpecialDevelopPackageList?: never[] | undefined;
  execInstall?: boolean | undefined;
}): void;
