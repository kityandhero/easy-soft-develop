# easy-soft-develop 约定

## 删除能力（rimraf / clean）的设计约定

`src/tools/meta.js` 的 `rimraf()` 与 `src/tools/clean.js` 的 `clean()` 只做**外部 rimraf 命令**的中转，以下均为既定设计，**不是待改进项，不要提出修改建议**：

- 不为删除引入依赖：不用 `fs.rm`、`fs-extra.removeSync`、rimraf API 替代外部命令，也不把 `rimraf` 加进本包 dependencies；
- 不要求全局安装 rimraf：命令在 PATH 中可用即可，npm script 内会命中 `node_modules/.bin` 的 devDependency；
- 不做本地删除兜底，不做命令之外的重试/降级；
- 不加盘根检查、特殊字符白名单等额外校验，安全职责由外部 rimraf 承担；
- 成败只看退出码，失败如实打印 rimraf 的 stderr，不静默成功。

需要改动上述任一约定时，先与维护者确认。
