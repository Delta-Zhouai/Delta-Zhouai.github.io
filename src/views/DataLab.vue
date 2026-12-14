<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { echarts, LinearGradient } from '../utils/echarts'
import { Activity, ArrowUpRight, BarChart3, Check, Copy, Database, Eye, FileSpreadsheet, FileText, FlaskConical, Info, RefreshCw, ScanLine, Sparkles, TrendingUp, Upload, X } from 'lucide-vue-next'

const baseUrl = import.meta.env.BASE_URL
const templateUrl = `${baseUrl}运动数据导入模板.csv`

const activeCase = ref('体能指标分析')
const caseOptions = ['体能指标分析', '训练趋势观察', '数据处理流程']
const trendEl = ref(null)
const compareEl = ref(null)
let trendChart
let compareChart

// 以下均为演示用模拟数据，不代表个人真实跑步成绩或训练记录。
const runEvents = {
  '100m': { unit: '秒', values: [14.8, 14.6, 14.5, 14.3, 14.2, 14.0, 13.9, 13.8, 13.7, 13.6], description: '短距离速度表现，重点观察起跑反应、加速能力与途中跑速度。' },
  '400m': { unit: '秒', values: [78.0, 77.2, 76.5, 75.8, 75.0, 74.4, 73.8, 73.2, 72.8, 72.2], description: '速度耐力项目，可结合分段用时观察前后程速度保持能力。' },
  '800m': { unit: '秒', values: [190, 188, 185, 182, 180, 178, 176, 174, 172, 170], description: '中距离项目，关注速度与有氧耐力的结合，以及配速分配。' },
  '半马': { unit: '秒', values: [8100, 8040, 7920, 7860, 7800, 7740, 7680, 7620, 7560, 7500], description: '半程马拉松表现，建议结合平均配速、心率区间与补给情况分析。' },
  '全马': { unit: '秒', values: [15900, 15780, 15660, 15540, 15420, 15300, 15180, 15060, 14940, 14820], description: '全程马拉松表现，重点观察耐力、配速稳定性及后程速度衰减。' }
}

// 内置一键预览示例数据集（均为教学演示用模拟数据）
const sampleDatasets = [
  {
    id: '5km',
    label: '5km 跑步训练周期',
    badge: '6 条记录',
    rows: [
      { 日期: '2026-10-01', 项目: '5km', 成绩: '00:28:30', 平均心率: '152', 平均配速: '5:42', 步频: '168', 距离: '5' },
      { 日期: '2026-10-05', 项目: '5km', 成绩: '00:28:10', 平均心率: '154', 平均配速: '5:38', 步频: '170', 距离: '5' },
      { 日期: '2026-10-09', 项目: '5km', 成绩: '00:27:55', 平均心率: '156', 平均配速: '5:35', 步频: '171', 距离: '5' },
      { 日期: '2026-10-13', 项目: '5km', 成绩: '00:27:40', 平均心率: '155', 平均配速: '5:32', 步频: '172', 距离: '5' },
      { 日期: '2026-10-18', 项目: '5km', 成绩: '00:27:18', 平均心率: '153', 平均配速: '5:28', 步频: '174', 距离: '5' },
      { 日期: '2026-10-23', 项目: '5km', 成绩: '00:26:52', 平均心率: '151', 平均配速: '5:22', 步频: '175', 距离: '5' }
    ]
  },
  {
    id: '100m',
    label: '100m 短跑提速测试',
    badge: '6 条记录',
    rows: [
      { 日期: '2026-09-02', 项目: '100m', 成绩: '14.5 秒', 平均心率: '166', 平均配速: '', 步频: '198', 距离: '0.1' },
      { 日期: '2026-09-09', 项目: '100m', 成绩: '14.3 秒', 平均心率: '168', 平均配速: '', 步频: '201', 距离: '0.1' },
      { 日期: '2026-09-16', 项目: '100m', 成绩: '14.1 秒', 平均心率: '167', 平均配速: '', 步频: '204', 距离: '0.1' },
      { 日期: '2026-09-23', 项目: '100m', 成绩: '13.9 秒', 平均心率: '170', 平均配速: '', 步频: '206', 距离: '0.1' },
      { 日期: '2026-09-30', 项目: '100m', 成绩: '13.8 秒', 平均心率: '169', 平均配速: '', 步频: '208', 距离: '0.1' },
      { 日期: '2026-10-07', 项目: '100m', 成绩: '13.6 秒', 平均心率: '168', 平均配速: '', 步频: '210', 距离: '0.1' }
    ]
  },
  {
    id: 'half-marathon',
    label: '半马备赛心率与配速',
    badge: '6 条记录',
    rows: [
      { 日期: '2026-08-10', 项目: '半马', 成绩: '2:12:40', 平均心率: '161', 平均配速: '6:17', 步频: '172', 距离: '21.1' },
      { 日期: '2026-08-24', 项目: '半马', 成绩: '2:10:15', 平均心率: '159', 平均配速: '6:10', 步频: '174', 距离: '21.1' },
      { 日期: '2026-09-07', 项目: '半马', 成绩: '2:07:50', 平均心率: '158', 平均配速: '6:04', 步频: '175', 距离: '21.1' },
      { 日期: '2026-09-21', 项目: '半马', 成绩: '2:05:30', 平均心率: '157', 平均配速: '5:57', 步频: '176', 距离: '21.1' },
      { 日期: '2026-10-05', 项目: '半马', 成绩: '2:03:20', 平均心率: '156', 平均配速: '5:51', 步频: '177', 距离: '21.1' },
      { 日期: '2026-10-19', 项目: '半马', 成绩: '2:00:55', 平均心率: '155', 平均配速: '5:44', 步频: '178', 距离: '21.1' }
    ]
  }
]

