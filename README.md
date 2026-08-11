# Library Management System

一个面向分布式书架场景的图书借阅管理系统，包括 PC 管理后台、移动端 H5、Spring Boot 后端和 MySQL 数据库。

![PC 管理后台预览](mojuan-admin-preview.png)

![移动借阅端预览](mojuan-h5-preview.png)

## 功能概览

- 单位、人员、书架、分类、书目和实体图书管理
- 图书借阅、归还、续借和逾期状态刷新
- 图书上架、下架、丢失登记及业务规则校验
- 单位、姓名和手机号后四位联合匹配借阅人员
- 捐赠登记、审核和定向捐赠管理
- 工作台统计、操作日志和短信发送记录
- 书架二维码生成与移动端扫码借还书
- 基于 Token 的简化登录认证

## 技术栈

- Java 8
- Spring Boot 2.6.14
- MyBatis 2.2.2
- MySQL 8
- ZXing 3.5.1
- 原生 HTML、CSS 和 JavaScript

## 快速开始

### 1. 初始化数据库

在 MySQL 中执行：

```sql
SOURCE sql/library.sql;
```

### 2. 配置数据库连接

应用默认连接本机 `library` 数据库。启动前设置以下环境变量：

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/library"
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "你的数据库密码"
```

### 3. 启动项目

```powershell
.\mvnw.cmd spring-boot:run
```

浏览器访问 <http://localhost:8080>。数据库脚本中的演示管理员为 `admin / admin123`，仅用于本地开发，请在实际部署前更换并完善认证机制。

## 项目结构

```text
src/main/java/          后端业务代码
src/main/resources/    配置、MyBatis 映射与前端静态资源
sql/library.sql         数据库结构及初始化数据
需求说明2.txt           原始业务需求
前端学习指南.md         前端代码学习说明
```

## 关键建设节点

1. 完成业务需求梳理，确定 PC 管理后台、移动端 H5、后端服务和数据库四部分架构。
2. 建立单位、人员、书架、分类、书目、实体书等核心数据模型与 CRUD 接口。
3. 完成借书、还书、续借、逾期刷新，以及人员身份匹配、上下架和丢失校验等核心规则。
4. 增加动态条件查询、可配置借阅参数、工作台统计、操作日志和书架二维码。
5. 完成捐赠审核、短信对接框架和简化 Token 登录认证，后端编译、启动及登录接口验证通过。
6. 完成“墨卷”PC 管理后台与移动借阅 H5，支持真实接口和演示数据两种体验方式。

## 说明

这是一个教学和原型项目。生产部署前应增加密码哈希、正式会话鉴权、权限控制、自动化测试和第三方短信服务配置。
