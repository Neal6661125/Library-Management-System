CREATE DATABASE IF NOT EXISTS library;

USE library; -- 建表后要使用

-- 1. 图书分类表
CREATE TABLE IF NOT EXISTS book_category (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '分类ID',
    name VARCHAR(100) NOT NULL COMMENT '分类名称',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1启用，0停用',
    remark VARCHAR(500) NULL COMMENT '备注',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_category_name (name)
) COMMENT='图书分类表';


-- 2. 书目资料表：保存同一种书的公共信息
CREATE TABLE IF NOT EXISTS book_catalog (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '书目ID',
    title VARCHAR(200) NOT NULL COMMENT '书名',
    isbn VARCHAR(20) NULL COMMENT 'ISBN',
    category_id BIGINT NULL COMMENT '分类ID',
    author VARCHAR(100) NULL COMMENT '作者',
    publisher VARCHAR(200) NULL COMMENT '出版社',
    publish_date DATE NULL COMMENT '出版日期',
    description VARCHAR(1000) NULL COMMENT '图书描述',
    cover_url VARCHAR(500) NULL COMMENT '封面地址',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_catalog_isbn (isbn),
    CONSTRAINT fk_catalog_category
        FOREIGN KEY (category_id) REFERENCES book_category(id)
) COMMENT='书目资料表';


-- 3. 实体图书表：每一本实际存在的书对应一条记录
CREATE TABLE IF NOT EXISTS book_copy (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '实体书ID',
    book_code VARCHAR(50) NOT NULL COMMENT '系统内唯一编号',
    catalog_id BIGINT NOT NULL COMMENT '所属书目ID',

    shelf_id BIGINT NULL COMMENT '书架ID，后续关联书架表',
    shelf_layer INT NULL COMMENT '所在层号',

    physical_status TINYINT NOT NULL DEFAULT 0
        COMMENT '实体状态：0正常，1丢失',

    shelving_status TINYINT NOT NULL DEFAULT 0
        COMMENT '上架状态：0待上架，1在架，2已下架',

    borrowing_status TINYINT NOT NULL DEFAULT 0
        COMMENT '借阅状态：0未借出，1已借出，2已逾期',

    remark VARCHAR(500) NULL COMMENT '备注',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_book_copy_code (book_code),
    CONSTRAINT fk_copy_catalog
        FOREIGN KEY (catalog_id) REFERENCES book_catalog(id)
) COMMENT='实体图书表';

-- 4. 书架表
CREATE TABLE IF NOT EXISTS shelf (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '书架ID',
    shelf_code VARCHAR(50) NOT NULL COMMENT '书架唯一编号',
    name VARCHAR(100) NOT NULL COMMENT '书架名称',
    location VARCHAR(200) NOT NULL COMMENT '所在地点',
    layer_count TINYINT NOT NULL DEFAULT 1 COMMENT '书架层数',
    qr_token VARCHAR(64) NOT NULL COMMENT '二维码唯一标识',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1启用，0停用',
    remark VARCHAR(500) NULL COMMENT '备注',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_shelf_code (shelf_code),
    UNIQUE KEY uk_shelf_qr_token (qr_token)
) COMMENT='书架表';

-- 实体书关联书架
ALTER TABLE book_copy
ADD CONSTRAINT fk_book_copy_shelf
FOREIGN KEY (shelf_id) REFERENCES shelf(id);

-- 5. 单位表
CREATE TABLE IF NOT EXISTS organization (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '单位ID',
    name VARCHAR(200) NOT NULL COMMENT '单位名称',
    contact_info VARCHAR(200) NULL COMMENT '联系方式',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1启用，0停用',
    remark VARCHAR(500) NULL COMMENT '备注',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uk_organization_name (name)
) COMMENT='单位表';

-- 6. 借阅人员表
CREATE TABLE IF NOT EXISTS person (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '人员ID',
    organization_id BIGINT NOT NULL COMMENT '所属单位ID',
    name VARCHAR(100) NOT NULL COMMENT '姓名',
    phone VARCHAR(20) NOT NULL COMMENT '手机号',
    rank_name VARCHAR(100) NULL COMMENT '职级',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1启用，0停用',
    remark VARCHAR(500) NULL COMMENT '备注',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_person_organization_name (organization_id, name),

    CONSTRAINT fk_person_organization
        FOREIGN KEY (organization_id)
        REFERENCES organization(id)
) COMMENT='借阅人员表';