const dataSource = ref('demo') // 'demo' | 'imported'
const activeRunEvent = ref('100m')
const trendMode = ref('成绩用时')
const sampleCount = ref('近10次')
const runEventOptions = Object.keys(runEvents)
const runData = computed(() => runEvents[activeRunEvent.value])

// 文件导入与运动数据分析：支持 CSV / XLSX / XLS，字段名允许中英文常见写法。
const importInput = ref(null)
const isDragging = ref(false)
const importedFileName = ref('')
const activeSampleId = ref('')
const importError = ref('')
const importedRecords = ref([])
const importedHeaders = ref([])
const importing = ref(false)
const reportGeneratedAt = ref('')
const showAllRows = ref(false)
const reportModalOpen = ref(false)
const copiedReport = ref(false)
let copyTimer

const importedTimeRecords = computed(() => importedRecords.value.filter((row) => row.timeValue !== null))
const canUseImportedChart = computed(() => importedTimeRecords.value.length > 0)
const isImportedMode = computed(() => dataSource.value === 'imported' && canUseImportedChart.value)
const displayedRows = computed(() => (showAllRows.value ? importedRecords.value : importedRecords.value.slice(0, 8)))

const activeSeriesLabels = computed(() => {
  if (isImportedMode.value) {
    return importedTimeRecords.value.map((row, index) => row.date || `第 ${index + 1} 次`)
  }
  const values = runData.value.values.slice(sampleCount.value === '近6次' ? -6 : -10)
  return values.map((_, index) => `第 ${index + 1} 次`)
})

const visibleRunValues = computed(() => {
  if (isImportedMode.value) {
    return importedTimeRecords.value.map((row) => row.timeValue)
  }
  return runData.value.values.slice(sampleCount.value === '近6次' ? -6 : -10)
})

const runStats = computed(() => {
  const values = visibleRunValues.value
  if (!values.length) return { average: 0, best: 0, improvement: 0 }
  const average = values.reduce((sum, value) => sum + value, 0) / values.length
  const best = Math.min(...values)
  const improvement = values.length > 1 && values[0] ? ((values[0] - values[values.length - 1]) / values[0]) * 100 : 0
  return { average, best, improvement }
})

const runInsight = computed(() => {
  const delta = runStats.value.improvement
  const prefix = isImportedMode.value ? '按导入数据顺序，' : '当前区间'
  if (visibleRunValues.value.length < 2) return '当前仅包含 1 条有效成绩记录，导入更多记录后可生成趋势变化判断。'
  if (delta > 0.1) return `${prefix}成绩用时下降 ${delta.toFixed(1)}%，呈现进步趋势。建议结合训练内容与测试条件进一步判断变化原因。`
  if (delta < -0.1) return `${prefix}成绩用时上升 ${Math.abs(delta).toFixed(1)}%，建议检查训练负荷、恢复情况及测试环境。`
  return `${prefix}成绩整体较为稳定，可继续积累训练记录，观察长期变化。`
})

function formatDuration(seconds) {
  if (!Number.isFinite(seconds)) return '—'
  if (seconds < 60) return `${seconds.toFixed(2)} 秒`
  if (seconds < 3600) return `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, '0')}`
  return `${Math.floor(seconds / 3600)}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')}:${String(Math.round(seconds % 60)).padStart(2, '0')}`
}

function formatRunTime(value) {
  if (isImportedMode.value) return formatDuration(value)
  const total = Math.round(value)
  if (activeRunEvent.value === '100m' || activeRunEvent.value === '400m') return `${value.toFixed(1)} 秒`
  if (activeRunEvent.value === '800m') return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function buildRunTrend() {
  if (!trendEl.value) return
  if (!trendChart) trendChart = echarts.init(trendEl.value)
  const values = visibleRunValues.value
  const labels = activeSeriesLabels.value
  const chartValues = trendMode.value === '成绩用时'
    ? values
    : values.map((value) => (values[0] ? Number((((values[0] - value) / values[0]) * 100).toFixed(2)) : 0))

  trendChart.setOption({
    animationDuration: 500,
    grid: { left: 14, right: 20, top: 28, bottom: 12, containLabel: true },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(28, 28, 30, 0.94)',
      borderColor: 'rgba(255, 255, 255, 0.14)',
      textStyle: { color: '#f5f5f7', fontSize: 12 },
      formatter: (params) => {
        const item = params[0]
        return `${item.axisValue}<br/>${trendMode.value === '成绩用时' ? formatRunTime(item.data) : `较首次提升 ${item.data.toFixed(2)}%`}`
      }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: labels,
      axisLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.12)' } },
      axisLabel: { color: '#86868b', fontSize: 11 }
    },
    yAxis: {
      type: 'value',
      scale: true,
      splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.06)' } },
      axisLabel: {
        color: '#86868b',
        fontSize: 11,
        formatter: (value) => {
          if (trendMode.value !== '成绩用时') return `${value}%`
          if (isImportedMode.value) {
            if (value < 60) return `${value}s`
            if (value < 3600) return `${Math.floor(value / 60)}:${String(Math.round(value % 60)).padStart(2, '0')}`
            return `${Math.round(value / 60)}min`
          }
          if (activeRunEvent.value === '100m' || activeRunEvent.value === '400m') return `${value}s`
          if (activeRunEvent.value === '800m') return `${Math.floor(value / 60)}:${String(Math.round(value % 60)).padStart(2, '0')}`
          return `${Math.round(value / 60)}min`
        }
      }
    },
    series: [{
      name: trendMode.value,
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      data: chartValues,
      lineStyle: { width: 3, color: '#2997ff' },
      itemStyle: { color: '#64d2ff', borderColor: '#000000', borderWidth: 2 },
      areaStyle: {
        color: new LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(41, 151, 255, 0.28)' },
          { offset: 1, color: 'rgba(41, 151, 255, 0)' }
        ])
      }
    }]
  }, true)
}

