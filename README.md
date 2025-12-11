# 支付系统管理后台

这是一个基于Vue 3 + Vite + Element Plus开发的支付系统管理后台。

## 技术栈

- Vue 3 - 渐进式JavaScript框架
- Vite - 下一代前端构建工具
- Element Plus - 基于Vue 3的组件库
- Vue Router - 官方路由管理器
- Pinia - Vue状态管理库
- Axios - HTTP客户端

## 功能模块

1. **用户管理** - 查看和管理系统用户
2. **支付配置管理** - 管理支付渠道配置
3. **订单管理** - 查看和管理支付订单
4. **通知队列** - 查看支付通知队列状态
5. **API日志** - 查看API调用日志
6. **支付日志** - 查看支付操作日志

## 安装和运行

### 安装依赖

```bash
npm install
```

### 开发环境运行

```bash
npm run dev
```

访问 http://localhost:3000

### 生产环境构建

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

## 配置

### API代理配置

在 `vite.config.js` 中配置后端API地址：

```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:8080', // 后端服务地址
      changeOrigin: true
    }
  }
}
```

## 默认登录信息

- 用户名: admin
- 密码: admin123

> 注意：首次使用需要先在数据库中创建管理员账户

## 项目结构

```
admin-frontend/
├── public/          # 静态资源
├── src/
│   ├── api/        # API接口
│   ├── assets/     # 资源文件
│   ├── layout/     # 布局组件
│   ├── router/     # 路由配置
│   ├── stores/     # 状态管理
│   ├── utils/      # 工具函数
│   ├── views/      # 页面组件
│   ├── App.vue     # 根组件
│   └── main.js     # 入口文件
├── index.html      # HTML模板
├── package.json    # 项目依赖
└── vite.config.js  # Vite配置
```

## 开发规范

- 使用 Composition API
- 使用 `<script setup>` 语法
- 组件命名采用 PascalCase
- 文件命名采用 kebab-case

## License

MIT