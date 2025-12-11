<template>
  <div class="payment-logs-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>支付日志</span>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="order_no" label="订单号" width="180" />
        <el-table-column prop="provider" label="支付渠道" width="100" />
        <el-table-column prop="action" label="操作" width="120" />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column prop="error_msg" label="错误信息" min-width="200" show-overflow-tooltip />
        <el-table-column prop="created_at" label="创建时间" width="180" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="viewDetail(row)">
              查看详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.pageSize"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="fetchData"
          @current-change="fetchData"
        />
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" title="支付日志详情" width="900px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="ID">{{ currentLog.id }}</el-descriptions-item>
        <el-descriptions-item label="订单ID">{{ currentLog.order_id }}</el-descriptions-item>
        <el-descriptions-item label="订单号">{{ currentLog.order_no }}</el-descriptions-item>
        <el-descriptions-item label="支付渠道">{{ currentLog.provider }}</el-descriptions-item>
        <el-descriptions-item label="操作">{{ currentLog.action }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ currentLog.status }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentLog.created_at }}</el-descriptions-item>
        <el-descriptions-item label="错误信息" v-if="currentLog.error_msg">
          <el-text type="danger">{{ currentLog.error_msg }}</el-text>
        </el-descriptions-item>
        <el-descriptions-item label="Request Data" :span="2">
          <pre>{{ formatJSON(currentLog.request_data) }}</pre>
        </el-descriptions-item>
        <el-descriptions-item label="Response Data" :span="2">
          <pre>{{ formatJSON(currentLog.response_data) }}</pre>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getPaymentLogList } from '@/api'
import { ElMessage } from 'element-plus'

const loading = ref(false)
const dialogVisible = ref(false)
const tableData = ref([])
const currentLog = ref({})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

const formatJSON = (data) => {
  if (!data) return '-'
  try {
    if (typeof data === 'string') {
      return JSON.stringify(JSON.parse(data), null, 2)
    }
    return JSON.stringify(data, null, 2)
  } catch {
    return data
  }
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getPaymentLogList({
      page: pagination.page,
      page_size: pagination.pageSize
    })
    tableData.value = res.data.list || []
    pagination.total = res.data.total || 0
  } catch (error) {
    ElMessage.error('获取支付日志列表失败')
  } finally {
    loading.value = false
  }
}

const viewDetail = (row) => {
  currentLog.value = row
  dialogVisible.value = true
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.payment-logs-page {
  padding: 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

pre {
  background-color: #f5f7fa;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
  max-height: 300px;
}
</style>