const processSteps = [
  { no: '01', title: '数据抽取', desc: '从数据源提取目标字段，统一数据格式。', icon: Database },
  { no: '02', title: '数据清洗', desc: '检查缺失值、重复值与异常数据。', icon: ScanLine },
  { no: '03', title: '特征工程', desc: '完成特征提取、筛选、转换与构造。', icon: FlaskConical },
  { no: '04', title: '分析挖掘', desc: '开展统计分析，观察指标关系与变化规律。', icon: TrendingUp },
  { no: '05', title: '可视化呈现', desc: '通过图表展示数据分布、对比与趋势。', icon: BarChart3 }
]

// 各项目体能指标侧重为教学展示用的相对权重，并非个人实测能力评分。
const fitnessProfiles = {
  '100m': { focus: '爆发力与最大速度', summary: '短跑以快速产生力量和维持高速为核心，重点关注起跑、加速及途中跑能力。', metrics: [{ name: '反应与起跑', value: 92 }, { name: '加速能力', value: 96 }, { name: '最大速度', value: 100 }, { name: '下肢爆发力', value: 94 }, { name: '速度协调', value: 86 }] },
  '400m': { focus: '速度耐力与无氧能力', summary: '需要在较高速度下持续完成全程，重点观察速度保持、无氧供能及后程抗疲劳能力。', metrics: [{ name: '速度耐力', value: 100 }, { name: '无氧能力', value: 96 }, { name: '速度保持', value: 95 }, { name: '有氧基础', value: 72 }, { name: '节奏控制', value: 86 }] },
  '800m': { focus: '有氧耐力与速度储备', summary: '兼顾速度和耐力，既要有较高速度储备，也要具备心肺耐力和合理配速能力。', metrics: [{ name: '有氧耐力', value: 94 }, { name: '无氧耐力', value: 90 }, { name: '速度储备', value: 88 }, { name: '心肺能力', value: 96 }, { name: '配速控制', value: 90 }] },
  '半马': { focus: '有氧耐力与配速经济性', summary: '半马以持续有氧供能为主，重点关注心肺耐力、乳酸阈值、跑步经济性和补给策略。', metrics: [{ name: '有氧耐力', value: 100 }, { name: '心肺能力', value: 98 }, { name: '乳酸阈值', value: 94 }, { name: '跑步经济性', value: 92 }, { name: '配速控制', value: 96 }] },
  '全马': { focus: '长时间耐力与能量管理', summary: '全马对长时间持续运动能力要求更高，需关注有氧基础、肌肉耐力、能量补给和后程抗疲劳。', metrics: [{ name: '有氧耐力', value: 100 }, { name: '肌肉耐力', value: 96 }, { name: '能量管理', value: 95 }, { name: '跑步经济性', value: 94 }, { name: '抗疲劳能力', value: 98 }] }
}
const activeFitnessProfile = computed(() => fitnessProfiles[activeRunEvent.value])

const fieldAliases = {
  date: ['日期', '测试日期', '训练日期', 'date', 'day'],
  event: ['项目', '运动项目', '距离项目', 'event', 'sport'],
  time: ['成绩', '用时', '时间', '跑步成绩', '完成时间', 'time', 'duration', 'result'],
  heartRate: ['平均心率', '心率', '平均心率(bpm)', '心率(bpm)', 'heartrate', 'heart_rate', 'hr'],
  pace: ['平均配速', '配速', 'pace', 'avg_pace'],
  cadence: ['步频', '平均步频', 'cadence', 'spm'],
  distance: ['距离', '里程', 'distance', 'km']
}

function normalizedKey(value) {
  return String(value ?? '').trim().toLowerCase().replace(/[\s_（）()\-]/g, '')
}

function findField(headers, aliases) {
  const normalized = headers.map(normalizedKey)
  const aliasSet = aliases.map(normalizedKey)
  const index = normalized.findIndex((key) => aliasSet.includes(key))
  return index >= 0 ? headers[index] : null
}

function numericValue(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  const raw = String(value ?? '').trim()
  if (!raw) return null
  const clock = raw.match(/^(?:(\d+):)?(\d{1,2}):(\d{2})(?:\.(\d+))?$/)
  if (clock) return Number(clock[1] || 0) * 3600 + Number(clock[2]) * 60 + Number(clock[3]) + (clock[4] ? Number(`0.${clock[4]}`) : 0)
  const parsed = Number(raw.replace(/[秒s秒钟]/gi, '').replace(/,/g, ''))
  return Number.isFinite(parsed) ? parsed : null
}

const importedStats = computed(() => {
  const records = importedRecords.value
  const times = records.map((row) => row.timeValue).filter((value) => value !== null)
  const heartRates = records.map((row) => row.heartRateValue).filter((value) => value !== null)
  const cadences = records.map((row) => row.cadenceValue).filter((value) => value !== null)
  const paces = records.map((row) => row.paceValue).filter((value) => value !== null)
  const distances = records.map((row) => row.distanceValue).filter((value) => value !== null)
  return {
    count: records.length,
    averageTime: times.length ? times.reduce((a, b) => a + b, 0) / times.length : null,
    bestTime: times.length ? Math.min(...times) : null,
    averageHeartRate: heartRates.length ? heartRates.reduce((a, b) => a + b, 0) / heartRates.length : null,
    averageCadence: cadences.length ? cadences.reduce((a, b) => a + b, 0) / cadences.length : null,
    timeCount: times.length,
    heartRateCount: heartRates.length,
    cadenceCount: cadences.length,
    averagePace: paces.length ? paces.reduce((a, b) => a + b, 0) / paces.length : null,
    totalDistance: distances.length ? distances.reduce((a, b) => a + b, 0) : null
  }
})

