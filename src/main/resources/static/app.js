(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const pageContent = $("pageContent");

  const pageMeta = {
    dashboard: ["工作台", "总览", "一眼看清馆藏与流转情况"],
    catalogs: ["书目管理", "馆藏", "维护同一种图书的公共资料"],
    copies: ["实体图书", "馆藏", "管理每一本拥有独立编号的图书"],
    categories: ["图书分类", "馆藏", "建立清晰而克制的知识脉络"],
    shelves: ["书架管理", "馆藏", "维护地点、层数与专属二维码"],
    borrows: ["借阅记录", "流转", "追踪借出、续借、逾期与归还"],
    donations: ["捐赠审核", "流转", "让每一次赠予都有迹可循"],
    organizations: ["单位管理", "名录", "维护可参与借阅的单位信息"],
    persons: ["人员管理", "名录", "管理借阅人员与身份验证信息"],
    sms: ["短信记录", "系统", "查看到期与逾期提醒结果"],
    params: ["系统参数", "系统", "调整借阅规则与续借期限"],
    logs: ["操作日志", "系统", "重要业务操作留痕"],
    h5: ["移动借阅台", "体验", "模拟扫码后的借、还、捐流程"]
  };

  const endpoints = {
    catalogs: "/api/catalogs",
    copies: "/api/book-copies",
    categories: "/api/categories",
    shelves: "/api/shelves",
    borrows: "/api/borrow-records",
    donations: "/api/donations",
    organizations: "/api/organizations",
    persons: "/api/persons",
    sms: "/api/sms-logs",
    params: "/api/system-parameters",
    logs: "/api/operation-logs",
    stats: "/api/dashboard/stats"
  };

  const demoSeed = {
    categories: [
      { id: 1, name: "文学", status: 1, remark: "小说、散文与诗歌", createTime: "2026-06-18T09:20:00", updateTime: "2026-08-02T14:10:00" },
      { id: 2, name: "历史", status: 1, remark: "历史与人物传记", createTime: "2026-06-18T09:25:00", updateTime: "2026-07-26T10:40:00" },
      { id: 3, name: "艺术", status: 1, remark: "设计、绘画与审美", createTime: "2026-06-18T09:28:00", updateTime: "2026-07-29T16:22:00" },
      { id: 4, name: "科学", status: 0, remark: "自然科学与技术", createTime: "2026-06-18T09:30:00", updateTime: "2026-07-10T11:05:00" }
    ],
    catalogs: [
      { id: 1, title: "人间草木", isbn: "9787530219914", categoryId: 1, author: "汪曾祺", publisher: "北京十月文艺出版社", publishDate: "2019-10-01", description: "草木虫鱼，皆有温情。", coverUrl: "", createTime: "2026-06-19T10:10:00", updateTime: "2026-08-09T13:26:00" },
      { id: 2, title: "万历十五年", isbn: "9787108009821", categoryId: 2, author: "黄仁宇", publisher: "生活·读书·新知三联书店", publishDate: "1997-05-01", description: "从细微处观察历史。", coverUrl: "", createTime: "2026-06-20T14:20:00", updateTime: "2026-08-07T09:12:00" },
      { id: 3, title: "美的历程", isbn: "9787208021341", categoryId: 3, author: "李泽厚", publisher: "生活·读书·新知三联书店", publishDate: "2009-07-01", description: "中国古典艺术的审美巡礼。", coverUrl: "", createTime: "2026-06-22T09:18:00", updateTime: "2026-08-06T16:30:00" },
      { id: 4, title: "苏东坡传", isbn: "9787544270004", categoryId: 2, author: "林语堂", publisher: "湖南文艺出版社", publishDate: "2016-06-01", description: "豁达而丰盛的一生。", coverUrl: "", createTime: "2026-06-24T16:20:00", updateTime: "2026-08-01T11:18:00" },
      { id: 5, title: "长安的荔枝", isbn: "9787572608582", categoryId: 1, author: "马伯庸", publisher: "湖南文艺出版社", publishDate: "2022-10-01", description: "一骑红尘背后的千难万险。", coverUrl: "", createTime: "2026-06-28T11:40:00", updateTime: "2026-07-30T14:50:00" }
    ],
    shelves: [
      { id: 1, shelfCode: "SJ-001", name: "松风书架", location: "机关一楼东厅", layerCount: 4, qrToken: "demo-001", status: 1, remark: "文学与艺术", createTime: "2026-06-10T09:00:00", updateTime: "2026-08-08T10:10:00" },
      { id: 2, shelfCode: "SJ-002", name: "听雨书架", location: "机关二楼连廊", layerCount: 3, qrToken: "demo-002", status: 1, remark: "历史与社科", createTime: "2026-06-10T09:10:00", updateTime: "2026-08-06T10:10:00" },
      { id: 3, shelfCode: "SJ-003", name: "竹影书架", location: "党员活动室", layerCount: 4, qrToken: "demo-003", status: 1, remark: "主题阅读", createTime: "2026-06-10T09:20:00", updateTime: "2026-08-03T10:10:00" },
      { id: 4, shelfCode: "SJ-004", name: "清和书架", location: "职工之家", layerCount: 2, qrToken: "demo-004", status: 0, remark: "维护中", createTime: "2026-06-10T09:30:00", updateTime: "2026-07-30T10:10:00" }
    ],
    copies: [
      { id: 1, bookCode: "MJ-2026-0001", catalogId: 1, shelfId: 1, shelfLayer: 1, physicalStatus: 0, shelvingStatus: 1, borrowingStatus: 0, remark: "", createTime: "2026-07-01T09:10:00", updateTime: "2026-08-09T09:10:00" },
      { id: 2, bookCode: "MJ-2026-0002", catalogId: 2, shelfId: 2, shelfLayer: 2, physicalStatus: 0, shelvingStatus: 1, borrowingStatus: 1, remark: "", createTime: "2026-07-01T09:12:00", updateTime: "2026-08-10T11:20:00" },
      { id: 3, bookCode: "MJ-2026-0003", catalogId: 3, shelfId: 1, shelfLayer: 2, physicalStatus: 0, shelvingStatus: 1, borrowingStatus: 0, remark: "", createTime: "2026-07-01T09:14:00", updateTime: "2026-08-10T14:08:00" },
      { id: 4, bookCode: "MJ-2026-0004", catalogId: 4, shelfId: 2, shelfLayer: 1, physicalStatus: 0, shelvingStatus: 1, borrowingStatus: 2, remark: "", createTime: "2026-07-01T09:16:00", updateTime: "2026-08-08T15:30:00" },
      { id: 5, bookCode: "MJ-2026-0005", catalogId: 5, shelfId: 3, shelfLayer: 3, physicalStatus: 0, shelvingStatus: 1, borrowingStatus: 0, remark: "", createTime: "2026-07-01T09:18:00", updateTime: "2026-08-09T15:20:00" },
      { id: 6, bookCode: "MJ-2026-0006", catalogId: 1, shelfId: null, shelfLayer: null, physicalStatus: 0, shelvingStatus: 0, borrowingStatus: 0, remark: "待编目上架", createTime: "2026-07-05T10:20:00", updateTime: "2026-08-07T10:20:00" },
      { id: 7, bookCode: "MJ-2026-0007", catalogId: 3, shelfId: null, shelfLayer: null, physicalStatus: 1, shelvingStatus: 2, borrowingStatus: 0, remark: "盘点登记丢失", createTime: "2026-07-06T10:20:00", updateTime: "2026-08-05T10:20:00" }
    ],
    organizations: [
      { id: 1, name: "机关党委", contactInfo: "0371-6588 1201", status: 1, remark: "", createTime: "2026-06-12T09:00:00", updateTime: "2026-08-01T12:10:00" },
      { id: 2, name: "宣传教育处", contactInfo: "0371-6588 1208", status: 1, remark: "", createTime: "2026-06-12T09:10:00", updateTime: "2026-08-01T12:10:00" },
      { id: 3, name: "离退休干部处", contactInfo: "0371-6588 1216", status: 1, remark: "", createTime: "2026-06-12T09:20:00", updateTime: "2026-08-01T12:10:00" }
    ],
    persons: [
      { id: 1, organizationId: 1, name: "周远", phone: "13800001234", rankName: "一级主任科员", status: 1, remark: "", createTime: "2026-06-15T09:00:00", updateTime: "2026-07-30T14:10:00" },
      { id: 2, organizationId: 2, name: "林溪", phone: "13900005678", rankName: "四级调研员", status: 1, remark: "", createTime: "2026-06-15T09:10:00", updateTime: "2026-07-30T14:10:00" },
      { id: 3, organizationId: 1, name: "陈墨", phone: "13600009921", rankName: "科员", status: 1, remark: "", createTime: "2026-06-15T09:20:00", updateTime: "2026-07-30T14:10:00" },
      { id: 4, organizationId: 3, name: "赵晴", phone: "13500004321", rankName: "二级调研员", status: 0, remark: "已调离", createTime: "2026-06-15T09:30:00", updateTime: "2026-07-30T14:10:00" }
    ],
    borrows: [
      { id: 1, personId: 1, organizationId: 1, bookCopyId: 2, borrowTime: "2026-08-05T10:16:00", dueTime: "2026-08-20T10:16:00", actualReturnTime: null, borrowShelfId: 2, borrowShelfLayer: 2, returnShelfId: null, returnShelfLayer: null, status: 0, renewCount: 0, createTime: "2026-08-05T10:16:00", updateTime: "2026-08-05T10:16:00" },
      { id: 2, personId: 2, organizationId: 2, bookCopyId: 4, borrowTime: "2026-07-18T14:30:00", dueTime: "2026-08-02T14:30:00", actualReturnTime: null, borrowShelfId: 2, borrowShelfLayer: 1, returnShelfId: null, returnShelfLayer: null, status: 1, renewCount: 0, createTime: "2026-07-18T14:30:00", updateTime: "2026-08-03T00:05:00" },
      { id: 3, personId: 3, organizationId: 1, bookCopyId: 3, borrowTime: "2026-07-22T09:20:00", dueTime: "2026-08-06T09:20:00", actualReturnTime: "2026-08-04T16:12:00", borrowShelfId: 1, borrowShelfLayer: 2, returnShelfId: 1, returnShelfLayer: 2, status: 2, renewCount: 0, createTime: "2026-07-22T09:20:00", updateTime: "2026-08-04T16:12:00" },
      { id: 4, personId: 1, organizationId: 1, bookCopyId: 1, borrowTime: "2026-07-10T11:08:00", dueTime: "2026-07-25T11:08:00", actualReturnTime: "2026-07-24T15:26:00", borrowShelfId: 1, borrowShelfLayer: 1, returnShelfId: 1, returnShelfLayer: 1, status: 2, renewCount: 1, createTime: "2026-07-10T11:08:00", updateTime: "2026-07-24T15:26:00" }
    ],
    donations: [
      { id: 1, bookTitle: "中国美学十五讲", quantity: 2, anonymous: false, personId: 3, organizationId: 1, directed: false, directedLocation: "", status: 0, remark: "", createTime: "2026-08-10T16:20:00", updateTime: "2026-08-10T16:20:00" },
      { id: 2, bookTitle: "乡土中国", quantity: 5, anonymous: true, personId: null, organizationId: null, directed: true, directedLocation: "卢氏县", status: 0, remark: "定向捐赠", createTime: "2026-08-09T09:15:00", updateTime: "2026-08-09T09:15:00" },
      { id: 3, bookTitle: "古文观止", quantity: 3, anonymous: false, personId: 2, organizationId: 2, directed: false, directedLocation: "", status: 1, remark: "品相良好，同意入藏", createTime: "2026-08-02T11:08:00", updateTime: "2026-08-03T14:20:00" },
      { id: 4, bookTitle: "旧杂志合订本", quantity: 1, anonymous: false, personId: 1, organizationId: 1, directed: false, directedLocation: "", status: 2, remark: "暂不符合入藏标准", createTime: "2026-07-28T10:20:00", updateTime: "2026-07-29T09:18:00" }
    ],
    sms: [
      { id: 1, personId: 2, phone: "139****5678", content: "您借阅的《苏东坡传》已经逾期，请及时归还。", type: "逾期提醒", status: 1, failReason: "", createTime: "2026-08-11T08:00:00" },
      { id: 2, personId: 1, phone: "138****1234", content: "您借阅的图书将在3天后到期，请留意归还时间。", type: "到期提醒", status: 1, failReason: "", createTime: "2026-08-10T08:00:00" },
      { id: 3, personId: 3, phone: "136****9921", content: "您的捐赠申请已审核通过，感谢支持。", type: "审核通知", status: 2, failReason: "通道暂时拥堵", createTime: "2026-08-03T14:21:00" }
    ],
    params: [
      { id: 1, paramName: "borrow_limit", paramValue: "2", description: "每人最多同时借阅图书数量", createTime: "2026-06-01T09:00:00", updateTime: "2026-08-01T09:00:00" },
      { id: 2, paramName: "borrow_days", paramValue: "15", description: "借阅期限（自然日）", createTime: "2026-06-01T09:00:00", updateTime: "2026-08-01T09:00:00" },
      { id: 3, paramName: "renewal_days", paramValue: "15", description: "续借期限（自然日）", createTime: "2026-06-01T09:00:00", updateTime: "2026-08-01T09:00:00" }
    ],
    logs: [
      { id: 1, operator: "系统管理员", operationType: "UPDATE", targetType: "BOOK_COPY", targetId: 7, description: "实体图书 MJ-2026-0007 登记丢失", createTime: "2026-08-11T09:42:00" },
      { id: 2, operator: "图书管理员", operationType: "APPROVE", targetType: "DONATION", targetId: 3, description: "审核通过捐赠《古文观止》3 本", createTime: "2026-08-10T14:20:00" },
      { id: 3, operator: "系统任务", operationType: "REFRESH", targetType: "BORROW_RECORD", targetId: null, description: "刷新逾期状态，共更新 1 条记录", createTime: "2026-08-10T00:05:00" },
      { id: 4, operator: "图书管理员", operationType: "SHELVE", targetType: "BOOK_COPY", targetId: 5, description: "图书上架至竹影书架第 3 层", createTime: "2026-08-09T15:20:00" }
    ]
  };

  const state = {
    session: null,
    demo: false,
    data: {},
    route: "dashboard",
    dialog: null,
    h5Tab: "borrow",
    h5ShelfId: null,
    h5Layer: null,
    loading: 0
  };

  const configs = {
    catalogs: {
      key: "catalogs", title: "书目管理", subtitle: "ISBN 识别同一种图书，实体副本另行编号", search: "搜索书名、作者或 ISBN", dependencies: ["categories"],
      fields: [
        { name: "title", label: "书名", required: true, full: true },
        { name: "isbn", label: "ISBN" },
        { name: "categoryId", label: "图书分类", type: "select", options: () => optionList("categories", "name") },
        { name: "author", label: "作者" },
        { name: "publisher", label: "出版社" },
        { name: "publishDate", label: "出版日期", type: "date" },
        { name: "coverUrl", label: "封面地址", full: true },
        { name: "description", label: "内容简介", type: "textarea", full: true }
      ],
      columns: [
        { label: "书目信息", render: (x) => primary(x.title, x.isbn || "暂无 ISBN") },
        { label: "分类", render: (x) => lookup("categories", x.categoryId, "name") || "未分类" },
        { label: "作者", render: (x) => esc(x.author || "—") },
        { label: "出版社", render: (x) => esc(x.publisher || "—") },
        { label: "最近更新", render: (x) => formatDate(x.updateTime) }
      ]
    },
    copies: {
      key: "copies", title: "实体图书", subtitle: "每一本实体书都有唯一的系统内编号", search: "搜索编号、书名、书架", dependencies: ["catalogs", "shelves"],
      fields: [
        { name: "bookCode", label: "系统内编号", required: true },
        { name: "catalogId", label: "所属书目", type: "select", required: true, options: () => optionList("catalogs", "title") },
        { name: "physicalStatus", label: "实体状态", type: "select", required: true, default: 0, options: [{ value: 0, label: "正常" }, { value: 1, label: "已丢失" }] },
        { name: "shelvingStatus", label: "上架状态", type: "select", required: true, default: 0, options: [{ value: 0, label: "待上架" }, { value: 1, label: "在架" }, { value: 2, label: "已下架" }] },
        { name: "borrowingStatus", label: "借阅状态", type: "select", required: true, default: 0, options: [{ value: 0, label: "未借出" }, { value: 1, label: "已借出" }, { value: 2, label: "已逾期" }] },
        { name: "remark", label: "备注", type: "textarea", full: true }
      ],
      columns: [
        { label: "实体编号", render: (x) => primary(x.bookCode, `ID ${x.id}`) },
        { label: "书名", render: (x) => esc(lookup("catalogs", x.catalogId, "title") || `书目 #${x.catalogId}`) },
        { label: "位置", render: (x) => esc(bookLocation(x)) },
        { label: "实体状态", render: (x) => statusChip(x.physicalStatus === 0 ? "正常" : "已丢失", x.physicalStatus === 0 ? "green" : "red") },
        { label: "上架状态", render: (x) => statusChip(["待上架", "在架", "已下架"][x.shelvingStatus] || "未知", ["gold", "green", "gray"][x.shelvingStatus] || "gray") },
        { label: "借阅状态", render: (x) => statusChip(["未借出", "已借出", "已逾期"][x.borrowingStatus] || "未知", ["green", "gold", "red"][x.borrowingStatus] || "gray") }
      ],
      rowActions: (x) => `${x.shelvingStatus !== 1 && x.physicalStatus === 0 && x.borrowingStatus === 0 ? actionBtn("shelve", x.id, "上架") : ""}${x.shelvingStatus === 1 && x.borrowingStatus === 0 ? actionBtn("unshelve", x.id, "下架") : ""}${x.physicalStatus === 0 && x.borrowingStatus === 0 ? actionBtn("lost", x.id, "丢失", true) : ""}`
    },
    categories: {
      key: "categories", title: "图书分类", subtitle: "用简洁分类帮助读者快速找到一本书", search: "搜索分类名称或备注",
      fields: [
        { name: "name", label: "分类名称", required: true },
        { name: "status", label: "状态", type: "select", required: true, default: 1, options: [{ value: 1, label: "启用" }, { value: 0, label: "停用" }] },
        { name: "remark", label: "备注", type: "textarea", full: true }
      ],
      columns: [
        { label: "分类名称", render: (x) => primary(x.name, `分类编号 ${String(x.id).padStart(2, "0")}`) },
        { label: "状态", render: (x) => enabledChip(x.status) },
        { label: "备注", render: (x) => esc(x.remark || "—") },
        { label: "更新时间", render: (x) => formatDate(x.updateTime) }
      ]
    },
    organizations: {
      key: "organizations", title: "单位管理", subtitle: "停用单位保留历史记录，但不可发起新借阅", search: "搜索单位名称、联系方式",
      fields: [
        { name: "name", label: "单位名称", required: true, full: true },
        { name: "contactInfo", label: "联系方式" },
        { name: "status", label: "状态", type: "select", required: true, default: 1, options: [{ value: 1, label: "启用" }, { value: 0, label: "停用" }] },
        { name: "remark", label: "备注", type: "textarea", full: true }
      ],
      columns: [
        { label: "单位", render: (x) => primary(x.name, `单位编号 ${String(x.id).padStart(3, "0")}`) },
        { label: "联系方式", render: (x) => esc(x.contactInfo || "—") },
        { label: "人员数量", render: (x) => `${(state.data.persons || []).filter(p => p.organizationId === x.id).length} 人` },
        { label: "状态", render: (x) => enabledChip(x.status) },
        { label: "更新时间", render: (x) => formatDate(x.updateTime) }
      ],
      dependencies: ["persons"]
    },
    persons: {
      key: "persons", title: "人员管理", subtitle: "同单位同名人员通过手机号后四位进一步验证", search: "搜索姓名、单位、手机号或职级", dependencies: ["organizations"],
      fields: [
        { name: "organizationId", label: "所属单位", type: "select", required: true, options: () => optionList("organizations", "name", (x) => x.status === 1) },
        { name: "name", label: "姓名", required: true },
        { name: "phone", label: "手机号", required: true },
        { name: "rankName", label: "职级" },
        { name: "status", label: "状态", type: "select", required: true, default: 1, options: [{ value: 1, label: "启用" }, { value: 0, label: "停用" }] },
        { name: "remark", label: "备注", type: "textarea", full: true }
      ],
      columns: [
        { label: "人员", render: (x) => primary(x.name, maskPhone(x.phone)) },
        { label: "所属单位", render: (x) => esc(lookup("organizations", x.organizationId, "name") || "—") },
        { label: "职级", render: (x) => esc(x.rankName || "—") },
        { label: "状态", render: (x) => enabledChip(x.status) },
        { label: "更新时间", render: (x) => formatDate(x.updateTime) }
      ]
    },
    shelves: {
      key: "shelves", title: "书架管理", subtitle: "每个书架都拥有唯一编号与专属二维码", search: "搜索书架名称、编号或地点",
      dependencies: ["copies"],
      fields: [
        { name: "shelfCode", label: "书架编号", required: true },
        { name: "name", label: "书架名称", required: true },
        { name: "location", label: "所在地点", required: true, full: true },
        { name: "layerCount", label: "层数", type: "number", min: 1, max: 4, required: true, default: 1 },
        { name: "status", label: "状态", type: "select", required: true, default: 1, options: [{ value: 1, label: "启用" }, { value: 0, label: "停用" }] },
        { name: "remark", label: "备注", type: "textarea", full: true }
      ]
    },
    donations: {
      key: "donations", title: "捐赠审核", subtitle: "非定向捐赠审核后可转入图书信息库", search: "搜索图书、捐赠人或地点", dependencies: ["persons", "organizations"], allowCreate: false,
      columns: [
        { label: "捐赠图书", render: (x) => primary(x.bookTitle, `${x.quantity} 本 · ${x.anonymous ? "匿名捐赠" : (lookup("persons", x.personId, "name") || "实名捐赠")}`) },
        { label: "所属单位", render: (x) => esc(x.anonymous ? "匿名" : (lookup("organizations", x.organizationId, "name") || "—")) },
        { label: "捐赠方向", render: (x) => x.directed ? statusChip(x.directedLocation || "定向捐赠", "blue") : statusChip("入藏捐赠", "green") },
        { label: "审核状态", render: (x) => statusChip(["待审核", "已通过", "已拒绝"][x.status] || "未知", ["gold", "green", "red"][x.status] || "gray") },
        { label: "提交时间", render: (x) => formatDate(x.createTime) }
      ],
      rowActions: (x) => x.status === 0 ? `${actionBtn("approve", x.id, "通过")}${actionBtn("reject", x.id, "拒绝", true)}` : ""
    },
    borrows: {
      key: "borrows", title: "借阅记录", subtitle: "借阅中、已逾期和已归还记录统一留存", search: "搜索人员、单位、图书或编号", dependencies: ["persons", "organizations", "copies", "catalogs", "shelves"], allowCreate: false,
      columns: [
        { label: "图书", render: (x) => primary(bookTitleByCopy(x.bookCopyId), lookup("copies", x.bookCopyId, "bookCode") || `副本 #${x.bookCopyId}`) },
        { label: "借阅人员", render: (x) => primary(lookup("persons", x.personId, "name") || `人员 #${x.personId}`, lookup("organizations", x.organizationId, "name") || "") },
        { label: "借出位置", render: (x) => esc(`${lookup("shelves", x.borrowShelfId, "name") || "书架"} · ${x.borrowShelfLayer} 层`) },
        { label: "借出 / 应还", render: (x) => primary(formatDate(x.borrowTime), `应还 ${formatDate(x.dueTime)}`) },
        { label: "状态", render: (x) => statusChip(["借阅中", "已逾期", "已归还"][x.status] || "未知", ["gold", "red", "green"][x.status] || "gray") },
        { label: "续借", render: (x) => x.renewCount ? "已续借" : "未续借" }
      ],
      rowActions: (x) => x.status === 0 && !x.renewCount ? actionBtn("renew", x.id, "续借") : ""
    },
    sms: {
      key: "sms", title: "短信记录", subtitle: "提醒结果由短信服务写入，此处只读展示", search: "搜索手机号、提醒类型或内容", allowCreate: false, readOnly: true,
      columns: [
        { label: "接收号码", render: (x) => primary(x.phone, lookup("persons", x.personId, "name") || "系统通知") },
        { label: "类型", render: (x) => statusChip(x.type, "blue") },
        { label: "短信内容", render: (x) => `<span title="${escAttr(x.content)}">${esc(truncate(x.content, 32))}</span>` },
        { label: "发送状态", render: (x) => statusChip(["待发送", "已发送", "发送失败"][x.status] || "未知", ["gold", "green", "red"][x.status] || "gray") },
        { label: "发送时间", render: (x) => formatDate(x.createTime) },
        { label: "失败原因", render: (x) => esc(x.failReason || "—") }
      ], dependencies: ["persons"]
    },
    logs: {
      key: "logs", title: "操作日志", subtitle: "重要状态变化与业务动作不可修改", search: "搜索操作人、对象或描述", allowCreate: false, readOnly: true,
      columns: [
        { label: "时间", render: (x) => primary(formatDate(x.createTime), `日志 #${x.id}`) },
        { label: "操作人", render: (x) => esc(x.operator || "系统") },
        { label: "动作", render: (x) => statusChip(actionName(x.operationType), actionTone(x.operationType)) },
        { label: "对象", render: (x) => esc(`${targetName(x.targetType)}${x.targetId ? ` #${x.targetId}` : ""}`) },
        { label: "说明", render: (x) => esc(x.description || "—") }
      ]
    }
  };

  function esc(value) {
    return String(value ?? "").replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
  }
  function escAttr(value) { return esc(value).replace(/`/g, "&#96;"); }
  function truncate(value, length) { const text = String(value || ""); return text.length > length ? `${text.slice(0, length)}…` : text; }
  function formatDate(value, time = true) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return esc(value);
    return new Intl.DateTimeFormat("zh-CN", time ? { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false } : { year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
  }
  function primary(title, subtitle) { return `<div class="primary-cell"><strong>${esc(title || "—")}</strong><small>${esc(subtitle || "")}</small></div>`; }
  function statusChip(text, tone = "gray") { return `<span class="status-chip ${tone}">${esc(text)}</span>`; }
  function enabledChip(status) { return statusChip(status === 1 ? "已启用" : "已停用", status === 1 ? "green" : "gray"); }
  function maskPhone(phone) { const p = String(phone || ""); return p.length >= 7 ? `${p.slice(0, 3)}****${p.slice(-4)}` : p; }
  function lookup(key, id, field) { return (state.data[key] || []).find(x => String(x.id) === String(id))?.[field]; }
  function optionList(key, field, predicate = () => true) { return (state.data[key] || []).filter(predicate).map(x => ({ value: x.id, label: x[field] })); }
  function bookTitleByCopy(copyId) { const catalogId = (state.data.copies || []).find(x => String(x.id) === String(copyId))?.catalogId; return lookup("catalogs", catalogId, "title") || `图书 #${copyId}`; }
  function bookLocation(copy) { if (!copy.shelfId) return "尚未分配"; return `${lookup("shelves", copy.shelfId, "name") || `书架 #${copy.shelfId}`} · ${copy.shelfLayer || "?"} 层`; }
  function actionBtn(action, id, label, danger = false) { return `<button class="${danger ? "danger" : ""}" type="button" data-action="${action}" data-id="${id}">${label}</button>`; }
  function actionName(value) { return ({ UPDATE: "修改", APPROVE: "审核通过", REJECT: "审核拒绝", REFRESH: "状态刷新", SHELVE: "上架", UNSHELVE: "下架", CREATE: "新增", DELETE: "删除" })[value] || value || "操作"; }
  function actionTone(value) { return ["DELETE", "REJECT"].includes(value) ? "red" : ["APPROVE", "SHELVE", "CREATE"].includes(value) ? "green" : "blue"; }
  function targetName(value) { return ({ BOOK_COPY: "实体图书", DONATION: "捐赠", BORROW_RECORD: "借阅记录", SHELF: "书架", PERSON: "人员" })[value] || value || "系统"; }

  function setLoading(on) {
    state.loading += on ? 1 : -1;
    state.loading = Math.max(0, state.loading);
    $("loadingBar").classList.toggle("loading", state.loading > 0);
  }

  async function request(path, options = {}) {
    const { method = "GET", body, params } = options;
    let url = path;
    if (params) {
      const query = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => value !== undefined && value !== null && value !== "" && query.set(key, value));
      if (query.toString()) url += `${url.includes("?") ? "&" : "?"}${query}`;
    }
    setLoading(true);
    try {
      if (state.demo) return await demoRequest(url, method, body);
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", ...(state.session?.token ? { Authorization: `Bearer ${state.session.token}` } : {}) },
        body: body === undefined ? undefined : JSON.stringify(body)
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload || payload.code !== 200) throw new Error(payload?.message || `请求失败（${response.status}）`);
      return payload.data;
    } catch (error) {
      throw new Error(error.message || "无法连接后端服务");
    } finally {
      setLoading(false);
    }
  }

  async function demoRequest(url, method, body) {
    await new Promise(resolve => setTimeout(resolve, 140));
    const cleanUrl = decodeURIComponent(url.split("?")[0]);
    if (cleanUrl === endpoints.stats) return computeStats();
    const key = Object.keys(endpoints).find(k => k !== "stats" && endpoints[k] === cleanUrl);
    if (key && method === "GET") return clone(state.data[key] || []);
    if (cleanUrl === "/api/borrow-records/refresh-overdue") return 1;
    if (cleanUrl === "/api/borrow-records/borrow") return demoBorrow(body);
    if (cleanUrl === "/api/borrow-records/return") return demoReturn(body);

    const exactAction = cleanUrl.match(/^\/api\/(book-copies|donations|borrow-records)\/(\d+)\/(shelve|unshelve|lost|approve|reject|renew)$/);
    if (exactAction) return demoAction(exactAction[1], Number(exactAction[2]), exactAction[3], url);

    const resourceMatch = cleanUrl.match(/^\/api\/(catalogs|book-copies|categories|shelves|donations|organizations|persons)\/?(\d+)?$/);
    if (resourceMatch) {
      const keyMap = { catalogs: "catalogs", "book-copies": "copies", categories: "categories", shelves: "shelves", donations: "donations", organizations: "organizations", persons: "persons" };
      const resourceKey = keyMap[resourceMatch[1]];
      const id = resourceMatch[2] ? Number(resourceMatch[2]) : null;
      const list = state.data[resourceKey];
      if (method === "POST") {
        const record = { ...clone(body), id: Math.max(0, ...list.map(x => Number(x.id))) + 1, createTime: new Date().toISOString(), updateTime: new Date().toISOString() };
        if (resourceKey === "donations") record.status = 0;
        list.unshift(record);
        return clone(record);
      }
      if (method === "PUT") {
        const index = list.findIndex(x => x.id === id);
        list[index] = { ...list[index], ...clone(body), id, updateTime: new Date().toISOString() };
        return clone(list[index]);
      }
      if (method === "DELETE") {
        state.data[resourceKey] = list.filter(x => x.id !== id);
        return null;
      }
    }

    const paramMatch = cleanUrl.match(/^\/api\/system-parameters\/(.+)$/);
    if (paramMatch && method === "PUT") {
      const query = new URLSearchParams(url.split("?")[1] || "");
      const item = state.data.params.find(x => x.paramName === paramMatch[1]);
      if (item) { item.paramValue = query.get("paramValue") || item.paramValue; item.updateTime = new Date().toISOString(); }
      return null;
    }
    return null;
  }

  function demoAction(resource, id, action, url) {
    if (resource === "book-copies") {
      const item = state.data.copies.find(x => x.id === id);
      if (action === "shelve") {
        const query = new URLSearchParams(url.split("?")[1] || "");
        item.shelfId = Number(query.get("shelfId")); item.shelfLayer = Number(query.get("shelfLayer")); item.shelvingStatus = 1;
      } else if (action === "unshelve") { item.shelvingStatus = 2; }
      else if (action === "lost") { item.physicalStatus = 1; item.shelvingStatus = 2; }
      item.updateTime = new Date().toISOString();
      return clone(item);
    }
    if (resource === "donations") {
      const item = state.data.donations.find(x => x.id === id);
      item.status = action === "approve" ? 1 : 2;
      item.remark = new URLSearchParams(url.split("?")[1] || "").get("remark") || "";
      item.updateTime = new Date().toISOString();
      return clone(item);
    }
    if (resource === "borrow-records" && action === "renew") {
      const item = state.data.borrows.find(x => x.id === id);
      item.renewCount = 1;
      item.dueTime = new Date(new Date(item.dueTime).getTime() + 15 * 86400000).toISOString();
      return clone(item);
    }
    return null;
  }

  function demoBorrow(body) {
    const person = state.data.persons.find(p => p.organizationId === Number(body.organizationId) && p.name === body.name && (!body.phoneLast4 || p.phone.endsWith(body.phoneLast4)));
    if (!person) throw new Error("未匹配到人员信息，如需操作请联系管理员，感谢您的理解！");
    const records = body.bookCopyIds.map(copyId => {
      const copy = state.data.copies.find(x => x.id === Number(copyId));
      if (!copy || copy.borrowingStatus !== 0) throw new Error("所选图书状态已变化，请重新选择");
      copy.borrowingStatus = 1;
      const now = new Date();
      const record = { id: Math.max(0, ...state.data.borrows.map(x => x.id)) + 1, personId: person.id, organizationId: person.organizationId, bookCopyId: copy.id, borrowTime: now.toISOString(), dueTime: new Date(now.getTime() + 15 * 86400000).toISOString(), actualReturnTime: null, borrowShelfId: copy.shelfId, borrowShelfLayer: copy.shelfLayer, returnShelfId: null, returnShelfLayer: null, status: 0, renewCount: 0, createTime: now.toISOString(), updateTime: now.toISOString() };
      state.data.borrows.unshift(record);
      return record;
    });
    return clone(records);
  }

  function demoReturn(body) {
    const person = state.data.persons.find(p => p.organizationId === Number(body.organizationId) && p.name === body.name && (!body.phoneLast4 || p.phone.endsWith(body.phoneLast4)));
    if (!person) throw new Error("未匹配到人员信息，如需操作请联系管理员，感谢您的理解！");
    const now = new Date().toISOString();
    return body.borrowRecordIds.map(recordId => {
      const record = state.data.borrows.find(x => x.id === Number(recordId));
      if (!record || record.personId !== person.id) throw new Error("借阅记录不属于当前人员");
      if (record.borrowShelfId !== Number(body.shelfId) || record.borrowShelfLayer !== Number(body.shelfLayer)) throw new Error("图书必须归还到借出时的原书架和原层号");
      record.status = 2; record.actualReturnTime = now; record.returnShelfId = Number(body.shelfId); record.returnShelfLayer = Number(body.shelfLayer);
      const copy = state.data.copies.find(x => x.id === record.bookCopyId); if (copy) copy.borrowingStatus = 0;
      return clone(record);
    });
  }

  function computeStats() {
    return {
      catalogCount: (state.data.catalogs || []).length,
      copyCount: (state.data.copies || []).length,
      shelvedCount: (state.data.copies || []).filter(x => x.shelvingStatus === 1).length,
      borrowedCount: (state.data.copies || []).filter(x => x.borrowingStatus === 1).length,
      overdueCount: (state.data.copies || []).filter(x => x.borrowingStatus === 2).length,
      lostCount: (state.data.copies || []).filter(x => x.physicalStatus === 1).length
    };
  }

  async function loadResource(key, force = false) {
    if (!force && state.data[key]) return state.data[key];
    const data = await request(endpoints[key]);
    state.data[key] = Array.isArray(data) ? data : data || [];
    return state.data[key];
  }

  async function ensureData(keys, force = false) {
    await Promise.all(keys.map(key => loadResource(key, force)));
  }

  function pageHeading(title, subtitle, actions = "") {
    return `<div class="page-heading"><div><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div>${actions ? `<div class="page-heading-actions">${actions}</div>` : ""}</div>`;
  }

  async function renderRoute(force = false) {
    if (!state.session) return;
    const route = (location.hash || "#dashboard").slice(1).split("?")[0];
    state.route = pageMeta[route] ? route : "dashboard";
    const meta = pageMeta[state.route];
    $("pageTitle").textContent = meta[0];
    $("breadcrumb").textContent = `墨卷 / ${meta[1]}`;
    document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.route === state.route));
    pageContent.innerHTML = `<div class="empty-state"><i>墨</i><strong>正在展卷</strong><span>数据与页面正在相逢…</span></div>`;
    try {
      if (state.route === "dashboard") await renderDashboard(force);
      else if (state.route === "params") await renderParameters(force);
      else if (state.route === "h5") await renderH5(force);
      else if (configs[state.route]) await renderManagement(configs[state.route], force);
      await updateBadges();
    } catch (error) {
      renderError(error);
    }
    closeSidebar();
  }

  async function renderDashboard(force) {
    await ensureData(["catalogs", "copies", "shelves", "borrows", "donations", "persons", "organizations"], force);
    const stats = state.demo ? computeStats() : await request(endpoints.stats);
    const now = new Date();
    const dateText = new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "long", day: "numeric", weekday: "long" }).format(now);
    const statsItems = [
      ["书目总数", stats.catalogCount, "种公共书目资料", "目", ""],
      ["实体图书", stats.copyCount, "本独立编号图书", "册", ""],
      ["当前在架", stats.shelvedCount, "本可供读者取阅", "架", "jade"],
      ["借阅之中", stats.borrowedCount, "本正在流转", "借", ""],
      ["已经逾期", stats.overdueCount, "笔需要及时跟进", "期", "red"],
      ["登记丢失", stats.lostCount, "本已停止流转", "失", "red"]
    ];
    const recent = [...state.data.borrows].sort((a, b) => new Date(b.updateTime || b.createTime) - new Date(a.updateTime || a.createTime)).slice(0, 6);
    const shelfMetrics = state.data.shelves.filter(x => x.status === 1).slice(0, 4).map(shelf => {
      const count = state.data.copies.filter(copy => copy.shelfId === shelf.id && copy.shelvingStatus === 1).length;
      return { ...shelf, count, percent: Math.min(100, Math.max(8, count * 12 + shelf.layerCount * 6)) };
    });
    pageContent.innerHTML = `
      <section class="dashboard-hero">
        <div class="hero-copy"><p class="date">${esc(dateText)} · 馆藏日览</p><h1>${greeting()}，${esc(state.session.realName || state.session.username || "馆员")}</h1><p>今日亦宜读书。馆藏安然，静候每一次相遇。</p></div>
        <div class="hero-quote">书卷多情似故人<br>晨昏忧乐每相亲</div>
      </section>
      <section class="stats-grid">${statsItems.map(x => `<article class="stat-card ${x[4]}" data-mark="${x[3]}"><p>${x[0]}</p><strong>${x[1]}</strong><small>${x[2]}</small></article>`).join("")}</section>
      <section class="dashboard-grid">
        <article class="card">
          <div class="card-title"><div><h3>近期流转</h3><p>最近发生的借阅与归还记录</p></div><button type="button" data-route-link="borrows">查看全部 →</button></div>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>图书</th><th>借阅人</th><th>借出时间</th><th>应还时间</th><th>状态</th></tr></thead><tbody>
            ${recent.length ? recent.map(record => `<tr><td>${primary(bookTitleByCopy(record.bookCopyId), lookup("copies", record.bookCopyId, "bookCode"))}</td><td>${primary(lookup("persons", record.personId, "name"), lookup("organizations", record.organizationId, "name"))}</td><td>${formatDate(record.borrowTime)}</td><td>${formatDate(record.dueTime)}</td><td>${statusChip(["借阅中", "已逾期", "已归还"][record.status], ["gold", "red", "green"][record.status])}</td></tr>`).join("") : emptyRow(5)}</tbody></table></div>
        </article>
        <div class="dashboard-side">
          <article class="card"><div class="card-title"><div><h3>常用操作</h3><p>从这里快速开始</p></div></div><div class="quick-actions">
            ${quickAction("册", "录入实体书", "为图书分配唯一编号", "copies", "new")}
            ${quickAction("借", "借阅办理", "打开移动借阅台", "h5", "borrow")}
            ${quickAction("架", "书架维护", "查看位置与二维码", "shelves")}
            ${quickAction("赠", "捐赠审核", `${state.data.donations.filter(x => x.status === 0).length} 条等待处理`, "donations")}
          </div></article>
          <article class="card"><div class="card-title"><div><h3>书架概览</h3><p>在架图书分布</p></div><button type="button" data-route-link="shelves">全部书架 →</button></div><div class="shelf-list">
            ${shelfMetrics.map(s => `<div class="shelf-progress"><header><span>${esc(s.name)}</span><span>${s.count} 本 · ${s.layerCount} 层</span></header><div class="progress-track"><i style="width:${s.percent}%"></i></div></div>`).join("") || "<div class='empty-state'>暂无书架</div>"}
          </div></article>
        </div>
      </section>`;
  }

  function greeting() { const hour = new Date().getHours(); return hour < 11 ? "上午好" : hour < 14 ? "午安" : hour < 18 ? "下午好" : "晚上好"; }
  function quickAction(mark, title, desc, route, action = "") { return `<button class="quick-action" type="button" data-route-link="${route}" ${action ? `data-after-route="${action}"` : ""}><i>${mark}</i><span><strong>${title}</strong><small>${desc}</small></span></button>`; }

  async function renderManagement(config, force) {
    await ensureData([config.key, ...(config.dependencies || [])], force);
    const actions = `${config.key === "borrows" ? `<button class="secondary-action" type="button" data-action="refresh-overdue">刷新逾期</button><button class="primary-action" type="button" data-route-link="h5" data-after-route="borrow">办理借阅</button>` : ""}${config.allowCreate !== false && !config.readOnly ? `<button class="primary-action" type="button" data-action="new" data-resource="${config.key}">＋ 新增${config.title.replace("管理", "")}</button>` : ""}`;
    if (config.key === "shelves") return renderShelves(config, actions);
    pageContent.innerHTML = `${pageHeading(config.title, config.subtitle, actions)}<article class="card" data-table-card="${config.key}">${tableToolbar(config)}${tableMarkup(config, state.data[config.key])}</article>`;
  }

  function tableToolbar(config) {
    const filter = config.key === "borrows" ? `<select class="filter-select" data-table-filter="status"><option value="">全部状态</option><option value="0">借阅中</option><option value="1">已逾期</option><option value="2">已归还</option></select>` : config.key === "donations" ? `<select class="filter-select" data-table-filter="status"><option value="">全部状态</option><option value="0">待审核</option><option value="1">已通过</option><option value="2">已拒绝</option></select>` : "";
    return `<div class="toolbar"><div class="filter-row"><label class="search-box"><input type="search" data-table-search placeholder="${escAttr(config.search || "搜索记录")}"></label>${filter}</div><span class="result-count" data-result-count>共 ${state.data[config.key].length} 条</span></div>`;
  }

  function tableMarkup(config, items) {
    const actions = !config.readOnly;
    return `<div class="table-wrap"><table class="data-table"><thead><tr><th>序</th>${config.columns.map(c => `<th>${esc(c.label)}</th>`).join("")}${actions ? "<th>操作</th>" : ""}</tr></thead><tbody data-table-body>${renderRows(config, items)}</tbody></table></div><div class="table-footer"><span>数据来自${state.demo ? "演示缓存" : "后端接口"}</span><div class="pagination"><button class="active">1</button></div></div>`;
  }

  function renderRows(config, items) {
    if (!items.length) return emptyRow(config.columns.length + (config.readOnly ? 1 : 2));
    return items.map((item, index) => `<tr><td class="row-number">${String(index + 1).padStart(2, "0")}</td>${config.columns.map(column => `<td>${column.render(item)}</td>`).join("")}${!config.readOnly ? `<td><div class="row-actions">${config.rowActions ? config.rowActions(item) : ""}${config.fields ? `${actionBtn("edit", item.id, "编辑")}${actionBtn("delete", item.id, "删除", true)}` : `${config.key === "donations" ? actionBtn("delete", item.id, "删除", true) : ""}`}</div></td>` : ""}</tr>`).join("");
  }

  function emptyRow(colspan) { return `<tr><td colspan="${colspan}"><div class="empty-state"><i>空</i><strong>此处尚无记录</strong><span>留白，也是一种等待</span></div></td></tr>`; }

  function filterCurrentTable() {
    const config = configs[state.route];
    if (!config) return;
    const card = document.querySelector("[data-table-card]");
    if (!card) return;
    const keyword = card.querySelector("[data-table-search]")?.value.trim().toLowerCase() || "";
    const filter = card.querySelector("[data-table-filter]");
    let items = state.data[config.key] || [];
    if (keyword) items = items.filter(item => searchableText(config.key, item).includes(keyword));
    if (filter && filter.value !== "") items = items.filter(item => String(item[filter.dataset.tableFilter]) === filter.value);
    card.querySelector("[data-table-body]").innerHTML = renderRows(config, items);
    card.querySelector("[data-result-count]").textContent = `共 ${items.length} 条`;
  }

  function searchableText(key, item) {
    const related = [];
    if (key === "copies") related.push(bookTitleByCopy(item.id), bookLocation(item));
    if (["persons"].includes(key)) related.push(lookup("organizations", item.organizationId, "name"));
    if (key === "borrows") related.push(bookTitleByCopy(item.bookCopyId), lookup("persons", item.personId, "name"), lookup("organizations", item.organizationId, "name"));
    if (key === "donations") related.push(lookup("persons", item.personId, "name"), lookup("organizations", item.organizationId, "name"));
    return `${Object.values(item).join(" ")} ${related.join(" ")}`.toLowerCase();
  }

  function renderShelves(config, actions) {
    const shelves = state.data.shelves;
    pageContent.innerHTML = `${pageHeading(config.title, config.subtitle, actions)}<div class="toolbar card" style="margin-bottom:15px"><div class="filter-row"><label class="search-box"><input type="search" data-shelf-search placeholder="${escAttr(config.search)}"></label></div><span class="result-count" data-shelf-count>共 ${shelves.length} 个书架</span></div><section class="shelf-grid" data-shelf-grid>${shelfCards(shelves)}</section>`;
  }

  function shelfCards(items) {
    if (!items.length) return `<div class="empty-state card"><i>架</i><strong>尚无书架</strong><span>请先建立第一方书架</span></div>`;
    return items.map(shelf => {
      const copies = (state.data.copies || []).filter(x => x.shelfId === shelf.id && x.shelvingStatus === 1).length;
      return `<article class="shelf-card"><header><span class="shelf-code">${esc(shelf.shelfCode)}</span>${enabledChip(shelf.status)}</header><h3>${esc(shelf.name)}</h3><p>${esc(shelf.location)} · ${copies} 本在架</p><div class="layer-dots" title="${shelf.layerCount} 层">${Array.from({ length: shelf.layerCount }, () => "<i></i>").join("")}</div><footer><button type="button" data-action="qr" data-id="${shelf.id}">查看二维码</button><button type="button" data-action="edit" data-resource="shelves" data-id="${shelf.id}">编辑</button><button type="button" class="danger" data-action="delete" data-resource="shelves" data-id="${shelf.id}">删除</button></footer></article>`;
    }).join("");
  }

  async function renderParameters(force) {
    await ensureData(["params"], force);
    const labels = { borrow_limit: ["同时借阅上限", "本", "限"], borrow_days: ["默认借阅期限", "天", "借"], renewal_days: ["每次续借期限", "天", "续"] };
    pageContent.innerHTML = `${pageHeading("系统参数", "规则修改后将影响后续发生的借阅业务")}<section class="stats-grid" style="grid-template-columns:repeat(3,1fr)">${state.data.params.map(item => { const info = labels[item.paramName] || [item.paramName, "", "参"]; return `<article class="stat-card" data-mark="${info[2]}"><p>${esc(info[0])}</p><strong>${esc(item.paramValue)} <small>${info[1]}</small></strong><small>${esc(item.description || "")}</small><div class="row-actions" style="margin-top:12px"><button type="button" data-action="param-edit" data-name="${escAttr(item.paramName)}">调整参数</button></div></article>`; }).join("")}</section><article class="card"><div class="card-title"><div><h3>参数说明</h3><p>这些参数由后端业务规则实时读取</p></div></div><div style="padding:22px;color:var(--ink-soft);font-size:12px;line-height:2"><p>借阅上限用于限制每人当前未归还图书总量；默认期限从借出时间开始按自然日计算；续借期限从原应还日期向后顺延。</p><p>修改参数不会追溯改变已经生成的借阅记录。</p></div></article>`;
  }

  async function renderH5(force) {
    await ensureData(["shelves", "organizations", "persons", "copies", "catalogs", "borrows"], force);
    const activeShelves = state.data.shelves.filter(x => x.status === 1);
    const queryShelf = Number(new URLSearchParams(location.search).get("shelfId"));
    if (!state.h5ShelfId) state.h5ShelfId = activeShelves.some(x => x.id === queryShelf) ? queryShelf : activeShelves[0]?.id;
    const shelf = activeShelves.find(x => x.id === Number(state.h5ShelfId)) || activeShelves[0];
    if (!shelf) { pageContent.innerHTML = pageHeading("移动借阅台", "请先创建并启用一个书架") + `<div class="empty-state card"><i>架</i><strong>暂无可用书架</strong></div>`; return; }
    if (!state.h5Layer || state.h5Layer > shelf.layerCount) state.h5Layer = 1;
    pageContent.innerHTML = `${pageHeading("移动借阅台", "下方是扫码端的真实交互预览", `<button class="secondary-action" type="button" data-route-link="dashboard">返回管理后台</button>`)}<section class="h5-stage"><div class="phone-preview"><button class="h5-back" type="button" data-route-link="dashboard">←</button><div class="mobile-hero"><div class="mobile-brand"><strong>墨卷</strong><i>${state.demo ? "演示借阅台" : "公共书架"}</i></div><div class="current-shelf"><p>CURRENT BOOKSHELF</p><h2>${esc(shelf.name)}</h2><span>${esc(shelf.shelfCode)} · ${esc(shelf.location)}</span></div></div><div class="mobile-body"><div class="h5-tabs"><button type="button" data-h5-tab="borrow" class="${state.h5Tab === "borrow" ? "active" : ""}">借一卷</button><button type="button" data-h5-tab="return" class="${state.h5Tab === "return" ? "active" : ""}">还一卷</button><button type="button" data-h5-tab="donate" class="${state.h5Tab === "donate" ? "active" : ""}">赠一卷</button></div>${h5Panel(shelf, activeShelves)}</div></div></section>`;
  }

  function h5Panel(shelf, activeShelves) {
    const shelfSelect = `<div class="mobile-field"><label>当前书架</label><select data-h5-shelf>${activeShelves.map(x => `<option value="${x.id}" ${x.id === shelf.id ? "selected" : ""}>${esc(x.shelfCode)} · ${esc(x.name)}</option>`).join("")}</select></div>`;
    const layerSelect = `<div class="mobile-field"><label>书架层号</label><select data-h5-layer>${Array.from({ length: shelf.layerCount }, (_, i) => `<option value="${i + 1}" ${i + 1 === Number(state.h5Layer) ? "selected" : ""}>第 ${i + 1} 层</option>`).join("")}</select></div>`;
    const orgSelect = `<div class="mobile-field"><label>所属单位</label><select name="organizationId" required><option value="">请选择单位</option>${state.data.organizations.filter(x => x.status === 1).map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}</select></div>`;
    const identity = `${orgSelect}<div class="mobile-inline"><div class="mobile-field"><label>姓名</label><input name="name" placeholder="请输入姓名" required></div><div class="mobile-field"><label>手机号后四位</label><input name="phoneLast4" maxlength="4" inputmode="numeric" placeholder="同名时填写"></div></div>`;
    if (state.h5Tab === "borrow") {
      const books = state.data.copies.filter(x => x.shelfId === shelf.id && x.shelfLayer === Number(state.h5Layer) && x.shelvingStatus === 1);
      return `<form class="h5-panel" data-h5-form="borrow"><div class="h5-panel-heading"><h3>借书</h3><span>可多选 · 上限以系统参数为准</span></div><div class="mobile-fields">${shelfSelect}${layerSelect}${identity}</div><div class="book-picker">${books.length ? books.map(copy => `<label class="book-option"><input type="checkbox" name="bookCopyIds" value="${copy.id}" ${copy.borrowingStatus !== 0 ? "disabled" : ""}><span><strong>${esc(bookTitleByCopy(copy.id))}</strong><small>${esc(copy.bookCode)} · 第 ${copy.shelfLayer} 层</small></span>${statusChip(copy.borrowingStatus === 0 ? "可借" : copy.borrowingStatus === 1 ? "已借出" : "已逾期", copy.borrowingStatus === 0 ? "green" : "red")}</label>`).join("") : `<div class="empty-state"><strong>本层暂无图书</strong><span>可切换其他层查看</span></div>`}</div><button class="brush-button brush-button-dark h5-submit" type="submit">确认借书</button><p class="h5-note">借书成功后，每本实体图书会分别生成一条借阅记录</p></form>`;
    }
    if (state.h5Tab === "return") {
      const records = state.data.borrows.filter(x => x.borrowShelfId === shelf.id && x.borrowShelfLayer === Number(state.h5Layer) && x.status !== 2);
      return `<form class="h5-panel" data-h5-form="return"><div class="h5-panel-heading"><h3>还书</h3><span>请归还至原书架原层</span></div><div class="mobile-fields">${shelfSelect}${layerSelect}${identity}</div><div class="book-picker">${records.length ? records.map(record => `<label class="book-option"><input type="checkbox" name="borrowRecordIds" value="${record.id}"><span><strong>${esc(bookTitleByCopy(record.bookCopyId))}</strong><small>应还 ${formatDate(record.dueTime)} · 第 ${record.borrowShelfLayer} 层</small></span>${statusChip(record.status === 1 ? "已逾期" : "借阅中", record.status === 1 ? "red" : "gold")}</label>`).join("") : `<div class="empty-state"><strong>本层暂无待还记录</strong><span>可切换其他层查看</span></div>`}</div><button class="brush-button brush-button-dark h5-submit" type="submit">确认还书</button><p class="h5-note">系统将校验人员身份与原借出位置</p></form>`;
    }
    return `<form class="h5-panel" data-h5-form="donate"><div class="h5-panel-heading"><h3>捐书</h3><span>让好书继续流转</span></div><div class="mobile-fields">${shelfSelect}<div class="mobile-inline"><div class="mobile-field"><label>图书名称</label><input name="bookTitle" placeholder="请输入书名" required></div><div class="mobile-field"><label>数量</label><input name="quantity" type="number" min="1" value="1" required></div></div><div class="mobile-inline"><div class="mobile-field"><label>捐赠署名</label><select name="anonymous"><option value="false">实名捐赠</option><option value="true">匿名捐赠</option></select></div><div class="mobile-field"><label>捐赠方向</label><select name="directed"><option value="false">入藏捐赠</option><option value="true">定向捐赠</option></select></div></div>${orgSelect}<div class="mobile-field"><label>捐赠人姓名</label><input name="name" placeholder="匿名时可不填"></div><div class="mobile-field"><label>定向地点</label><select name="directedLocation"><option value="">非定向 / 请选择</option><option value="驻马店">驻马店</option><option value="卢氏县">卢氏县</option></select></div></div><button class="brush-button brush-button-dark h5-submit" type="submit">提交捐赠</button><p class="h5-note">普通捐赠提交后进入待审核状态</p></form>`;
  }

  function showEntityForm(config, item = null) {
    state.dialog = { type: "entity", config, item };
    $("dialogKicker").textContent = config.title;
    $("dialogTitle").textContent = item ? `编辑${config.title.replace("管理", "")}` : `新增${config.title.replace("管理", "")}`;
    $("dialogSubmit").textContent = item ? "保存修改" : "确认新增";
    $("dialogBody").innerHTML = config.fields.map(field => renderField(field, item)).join("");
    $("formDialog").showModal();
  }

  function renderField(field, item) {
    const rawValue = item?.[field.name] ?? field.default ?? "";
    const required = field.required ? "required" : "";
    const label = `${esc(field.label)}${field.required ? " <em>*</em>" : ""}`;
    let input;
    if (field.type === "select") {
      const options = typeof field.options === "function" ? field.options() : field.options || [];
      input = `<select name="${field.name}" ${required}><option value="">请选择</option>${options.map(option => `<option value="${escAttr(option.value)}" ${String(option.value) === String(rawValue) ? "selected" : ""}>${esc(option.label)}</option>`).join("")}</select>`;
    } else if (field.type === "textarea") {
      input = `<textarea name="${field.name}" ${required} placeholder="请输入${escAttr(field.label)}">${esc(rawValue)}</textarea>`;
    } else {
      input = `<input name="${field.name}" type="${field.type || "text"}" value="${escAttr(rawValue)}" ${required} ${field.min !== undefined ? `min="${field.min}"` : ""} ${field.max !== undefined ? `max="${field.max}"` : ""} placeholder="请输入${escAttr(field.label)}">`;
    }
    return `<div class="form-group ${field.full ? "full" : ""}"><label>${label}</label>${input}${field.help ? `<small>${esc(field.help)}</small>` : ""}</div>`;
  }

  function showActionForm({ title, kicker, fields, submitText = "确认", onSubmit }) {
    state.dialog = { type: "action", onSubmit, fields };
    $("dialogKicker").textContent = kicker || "业务操作";
    $("dialogTitle").textContent = title;
    $("dialogSubmit").textContent = submitText;
    $("dialogBody").innerHTML = fields.map(field => renderField(field, null)).join("");
    $("formDialog").showModal();
  }

  async function submitDialog(event) {
    event.preventDefault();
    if (!state.dialog) return;
    const formData = new FormData(event.currentTarget);
    const fields = state.dialog.fields || state.dialog.config?.fields || [];
    const payload = {};
    fields.forEach(field => {
      let value = formData.get(field.name);
      if (["number", "select"].includes(field.type) && value !== "" && (field.type === "number" || (field.options || typeof field.options === "function") && /^-?\d+(\.\d+)?$/.test(value))) value = Number(value);
      payload[field.name] = value === "" ? null : value;
    });
    const button = $("dialogSubmit");
    button.disabled = true;
    try {
      if (state.dialog.type === "entity") {
        const { config, item } = state.dialog;
        await request(`${endpoints[config.key]}${item ? `/${item.id}` : ""}`, { method: item ? "PUT" : "POST", body: payload });
        await loadResource(config.key, true);
        toast(item ? "修改已保存" : "新增成功", `${config.title}数据已经同步`);
      } else await state.dialog.onSubmit(payload);
      $("formDialog").close();
      state.dialog = null;
      await renderRoute();
    } catch (error) {
      toast("操作没有完成", error.message, true);
    } finally { button.disabled = false; }
  }

  function confirmAction(message, title = "确认操作") {
    return new Promise(resolve => {
      $("confirmTitle").textContent = title;
      $("confirmMessage").textContent = message;
      $("confirmDialog").showModal();
      $("confirmOk").onclick = () => { $("confirmDialog").close(); resolve(true); };
      $("confirmCancel").onclick = () => { $("confirmDialog").close(); resolve(false); };
      $("confirmDialog").onclose = () => resolve(false);
    });
  }

  function toast(title, message = "", error = false) {
    const node = document.createElement("div");
    node.className = `toast ${error ? "error" : ""}`;
    node.innerHTML = `<i>${error ? "×" : "✓"}</i><span><strong>${esc(title)}</strong>${message ? `<small>${esc(message)}</small>` : ""}</span>`;
    $("toastStack").appendChild(node);
    setTimeout(() => { node.style.opacity = "0"; node.style.transform = "translateX(15px)"; setTimeout(() => node.remove(), 250); }, 3300);
  }

  async function handleAction(button) {
    const action = button.dataset.action;
    const id = Number(button.dataset.id);
    const resource = button.dataset.resource || state.route;
    const config = configs[resource];
    if (action === "refresh") return renderRoute(true);
    if (action === "logout") return logout();
    if (action === "new") return showEntityForm(config);
    if (action === "edit") return showEntityForm(config, state.data[resource].find(x => x.id === id));
    if (action === "delete") {
      const ok = await confirmAction("删除后将无法在当前列表中找回，确定继续吗？", "确认删除");
      if (!ok) return;
      try { await request(`${endpoints[resource]}/${id}`, { method: "DELETE" }); await loadResource(resource, true); toast("记录已删除"); await renderRoute(); } catch (error) { toast("删除失败", error.message, true); }
      return;
    }
    if (action === "shelve") {
      showActionForm({ title: "图书上架", kicker: "位置分配", submitText: "确认上架", fields: [{ name: "shelfId", label: "选择书架", type: "select", required: true, options: () => optionList("shelves", "name", x => x.status === 1) }, { name: "shelfLayer", label: "所在层号", type: "number", min: 1, max: 4, required: true, default: 1 }], onSubmit: async payload => { await request(`/api/book-copies/${id}/shelve`, { method: "POST", params: payload }); await loadResource("copies", true); toast("上架成功", "图书位置已经更新"); } });
      return;
    }
    if (["unshelve", "lost"].includes(action)) {
      const label = action === "unshelve" ? "下架" : "登记丢失";
      if (!await confirmAction(`确定要将这本图书${label}吗？`, label)) return;
      try { await request(`/api/book-copies/${id}/${action}`, { method: "POST" }); await loadResource("copies", true); toast(`${label}成功`); await renderRoute(); } catch (error) { toast(`${label}失败`, error.message, true); }
      return;
    }
    if (["approve", "reject"].includes(action)) {
      const approve = action === "approve";
      showActionForm({ title: approve ? "通过捐赠" : "拒绝捐赠", kicker: "捐赠审核", submitText: approve ? "确认通过" : "确认拒绝", fields: [{ name: "remark", label: "审核意见", type: "textarea", full: true }], onSubmit: async payload => { await request(`/api/donations/${id}/${action}`, { method: "POST", params: payload }); await loadResource("donations", true); toast(approve ? "审核已通过" : "审核已拒绝"); } });
      return;
    }
    if (action === "renew") {
      if (!await confirmAction("每笔借阅最多续借一次，将从原应还日期继续顺延。", "确认续借")) return;
      try { await request(`/api/borrow-records/${id}/renew`, { method: "POST" }); await loadResource("borrows", true); toast("续借成功", "新的应还日期已经生成"); await renderRoute(); } catch (error) { toast("续借失败", error.message, true); }
      return;
    }
    if (action === "refresh-overdue") {
      try { const count = await request("/api/borrow-records/refresh-overdue", { method: "POST" }); await Promise.all([loadResource("borrows", true), loadResource("copies", true)]); toast("逾期状态已刷新", `本次更新 ${count || 0} 条记录`); await renderRoute(); } catch (error) { toast("刷新失败", error.message, true); }
      return;
    }
    if (action === "param-edit") {
      const name = button.dataset.name;
      const item = state.data.params.find(x => x.paramName === name);
      showActionForm({ title: "调整系统参数", kicker: item.description, submitText: "保存参数", fields: [{ name: "paramValue", label: "参数值", type: "number", min: 1, required: true, default: Number(item.paramValue) }], onSubmit: async payload => { await request(`/api/system-parameters/${encodeURIComponent(name)}`, { method: "PUT", params: payload }); await loadResource("params", true); toast("参数已更新", item.description); } });
      return;
    }
    if (action === "qr") showQr(id);
  }

  function showQr(id) {
    const shelf = state.data.shelves.find(x => x.id === id);
    $("qrTitle").textContent = `${shelf.shelfCode} · ${shelf.name}`;
    $("qrFrame").innerHTML = state.demo ? `<div class="demo-qr" aria-label="演示二维码"></div>` : `<img src="/api/shelves/${id}/qr-code" alt="${escAttr(shelf.name)}二维码">`;
    $("downloadQr").dataset.id = id;
    $("downloadQr").dataset.name = shelf.shelfCode;
    $("qrDialog").showModal();
  }

  async function handleH5Submit(form) {
    const type = form.dataset.h5Form;
    const data = new FormData(form);
    const submit = form.querySelector("button[type=submit]");
    submit.disabled = true;
    try {
      if (type === "borrow") {
        const ids = data.getAll("bookCopyIds").map(Number);
        if (!ids.length) throw new Error("请至少选择一本可以借阅的图书");
        if (!await confirmAction(`确定借出选中的 ${ids.length} 本书吗？`, "确认借书")) return;
        await request("/api/borrow-records/borrow", { method: "POST", body: { organizationId: Number(data.get("organizationId")), name: data.get("name"), phoneLast4: data.get("phoneLast4"), bookCopyIds: ids } });
        await Promise.all([loadResource("borrows", true), loadResource("copies", true)]);
        toast("借书成功", `已生成 ${ids.length} 条借阅记录`);
      } else if (type === "return") {
        const ids = data.getAll("borrowRecordIds").map(Number);
        if (!ids.length) throw new Error("请选择要归还的借阅记录");
        if (!await confirmAction(`确定归还选中的 ${ids.length} 本书吗？`, "确认还书")) return;
        await request("/api/borrow-records/return", { method: "POST", body: { organizationId: Number(data.get("organizationId")), name: data.get("name"), phoneLast4: data.get("phoneLast4"), borrowRecordIds: ids, shelfId: Number(state.h5ShelfId), shelfLayer: Number(state.h5Layer) } });
        await Promise.all([loadResource("borrows", true), loadResource("copies", true)]);
        toast("还书成功", "图书已恢复为在架、未借出状态");
      } else {
        const anonymous = data.get("anonymous") === "true";
        const directed = data.get("directed") === "true";
        const orgId = data.get("organizationId") ? Number(data.get("organizationId")) : null;
        const person = state.data.persons.find(x => x.organizationId === orgId && x.name === data.get("name"));
        if (!anonymous && !person) throw new Error("未匹配到捐赠人员，请核对单位与姓名");
        if (directed && !data.get("directedLocation")) throw new Error("定向捐赠必须选择目标地点");
        await request("/api/donations", { method: "POST", body: { bookTitle: data.get("bookTitle"), quantity: Number(data.get("quantity")), anonymous, personId: anonymous ? null : person.id, organizationId: anonymous ? null : orgId, directed, directedLocation: directed ? data.get("directedLocation") : null, remark: "" } });
        await loadResource("donations", true);
        toast("捐赠已提交", directed ? "已进入定向捐赠流程" : "正在等待管理员审核");
      }
      await renderH5(false);
    } catch (error) { toast("操作没有完成", error.message, true); }
    finally { submit.disabled = false; }
  }

  async function updateBadges() {
    try {
      if (!state.data.borrows) await loadResource("borrows");
      if (!state.data.donations) await loadResource("donations");
      $("overdueBadge").textContent = state.data.borrows.filter(x => x.status === 1).length;
      $("donationBadge").textContent = state.data.donations.filter(x => x.status === 0).length;
    } catch (_) { /* 页面本身会展示连接错误 */ }
  }

  function renderError(error) {
    pageContent.innerHTML = `${pageHeading("暂未取到数据", "页面已经就绪，但后端接口没有返回预期结果")}<article class="card empty-state"><i>雾</i><strong>${esc(error.message)}</strong><span>请确认 MySQL、library 数据库和 Spring Boot 服务已启动</span><div style="margin-top:20px"><button class="secondary-action" type="button" data-action="refresh">重新连接</button> <button class="primary-action" type="button" data-action="switch-demo">切换演示数据</button></div></article>`;
  }

  async function login(event) {
    event.preventDefault();
    const button = $("loginButton");
    const error = $("loginError");
    error.textContent = "";
    button.disabled = true;
    button.querySelector("span").textContent = "展卷中…";
    try {
      state.demo = false;
      state.session = null;
      const response = await request("/api/auth/login", { method: "POST", body: { username: $("username").value.trim(), password: $("password").value } });
      enterApp({ ...response, demo: false });
    } catch (err) {
      error.textContent = err.message === "Failed to fetch" ? "暂时无法连接后端，请先启动 Spring Boot 服务" : err.message;
    } finally {
      button.disabled = false;
      button.querySelector("span").textContent = "入 卷";
    }
  }

  function enterDemo() {
    state.data = clone(demoSeed);
    enterApp({ token: "demo-token", username: "demo", realName: "访客馆员", role: "admin", demo: true });
  }

  function enterApp(session) {
    state.session = session;
    state.demo = Boolean(session.demo);
    if (state.demo && !state.data.catalogs) state.data = clone(demoSeed);
    localStorage.setItem("mojuan-session", JSON.stringify(session));
    $("loginView").classList.add("is-hidden");
    $("appShell").classList.remove("is-hidden");
    $("realName").textContent = session.realName || session.username || "馆员";
    $("userAvatar").textContent = (session.realName || session.username || "管").slice(0, 1);
    $("userRole").textContent = session.role === "admin" ? "系统管理员" : "图书管理员";
    $("connectionChip").classList.toggle("demo", state.demo);
    $("connectionChip").querySelector("span").textContent = state.demo ? "演示数据" : "真实接口";
    if (!location.hash) location.hash = "dashboard";
    renderRoute();
  }

  function logout() {
    localStorage.removeItem("mojuan-session");
    state.session = null;
    state.data = {};
    $("appShell").classList.add("is-hidden");
    $("loginView").classList.remove("is-hidden");
    $("userPopover").classList.remove("open");
  }

  function openSidebar() { $("sidebar").classList.add("open"); $("mobileScrim").classList.add("open"); }
  function closeSidebar() { $("sidebar").classList.remove("open"); $("mobileScrim").classList.remove("open"); }

  document.addEventListener("click", async (event) => {
    const routeLink = event.target.closest("[data-route-link]");
    if (routeLink) {
      event.preventDefault();
      if (routeLink.dataset.afterRoute) state.h5Tab = routeLink.dataset.afterRoute === "new" ? state.h5Tab : routeLink.dataset.afterRoute;
      const route = routeLink.dataset.routeLink;
      if (location.hash === `#${route}`) await renderRoute(); else location.hash = route;
      return;
    }
    const navLink = event.target.closest(".nav-item");
    if (navLink) closeSidebar();
    const actionButton = event.target.closest("[data-action]");
    if (actionButton) {
      if (actionButton.dataset.action === "switch-demo") return enterDemo();
      await handleAction(actionButton);
    }
    const tab = event.target.closest("[data-h5-tab]");
    if (tab) { state.h5Tab = tab.dataset.h5Tab; await renderH5(false); }
    if (!event.target.closest(".user-menu")) $("userPopover").classList.remove("open");
  });

  document.addEventListener("input", (event) => {
    if (event.target.matches("[data-table-search]")) filterCurrentTable();
    if (event.target.matches("[data-shelf-search]")) {
      const keyword = event.target.value.trim().toLowerCase();
      const items = state.data.shelves.filter(x => Object.values(x).join(" ").toLowerCase().includes(keyword));
      document.querySelector("[data-shelf-grid]").innerHTML = shelfCards(items);
      document.querySelector("[data-shelf-count]").textContent = `共 ${items.length} 个书架`;
    }
  });
  document.addEventListener("change", async (event) => {
    if (event.target.matches("[data-table-filter]")) filterCurrentTable();
    if (event.target.matches("[data-h5-shelf]")) { state.h5ShelfId = Number(event.target.value); state.h5Layer = 1; await renderH5(false); }
    if (event.target.matches("[data-h5-layer]")) { state.h5Layer = Number(event.target.value); await renderH5(false); }
  });
  document.addEventListener("submit", (event) => {
    const h5Form = event.target.closest("[data-h5-form]");
    if (h5Form) { event.preventDefault(); handleH5Submit(h5Form); }
  });

  $("loginForm").addEventListener("submit", login);
  $("demoButton").addEventListener("click", enterDemo);
  $("togglePassword").addEventListener("click", () => { const input = $("password"); input.type = input.type === "password" ? "text" : "password"; });
  $("entityForm").addEventListener("submit", submitDialog);
  document.querySelectorAll("[data-dialog-close]").forEach(button => button.addEventListener("click", () => $("formDialog").close()));
  document.querySelector("[data-qr-close]").addEventListener("click", () => $("qrDialog").close());
  $("menuButton").addEventListener("click", openSidebar);
  $("mobileScrim").addEventListener("click", closeSidebar);
  $("userButton").addEventListener("click", (event) => { event.stopPropagation(); $("userPopover").classList.toggle("open"); });
  $("downloadQr").addEventListener("click", () => {
    if (state.demo) return toast("演示二维码", "连接真实后端后即可下载 PNG 文件");
    const link = document.createElement("a"); link.href = `/api/shelves/${$("downloadQr").dataset.id}/qr-code`; link.download = `${$("downloadQr").dataset.name}-二维码.png`; link.click();
  });
  window.addEventListener("hashchange", () => state.session && renderRoute());

  const demoFromUrl = new URLSearchParams(location.search).get("demo") === "1";
  const saved = localStorage.getItem("mojuan-session");
  if (demoFromUrl) {
    enterDemo();
  } else if (saved) {
    try {
      const session = JSON.parse(saved);
      if (session.demo) state.data = clone(demoSeed);
      enterApp(session);
    } catch (_) { localStorage.removeItem("mojuan-session"); }
  }
})();
