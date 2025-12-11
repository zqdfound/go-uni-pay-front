import request from '@/utils/request'

// 管理员登录
export function login(data) {
  return request({
    url: '/admin/login',
    method: 'post',
    data
  })
}

// 获取当前管理员信息
export function getCurrentAdmin() {
  return request({
    url: '/admin/current',
    method: 'get'
  })
}

// 获取管理员列表
export function getAdminList(params) {
  return request({
    url: '/admin/admins',
    method: 'get',
    params
  })
}

// 创建管理员
export function createAdmin(data) {
  return request({
    url: '/admin/admins',
    method: 'post',
    data
  })
}

// 更新管理员
export function updateAdmin(data) {
  return request({
    url: '/admin/admins',
    method: 'put',
    data
  })
}

// 删除管理员
export function deleteAdmin(id) {
  return request({
    url: `/admin/admins/${id}`,
    method: 'delete'
  })
}

// 获取用户列表
export function getUserList(params) {
  return request({
    url: '/admin/users',
    method: 'get',
    params
  })
}

// 获取用户详情
export function getUserDetail(id) {
  return request({
    url: `/admin/users/${id}`,
    method: 'get'
  })
}

// 获取支付配置列表
export function getConfigList(params) {
  return request({
    url: '/admin/configs',
    method: 'get',
    params
  })
}

// 获取支付配置详情
export function getConfigDetail(id) {
  return request({
    url: `/admin/configs/${id}`,
    method: 'get'
  })
}

// 获取订单列表
export function getOrderList(params) {
  return request({
    url: '/admin/orders',
    method: 'get',
    params
  })
}

// 获取订单详情
export function getOrderDetail(id) {
  return request({
    url: `/admin/orders/${id}`,
    method: 'get'
  })
}

// 获取支付日志列表
export function getPaymentLogList(params) {
  return request({
    url: '/admin/payment-logs',
    method: 'get',
    params
  })
}

// 获取API日志列表
export function getAPILogList(params) {
  return request({
    url: '/admin/api-logs',
    method: 'get',
    params
  })
}

// 获取通知队列列表
export function getNotifyQueueList(params) {
  return request({
    url: '/admin/notify-queue',
    method: 'get',
    params
  })
}