const importedInsight = computed(() => {
  const rows = importedTimeRecords.value
  if (rows.length < 2) return '导入至少两条包含成绩/用时的记录后，可生成成绩变化趋势判断。'
  const first = rows[0].timeValue
  const last = rows[rows.length - 1].timeValue
  const change = first ? ((first - last) / first) * 100 : 0
  if (change > 0.1) return `按文件当前顺序，末条记录较首条用时下降 ${change.toFixed(1)}%，呈现进步趋势。建议结合训练负荷和测试条件解释变化。`
  if (change < -0.1) return `按文件当前顺序，末条记录较首条用时上升 ${Math.abs(change).toFixed(1)}%，建议检查疲劳、恢复和测试条件。`
  return '按文件当前顺序，首末成绩差异较小，可继续积累记录观察长期变化。'
})

const reportPlainText = computed(() => {
  if (!importedRecords.value.length) return ''
  const stats = importedStats.value
  return [
    '运动数据分析报告',
    `生成时间：${reportGeneratedAt.value}`,
    `数据来源：${importedFileName.value}`,
    `有效记录数：${stats.count}`,
    `包含成绩记录：${stats.timeCount}`,
    `平均成绩/用时：${stats.averageTime === null ? '未提供' : formatDuration(stats.averageTime)}`,
    `最佳成绩/用时：${stats.bestTime === null ? '未提供' : formatDuration(stats.bestTime)}`,
    `平均心率：${stats.averageHeartRate === null ? '未提供' : `${stats.averageHeartRate.toFixed(1)} bpm`}`,
    `平均步频：${stats.averageCadence === null ? '未提供' : `${stats.averageCadence.toFixed(1)} 步/分钟`}`,
    `平均配速：${stats.averagePace === null ? '未提供' : `${formatDuration(stats.averagePace)}/km`}`,
    `累计距离：${stats.totalDistance === null ? '未提供' : stats.totalDistance.toFixed(2)}`,
    `趋势观察：${importedInsight.value}`,
    '',
    '说明：报告由数据中的可识别字段自动汇总；缺失字段不参与计算。结果仅反映数据本身，不构成医疗或训练处方。',
    '',
    '记录明细：',
    ...importedRecords.value.map(
      (row) => `${row.id}. ${row.date} | ${row.event} | 成绩 ${row.time || '—'} | 心率 ${row.heartRate || '—'} | 配速 ${row.pace || '—'} | 步频 ${row.cadence || '—'}`
    )
  ].join('\n')
})

function normalizeImportedRows(rows) {
  if (!rows.length) throw new Error('文件中没有可读取的数据行。')
  const headers = Object.keys(rows[0] || {})
  if (!headers.length) throw new Error('未识别到表头，请使用第一行作为字段名称。')
  const fields = Object.fromEntries(Object.entries(fieldAliases).map(([key, aliases]) => [key, findField(headers, aliases)]))
  if (!fields.time && !fields.heartRate && !fields.pace && !fields.cadence) {
    throw new Error('未识别到成绩/用时、心率、配速或步频字段。请检查表头名称。')
  }
  importedHeaders.value = headers
  importedRecords.value = rows
    .map((raw, index) => ({
      id: index + 1,
      date: fields.date ? String(raw[fields.date] ?? '').trim() : `记录 ${index + 1}`,
      event: fields.event ? String(raw[fields.event] ?? '').trim() : activeRunEvent.value,
      time: fields.time ? String(raw[fields.time] ?? '').trim() : '',
      timeValue: fields.time ? numericValue(raw[fields.time]) : null,
      heartRate: fields.heartRate ? String(raw[fields.heartRate] ?? '').trim() : '',
      heartRateValue: fields.heartRate ? numericValue(raw[fields.heartRate]) : null,
      pace: fields.pace ? String(raw[fields.pace] ?? '').trim() : '',
      paceValue: fields.pace ? numericValue(raw[fields.pace]) : null,
      distance: fields.distance ? String(raw[fields.distance] ?? '').trim() : '',
      distanceValue: fields.distance ? numericValue(raw[fields.distance]) : null,
      cadence: fields.cadence ? String(raw[fields.cadence] ?? '').trim() : '',
      cadenceValue: fields.cadence ? numericValue(raw[fields.cadence]) : null
    }))
    .filter((row) => row.date || row.time || row.heartRate || row.pace || row.cadence || row.distance)
  reportGeneratedAt.value = new Date().toLocaleString('zh-CN', { hour12: false })
  showAllRows.value = false
  if (importedRecords.value.some((row) => row.timeValue !== null)) {
    dataSource.value = 'imported'
  }
}

function loadSampleDataset(sample) {
  importError.value = ''
  activeSampleId.value = sample.id
  normalizeImportedRows(sample.rows)
  importedFileName.value = `${sample.label}（内置示例）`
}

