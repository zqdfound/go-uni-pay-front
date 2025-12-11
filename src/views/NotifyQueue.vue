<template>
  <div class="notify-queue-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>通知队列</span>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="order_no" label="订单号" width="180" />
        <el-table-column prop="notify_url" label="通知URL" min-width="200" show-overflow-tooltip />
        <el-table-column prop="retry_count" label="重试次数" width="100" />
        <el-table-column prop="max_retry" label="最大重试" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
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

    <el-dialog v-model="dialogVisible" title="通知详情" width="800px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="ID">{{ currentQueue.id }}</el-descriptions-item>
        <el-descriptions-item label="订单ID">{{ currentQueue.order_id }}</el-descriptions-item>
        <el-descriptions-item label="订单号">{{ currentQueue.order_no }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentQueue.status)">
            {{ currentQueue.status }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="重试次数">{{ currentQueue.retry_count }}</el-descriptions-item>
        <el-descriptions-item label="最大重试">{{ currentQueue.max_retry }}</el-descriptions-item>
        <el-descriptions-item label="下次重试时间">{{ currentQueue.next_retry_time || '-' }}</el-descriptions-item>
        <el-descriptions-item label="成功时间">{{ currentQueue.success_time || '-' }}</el-descriptions-item>
        <el-descriptions-item label="通知URL" :span="2">{{ currentQueue.notify_url }}</el-descriptions-item>
        <el-descriptions-item label="错误信息" :span="2" v-if="currentQueue.last_error">
          <el-text type="danger">{{ currentQueue.last_error }}</el-text>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getNotifyQueueList } from '@/api'
import { ElMessage } from 'element-plus'

const loading = ref(false)
const dialogVisible = ref(false)
const tableData = ref([])
const currentQueue = ref({})

const pagination = reactive({
  page: 1,
  pageSize: 10,
  total: 0
})

const getStatusType = (status) => {
  const statusMap = {
    'pending': 'warning',
    'processing': 'info',
    'success': 'success',
    'failed': 'danger'
  }
  return statusMap[status] || 'info'
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getNotifyQueueList({
      page: pagination.page,
      page_size: pagination.pageSize
    })
    tableData.value = res.data.list || []
    pagination.total = res.data.total || 0
  } catch (error) {
    ElMessage.error('获取通知队列列表失败')
  } finally {
    loading.value = false
  }
}

const viewDetail = (row) => {
  currentQueue.value = row
  dialogVisible.value = true
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.notify-queue-page {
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
</style>