<template>
  <div class="api-logs-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>API调用日志</span>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="user_id" label="用户ID" width="100" />
        <el-table-column prop="method" label="Method" width="100" />
        <el-table-column prop="path" label="Path" min-width="200" show-overflow-tooltip />
        <el-table-column prop="response_status" label="状态码" width="100" />
        <el-table-column prop="duration" label="耗时(ms)" width="100" />
        <el-table-column prop="ip" label="IP" width="130" />
        <el-table-column prop="created_at" label="调用时间" width="180" />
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

    <el-dialog v-model="dialogVisible" title="API日志详情" width="900px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="ID">{{ currentLog.id }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ currentLog.user_id }}</el-descriptions-item>
        <el-descriptions-item label="Method">{{ currentLog.method }}</el-descriptions-item>
        <el-descriptions-item label="Path">{{ currentLog.path }}</el-descriptions-item>
        <el-descriptions-item label="状态码">{{ currentLog.response_status }}</el-descriptions-item>
        <el-descriptions-item label="耗时">{{ currentLog.duration }}ms</el-descriptions-item>
        <el-descriptions-item label="IP">{{ currentLog.ip }}</el-descriptions-item>
        <el-descriptions-item label="调用时间">{{ currentLog.created_at }}</el-descriptions-item>
        <el-descriptions-item label="Query" :span="2">
          <pre>{{ currentLog.query || '-' }}</pre>
        </el-descriptions-item>
        <el-descriptions-item label="Request Body" :span="2">
          <pre>{{ formatJSON(currentLog.request_body) }}</pre>
        </el-descriptions-item>
        <el-descriptions-item label="Response Body" :span="2">
          <pre>{{ formatJSON(currentLog.response_body) }}</pre>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getAPILogList } from '@/api'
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

const formatJSON = (str) => {
  if (!str) return '-'
  try {
    return JSON.stringify(JSON.parse(str), null, 2)
  } catch {
    return str
  }
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await getAPILogList({
      page: pagination.page,
      page_size: pagination.pageSize
    })
    tableData.value = res.data.list || []
    pagination.total = res.data.total || 0
  } catch (error) {
    ElMessage.error('获取API日志列表失败')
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
.api-logs-page {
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