async function processImportFile(file) {
  if (!file) return
  importing.value = true
  importError.value = ''
  activeSampleId.value = ''
  try {
    const XLSX = await import('xlsx')
    const buffer = await file.arrayBuffer()
    const workbook = XLSX.read(buffer, { type: 'array', cellDates: true })
    const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
    const rows = XLSX.utils.sheet_to_json(firstSheet, { defval: '', raw: false })
    normalizeImportedRows(rows)
    importedFileName.value = file.name
  } catch (error) {
    importedRecords.value = []
    dataSource.value = 'demo'
    importError.value = error?.message || '文件读取失败，请检查文件格式。'
  } finally {
    importing.value = false
  }
}

async function handleImportFile(event) {
  const file = event.target.files?.[0]
  await processImportFile(file)
  event.target.value = ''
}

async function handleDropFile(event) {
  isDragging.value = false
  const file = event.dataTransfer?.files?.[0]
  if (!file) return
  if (!/\.(csv|xlsx|xls)$/i.test(file.name)) {
    importError.value = '仅支持 .xlsx、.xls、.csv 格式文件。'
    return
  }
  await processImportFile(file)
}

function clearImportedData() {
  importedRecords.value = []
  importedHeaders.value = []
  importedFileName.value = ''
  activeSampleId.value = ''
  importError.value = ''
  reportGeneratedAt.value = ''
  reportModalOpen.value = false
  dataSource.value = 'demo'
}

function viewImportedInChart() {
  if (!canUseImportedChart.value) return
  dataSource.value = 'imported'
  scrollToWorkbench()
}

function scrollToWorkbench() {
  document.getElementById('lab-workbench')?.scrollIntoView({ behavior: 'smooth' })
}

async function copyReportText() {
  if (!reportPlainText.value) return
  try {
    await navigator.clipboard.writeText(reportPlainText.value)
    copiedReport.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { copiedReport.value = false }, 2200)
  } catch {
    downloadAnalysisReport()
  }
}

function downloadAnalysisReport() {
  if (!reportPlainText.value) return
  const blob = new Blob(['\ufeff', reportPlainText.value], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = '运动数据分析报告.txt'
  link.click()
  URL.revokeObjectURL(url)
}

function buildCompare() {
  if (!compareEl.value) return
  if (!compareChart) compareChart = echarts.init(compareEl.value)
  const profile = activeFitnessProfile.value
  compareChart.setOption({
    animationDuration: 500,
    grid: { left: 8, right: 15, top: 18, bottom: 12, containLabel: true },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(28, 28, 30, 0.94)',
      borderColor: 'rgba(255, 255, 255, 0.14)',
      textStyle: { color: '#f5f5f7', fontSize: 12 },
      formatter: (params) => `${params[0].axisValue}<br/>项目侧重：${params[0].data}/100`
    },
    xAxis: {
      type: 'category',
      data: profile.metrics.map((item) => item.name),
      axisLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.12)' } },
      axisLabel: { color: '#86868b', fontSize: 10, interval: 0, rotate: 0 }
    },
    yAxis: {
      type: 'value',
      max: 100,
      splitNumber: 4,
      splitLine: { lineStyle: { color: 'rgba(255, 255, 255, 0.06)' } },
      axisLabel: { color: '#86868b', fontSize: 10 }
    },
    series: [{
      name: '项目侧重',
      type: 'bar',
      barWidth: 22,
      data: profile.metrics.map((item) => item.value),
      itemStyle: {
        borderRadius: [6, 6, 0, 0],
        color: new LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#64d2ff' },
          { offset: 1, color: 'rgba(41, 151, 255, 0.25)' }
        ])
      }
    }]
  }, true)
}

function resizeCharts() {
  trendChart?.resize()
  compareChart?.resize()
}

function refreshCharts() {
  buildRunTrend()
  buildCompare()
}

function handleKeydown(event) {
  if (event.key === 'Escape' && reportModalOpen.value) reportModalOpen.value = false
}

watch(reportModalOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

watch([activeRunEvent, trendMode, sampleCount, dataSource, importedRecords], () => nextTick(() => {
  buildRunTrend()
  buildCompare()
}))

onMounted(() => {
  nextTick(() => {
    buildRunTrend()
    buildCompare()
  })
  window.addEventListener('resize', resizeCharts)
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts)
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
  trendChart?.dispose()
  compareChart?.dispose()
})
</script>