-- 7. 借阅记录表
CREATE TABLE IF NOT EXISTS borrow_record (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '借阅记录ID',

    person_id BIGINT NOT NULL COMMENT '借阅人员ID',
    organization_id BIGINT NOT NULL COMMENT '借阅时所属单位ID',
    book_copy_id BIGINT NOT NULL COMMENT '实体图书ID',

    borrow_time DATETIME NOT NULL COMMENT '借出时间',
    due_time DATETIME NOT NULL COMMENT '应还时间',
    actual_return_time DATETIME NULL COMMENT '实际归还时间',

    borrow_shelf_id BIGINT NOT NULL COMMENT '借出书架ID',
    borrow_shelf_layer TINYINT NOT NULL COMMENT '借出层号',

    return_shelf_id BIGINT NULL COMMENT '归还书架ID',
    return_shelf_layer TINYINT NULL COMMENT '归还层号',

    status TINYINT NOT NULL DEFAULT 0
        COMMENT '状态：0借阅中，1已逾期，2已归还',

    renew_count TINYINT NOT NULL DEFAULT 0
        COMMENT '续借次数：最多1次',

    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    KEY idx_borrow_person_status (person_id, status),
    KEY idx_borrow_book_copy (book_copy_id),
    KEY idx_borrow_due_time (due_time),

    CONSTRAINT fk_borrow_person
        FOREIGN KEY (person_id) REFERENCES person(id),

    CONSTRAINT fk_borrow_organization
        FOREIGN KEY (organization_id) REFERENCES organization(id),

    CONSTRAINT fk_borrow_book_copy
        FOREIGN KEY (book_copy_id) REFERENCES book_copy(id),

    CONSTRAINT fk_borrow_shelf
        FOREIGN KEY (borrow_shelf_id) REFERENCES shelf(id),

    CONSTRAINT fk_return_shelf
        FOREIGN KEY (return_shelf_id) REFERENCES shelf(id)
) COMMENT='借阅记录表';

-- 8. 系统参数表
CREATE TABLE IF NOT EXISTS system_parameter (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '参数ID',
    param_name VARCHAR(100) NOT NULL COMMENT '参数名',
    param_value VARCHAR(500) NOT NULL COMMENT '参数值',
    description VARCHAR(500) NULL COMMENT '参数说明',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_param_name (param_name)
) COMMENT='系统参数表';

-- 初始化默认参数
INSERT INTO system_parameter (param_name, param_value, description) VALUES
('borrow_limit', '2', '每人最多同时借阅图书数量'),
('borrow_days', '15', '借阅期限（自然日）'),
('renewal_days', '15', '续借期限（自然日）');

-- 9. 操作日志表
CREATE TABLE IF NOT EXISTS operation_log (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '日志ID',
    operator VARCHAR(100) NULL COMMENT '操作人',
    operation_type VARCHAR(50) NOT NULL COMMENT '操作类型',
    target_type VARCHAR(50) NULL COMMENT '操作对象类型',
    target_id BIGINT NULL COMMENT '操作对象ID',
    description VARCHAR(1000) NULL COMMENT '操作描述',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) COMMENT='操作日志表';

-- 10. 捐赠记录表
CREATE TABLE IF NOT EXISTS donation (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '捐赠ID',
    book_title VARCHAR(200) NOT NULL COMMENT '图书名称',
    quantity INT NOT NULL COMMENT '捐赠数量',
    anonymous TINYINT NOT NULL DEFAULT 0 COMMENT '是否匿名：0否，1是',
    person_id BIGINT NULL COMMENT '捐赠人ID（匿名时为空）',
    organization_id BIGINT NULL COMMENT '所属单位ID',
    directed TINYINT NOT NULL DEFAULT 0 COMMENT '是否定向捐赠：0否，1是',
    directed_location VARCHAR(200) NULL COMMENT '定向捐赠地点',
    status TINYINT NOT NULL DEFAULT 0 COMMENT '状态：0待审核，1已通过，2已拒绝',
    remark VARCHAR(1000) NULL COMMENT '备注/审核意见',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) COMMENT='捐赠记录表';

-- 11. 短信记录表
CREATE TABLE IF NOT EXISTS sms_log (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '短信ID',
    person_id BIGINT NULL COMMENT '接收人ID',
    phone VARCHAR(20) NOT NULL COMMENT '手机号',
    content VARCHAR(500) NOT NULL COMMENT '短信内容',
    type VARCHAR(50) NOT NULL COMMENT '类型：到期提醒/逾期提醒',
    status TINYINT NOT NULL DEFAULT 0 COMMENT '状态：0待发送，1已发送，2发送失败',
    fail_reason VARCHAR(500) NULL COMMENT '失败原因',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) COMMENT='短信记录表';

-- 12. 用户表
CREATE TABLE IF NOT EXISTS user (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '用户ID',
    username VARCHAR(50) NOT NULL COMMENT '用户名',
    password VARCHAR(100) NOT NULL COMMENT '密码',
    role VARCHAR(20) NOT NULL DEFAULT 'user' COMMENT '角色：admin管理员，user普通用户',
    real_name VARCHAR(100) NULL COMMENT '真实姓名',
    status TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1启用，0停用',
    create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_username (username)
) COMMENT='用户表';

-- 默认管理员账号：admin / admin123
INSERT INTO user (username, password, role, real_name) VALUES
('admin', 'admin123', 'admin', '系统管理员');