<template>
  <div class="lab-page">
    <section class="lab-hero section-wrap">
      <div class="lab-hero-copy">
        <span class="section-index">EXPERIMENTS / DATA INSIGHTS</span>
        <p class="lab-kicker">OBSERVE · PROCESS · DISCOVER</p>
        <h1>数据实验室<span class="gradient-text">.</span></h1>
        <p class="lab-intro">把数据处理过程变成可观察、可交互的实验。<br>围绕运动数据分析与大数据处理，记录方法、指标与分析思路。</p>
        <div class="about-actions">
          <button type="button" class="btn btn-primary" @click="scrollToWorkbench">进入实验台 <Activity :size="16" /></button>
          <button type="button" class="btn btn-ghost" @click="loadSampleDataset(sampleDatasets[0]); scrollToWorkbench()">一键预览示例数据 <Sparkles :size="15" /></button>
        </div>
      </div>
      <div class="lab-hero-visual">
        <div class="lab-radar"><span></span><i></i><b></b></div>
        <div class="lab-float-card"><small>DATA PIPELINE</small><strong>01 <em>→</em> 05</strong><span>EXTRACT TO INSIGHT</span></div>
        <div class="lab-hero-caption">SPORTS DATA / BIG DATA / ANALYTICS</div>
      </div>
    </section>

    <section class="section-wrap lab-workbench" id="lab-workbench">
      <div class="lab-section-head">
        <div>
          <span class="section-index">01 / INTERACTIVE WORKBENCH</span>
          <h2>运动数据<span class="gradient-text">趋势观察</span></h2>
          <p>支持切换预设跑步项目、一键预览内置样本或导入个人 Excel / CSV 数据，在图表中实时查看趋势变化。</p>
        </div>
        <div class="lab-head-right">
          <div v-if="canUseImportedChart" class="lab-mode-switch" role="group" aria-label="切换图表数据源">
            <button type="button" :class="{ active: dataSource === 'demo' }" @click="dataSource = 'demo'">示例数据</button>
            <button type="button" :class="{ active: dataSource === 'imported' }" @click="dataSource = 'imported'">导入/预览数据</button>
          </div>
          <span class="lab-live-label"><i></i> {{ isImportedMode ? 'LIVE PREVIEW' : 'DEMO DATA' }}</span>
        </div>
      </div>

      <div class="lab-dashboard-grid">
        <article class="lab-panel lab-trend-panel">
          <div class="lab-panel-head">
            <div>
              <span class="lab-panel-label">{{ isImportedMode ? 'PREVIEW DATASET / TIME SERIES' : 'RUNNING PERFORMANCE / TIME SERIES' }}</span>
              <h3>{{ isImportedMode ? `${importedFileName}` : `${activeRunEvent} 成绩趋势` }}</h3>
            </div>
            <button type="button" class="lab-refresh-btn" @click="refreshCharts" aria-label="刷新图表"><RefreshCw :size="15" /></button>
          </div>

          <div v-if="!isImportedMode" class="run-event-tabs" role="group" aria-label="选择跑步项目">
            <button v-for="item in runEventOptions" :key="item" type="button" :class="{ active: activeRunEvent === item }" @click="activeRunEvent = item">{{ item }}</button>
          </div>

          <div class="run-chart-controls">
            <div class="lab-controls">
              <select v-if="!isImportedMode" v-model="sampleCount" aria-label="选择记录范围"><option>近6次</option><option>近10次</option></select>
              <select v-model="trendMode" aria-label="选择趋势显示方式"><option>成绩用时</option><option>进步幅度</option></select>
            </div>
            <span class="run-event-unit">单位：{{ trendMode === '成绩用时' ? (isImportedMode ? '自动适配' : (activeRunEvent === '100m' || activeRunEvent === '400m' ? '秒' : '时分秒')) : '%' }}</span>
          </div>

          <div class="lab-metrics-row">
            <div><small>平均成绩</small><strong>{{ formatRunTime(runStats.average) }}</strong></div>
            <div><small>最佳成绩</small><strong>{{ formatRunTime(runStats.best) }}</strong></div>
            <div><small>区间进步</small><strong :class="runStats.improvement >= 0 ? 'run-positive' : 'run-negative'">{{ runStats.improvement >= 0 ? '+' : '' }}{{ runStats.improvement.toFixed(1) }}<i>%</i></strong></div>
          </div>

          <div ref="trendEl" class="lab-chart trend-chart"></div>
          <div v-if="!isImportedMode" class="run-event-description">{{ runData.description }}</div>
          <div class="run-insight"><TrendingUp :size="15" /><span>{{ runInsight }}</span></div>
          <div class="lab-chart-foot">
            <span>记录次数：{{ visibleRunValues.length }} 次</span>
            <span>{{ isImportedMode ? '来源：实时预览数据' : `项目：${activeRunEvent}` }}</span>
          </div>
        </article>

        <article class="lab-panel lab-compare-panel">
          <div class="lab-panel-head"><div><span class="lab-panel-label">FITNESS PROFILE / {{ activeRunEvent }}</span><h3>{{ activeRunEvent }} 核心体能指标</h3></div><span class="lab-demo-tag">项目侧重</span></div>
          <div class="fitness-focus-heading"><span>主要体能需求</span><strong>{{ activeFitnessProfile.focus }}</strong></div>
          <div ref="compareEl" class="lab-chart compare-chart"></div>
          <div class="fitness-metric-tags"><span v-for="metric in activeFitnessProfile.metrics" :key="metric.name">{{ metric.name }}</span></div>
          <p class="lab-chart-description">{{ activeFitnessProfile.summary }}</p>
          <p class="fitness-chart-note">图表为项目需求侧重的示意权重（0–100），不是运动员实测分数；切换左侧项目后同步更新。</p>
        </article>
      </div>
      <p class="lab-disclaimer"><Info :size="15" /> 数据说明：示例模式与内置样本均为模拟演示数据；导入个人文件时，所有解析与图表渲染均在浏览器本地完成。</p>

      <section class="import-analysis-panel" aria-labelledby="import-analysis-title">
        <div class="import-panel-heading">
          <div><span class="lab-panel-label">DATA IMPORT / INSTANT PREVIEW</span><h3 id="import-analysis-title">运动数据导入与在线预览报告</h3><p>点选下方内置示例立即体验完整分析流程，或拖入自己的 Excel / CSV 文件本地解析。</p></div>
          <span class="lab-demo-tag">LOCAL PROCESSING</span>
        </div>

        <div class="sample-preview-bar">
          <span class="sample-preview-label"><Sparkles :size="14" /> 点开即预览：</span>
          <div class="sample-preview-chips">
            <button
              v-for="sample in sampleDatasets"
              :key="sample.id"
              type="button"
              class="sample-chip"
              :class="{ active: activeSampleId === sample.id }"
              @click="loadSampleDataset(sample)"
            >
              {{ sample.label }}
              <small>{{ sample.badge }}</small>
            </button>
          </div>
        </div>

        <div
          class="import-dropzone"
          :class="{ 'is-dragging': isDragging }"
          @dragover.prevent="isDragging = true"
          @dragenter.prevent="isDragging = true"
          @dragleave.prevent="isDragging = false"
          @drop.prevent="handleDropFile"
        >
          <input ref="importInput" type="file" accept=".csv,.xlsx,.xls" @change="handleImportFile" aria-label="选择运动数据文件" />
          <FileSpreadsheet :size="26" />
          <strong>{{ importing ? '正在读取文件…' : (isDragging ? '松开鼠标即可开始解析' : '拖拽或选择 Excel / CSV 运动数据') }}</strong>
          <span>支持 .xlsx、.xls、.csv；数据仅在当前浏览器页面处理，不会上传服务器。</span>
          <a class="import-template-link" :href="templateUrl" download="运动数据导入模板.csv">下载 CSV 导入模板</a>
          <button type="button" class="btn btn-primary import-select-btn" :disabled="importing" @click="importInput?.click()"><Upload :size="15" /> 选择文件</button>
          <small v-if="importedFileName" class="import-file-name">当前数据源：{{ importedFileName }}</small>
        </div>

        <p v-if="importError" class="import-error"><Info :size="14" /> {{ importError }}</p>

        <div v-if="importedRecords.length" class="import-results">
          <div class="import-results-head">
            <div><span class="lab-panel-label">AUTOMATED SUMMARY</span><h4>数据分析摘要</h4></div>
            <div class="import-result-actions">
              <button type="button" class="lab-action-btn primary" @click="reportModalOpen = true"><Eye :size="15" /> 在线预览报告</button>
              <button v-if="canUseImportedChart" type="button" class="lab-action-btn" @click="viewImportedInChart"><TrendingUp :size="15" /> 在趋势图查看</button>
              <button type="button" class="lab-action-btn" @click="downloadAnalysisReport"><FileText :size="15" /> 下载 TXT</button>
              <button type="button" class="lab-action-btn" @click="clearImportedData" aria-label="清除导入数据"><X :size="15" /> 清除</button>
            </div>
          </div>

          <div class="import-stat-grid">
            <div><small>有效记录</small><strong>{{ importedStats.count }}</strong></div>
            <div><small>平均成绩/用时</small><strong>{{ importedStats.averageTime === null ? '—' : formatDuration(importedStats.averageTime) }}</strong></div>
            <div><small>最佳成绩/用时</small><strong>{{ importedStats.bestTime === null ? '—' : formatDuration(importedStats.bestTime) }}</strong></div>
            <div><small>平均心率</small><strong>{{ importedStats.averageHeartRate === null ? '—' : `${importedStats.averageHeartRate.toFixed(0)} bpm` }}</strong></div>
            <div><small>平均步频</small><strong>{{ importedStats.averageCadence === null ? '—' : `${importedStats.averageCadence.toFixed(0)} spm` }}</strong></div>
            <div><small>平均配速</small><strong>{{ importedStats.averagePace === null ? '—' : `${formatDuration(importedStats.averagePace)}/km` }}</strong></div>
            <div><small>累计距离</small><strong>{{ importedStats.totalDistance === null ? '—' : importedStats.totalDistance.toFixed(1) }}</strong></div>
          </div>

          <div class="import-insight"><TrendingUp :size="16" /><span>{{ importedInsight }}</span></div>
          <div class="import-table-wrap">
            <table class="import-table">
              <thead><tr><th>#</th><th>日期/记录</th><th>项目</th><th>成绩/用时</th><th>心率</th><th>配速</th><th>步频</th></tr></thead>
              <tbody>
                <tr v-for="row in displayedRows" :key="row.id">
                  <td>{{ row.id }}</td><td>{{ row.date || '—' }}</td><td>{{ row.event || '—' }}</td><td>{{ row.time || '—' }}</td><td>{{ row.heartRate || '—' }}</td><td>{{ row.pace || '—' }}</td><td>{{ row.cadence || '—' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="import-table-footer">
            <small class="import-report-foot">报告生成时间：{{ reportGeneratedAt }} · 当前显示 {{ displayedRows.length }} / {{ importedRecords.length }} 条记录。</small>
            <button v-if="importedRecords.length > 8" type="button" class="text-link table-toggle-btn" @click="showAllRows = !showAllRows">
              {{ showAllRows ? '收起记录' : `展开全部 ${importedRecords.length} 条记录` }}
            </button>
          </div>
        </div>

        <div v-else class="import-field-guide">
          <strong>推荐字段名称</strong>
          <span>日期 / 项目 / 成绩或用时 / 平均心率 / 平均配速 / 步频 / 距离</span>
          <small>字段不必全部具备；至少包含成绩、心率、配速或步频中的一类即可分析。</small>
        </div>
      </section>
    </section>

    <section class="lab-case-section">
      <div class="section-wrap">
        <div class="lab-section-head"><div><span class="section-index">02 / ANALYSIS CASES</span><h2>实验主题与<span class="gradient-text">分析思路</span></h2><p>以专业学习和项目实践方向为基础，展示可进一步开展的数据分析任务。</p></div></div>
        <div class="lab-case-tabs"><button v-for="item in caseOptions" :key="item" type="button" :class="{ active: activeCase === item }" @click="activeCase = item">{{ item }}</button></div>
        <div class="lab-case-content" v-if="activeCase === '体能指标分析'"><div class="lab-case-number">CASE / 01</div><div><h3>体能测试数据统计与评价</h3><p>围绕身高、体重、BMI、跑步成绩等指标，开展数据清洗、描述性统计、等级分布和成绩排序，探索体测数据的结构化分析方法。</p><div class="lab-tags"><span>Python</span><span>Pandas</span><span>Excel</span><span>统计分析</span><span>ECharts</span></div></div></div>
        <div class="lab-case-content" v-else-if="activeCase === '训练趋势观察'"><div class="lab-case-number">CASE / 02</div><div><h3>训练负荷与运动状态观察</h3><p>覆盖 100m、400m、800m、半程马拉松与全程马拉松五类跑步项目。通过切换项目和记录区间，观察成绩用时及相对进步幅度，进一步结合配速、心率和训练负荷分析运动表现。</p><div class="lab-tags"><span>可穿戴设备</span><span>心率监测</span><span>运动表现</span><span>趋势分析</span><span>100m / 400m / 800m</span><span>半马 / 全马</span></div></div></div>
        <div class="lab-case-content" v-else><div class="lab-case-number">CASE / 03</div><div><h3>大数据离线处理与特征工程</h3><p>结合竞赛实践中负责的工作内容，围绕数据抽取、离线数据处理、数据挖掘和特征工程，梳理从原始数据到分析特征的处理链路。</p><div class="lab-tags"><span>Spark</span><span>Hive</span><span>SQL</span><span>数据抽取</span><span>特征工程</span></div></div></div>
      </div>
    </section>

    <section class="section-wrap lab-pipeline-section">
      <div class="lab-section-head"><div><span class="section-index">03 / DATA PIPELINE</span><h2>从原始数据到<span class="gradient-text">有效信息</span></h2><p>数据分析工作流示意，体现各阶段之间的衔接关系。</p></div></div>
      <div class="lab-pipeline-grid">
        <article v-for="step in processSteps" :key="step.no"><span class="lab-step-no">{{ step.no }}</span><component :is="step.icon" :size="22" /><h3>{{ step.title }}</h3><p>{{ step.desc }}</p></article>
      </div>
    </section>

    <section class="section-wrap lab-bottom-cta">
      <div><span class="section-index">KEEP EXPLORING</span><h2>让每一次分析，<span class="gradient-text">都有迹可循。</span></h2><p>持续积累真实运动实验数据、Python 分析代码与大数据处理实践。</p></div>
      <RouterLink to="/projects" class="btn btn-primary">查看项目作品 <ArrowUpRight :size="16" /></RouterLink>
    </section>

    <Transition name="modal">
      <div v-if="reportModalOpen" class="project-modal-backdrop" @click.self="reportModalOpen = false">
        <section class="project-modal report-modal" role="dialog" aria-modal="true" aria-label="运动数据分析报告预览">
          <button type="button" class="modal-close" @click="reportModalOpen = false" aria-label="关闭报告预览"><X :size="20" /></button>
          <span class="section-index">INSTANT REPORT PREVIEW</span>
          <div class="modal-title-row">
            <div>
              <h2>运动数据分析报告</h2>
              <p>{{ importedFileName }} · 生成于 {{ reportGeneratedAt }}</p>
            </div>
            <div class="report-modal-actions">
              <button type="button" class="lab-action-btn" @click="copyReportText">
                <Check v-if="copiedReport" :size="14" />
                <Copy v-else :size="14" />
                {{ copiedReport ? '已复制全文' : '复制全文' }}
              </button>
              <button type="button" class="lab-action-btn primary" @click="downloadAnalysisReport"><FileText :size="14" /> 导出 TXT</button>
            </div>
          </div>

          <div class="modal-section">
            <h3>趋势洞察</h3>
            <p>{{ importedInsight }}</p>
          </div>

          <div class="modal-section">
            <h3>核心统计摘要</h3>
            <div class="import-stat-grid modal-stat-grid">
              <div><small>有效记录</small><strong>{{ importedStats.count }} 条</strong></div>
              <div><small>平均成绩</small><strong>{{ importedStats.averageTime === null ? '—' : formatDuration(importedStats.averageTime) }}</strong></div>
              <div><small>最佳成绩</small><strong>{{ importedStats.bestTime === null ? '—' : formatDuration(importedStats.bestTime) }}</strong></div>
              <div><small>平均心率</small><strong>{{ importedStats.averageHeartRate === null ? '—' : `${importedStats.averageHeartRate.toFixed(1)} bpm` }}</strong></div>
              <div><small>平均配速</small><strong>{{ importedStats.averagePace === null ? '—' : `${formatDuration(importedStats.averagePace)}/km` }}</strong></div>
              <div><small>平均步频</small><strong>{{ importedStats.averageCadence === null ? '—' : `${importedStats.averageCadence.toFixed(0)} spm` }}</strong></div>
            </div>
          </div>

          <div class="modal-section">
            <h3>完整记录明细（共 {{ importedRecords.length }} 条）</h3>
            <div class="import-table-wrap">
              <table class="import-table">
                <thead><tr><th>#</th><th>日期/记录</th><th>项目</th><th>成绩/用时</th><th>心率</th><th>配速</th><th>步频</th></tr></thead>
                <tbody>
                  <tr v-for="row in importedRecords" :key="row.id">
                    <td>{{ row.id }}</td><td>{{ row.date || '—' }}</td><td>{{ row.event || '—' }}</td><td>{{ row.time || '—' }}</td><td>{{ row.heartRate || '—' }}</td><td>{{ row.pace || '—' }}</td><td>{{ row.cadence || '—' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="modal-foot">
            <span>LOCAL BROWSER ANALYSIS</span>
            <button type="button" @click="reportModalOpen = false">关闭预览 <X :size="14" /></button>
          </div>
        </section>
      </div>
    </Transition>
  </div>
</template>
