export default [
  {
    path: '/user',
    layout: false,
    routes: [{ name: '登录', path: '/user/login', component: './user/login' }],
  },
  { name: '首页', icon: 'HomeOutlined', path: '/training-app', component: './Welcome' },
  { 
    name: '模型管理',
    icon: 'BookOutlined', 
    path: '/model', 
    routes: [
      { name: '模型仓库', path: '/model/store', component: './table-list' },
      { name: '版本管理', path: '/model/version', component: './table-list' },
      { name: '模型对比', path: '/model/compare', component: './table-list' },
    ] 
  },
  { 
    name: '训练中心',
    icon: 'BookOutlined', 
    path: '/train-center', 
    routes: [
      { name: '训练任务', path: '/train-center/train-task', component: './table-list' },
      { name: '微调任务', path: '/train-center/fine-tune', component: './table-list' },
      { name: '训练监控', path: '/train-center/monitor', component: './table-list' },
    ] 
  },
  { 
    name: '推理服务',
    icon: 'BookOutlined', 
    path: '/inference-service', 
    routes: [
      { name: '服务部署', path: '/inference-service/deploy', component: './table-list' },
      { name: '在线推理', path: '/inference-service/inference', component: './table-list' },
      { name: '性能监控', path: '/inference-service/monitor', component: './table-list' },
    ] 
  },
  { 
    name: '资源调度',
    icon: 'BookOutlined', 
    path: '/resource-scheduling', 
    routes: [
      { name: 'GPU集群', path: '/resource-scheduling/gpu-cluster', component: './table-list' },
      { name: '任务队列', path: '/resource-scheduling/task-queue', component: './table-list' },
      { name: '资源配额', path: '/resource-scheduling/resource-quota', component: './table-list' },
    ] 
  },
  {
    path: '/admin',
    name: '管理页',
    icon: 'CrownOutlined',
    access: 'canAdmin',
    routes: [
      { path: '/admin', redirect: '/admin/sub-page' },
      { path: '/admin/sub-page', name: '二级管理页', component: './Admin' },
    ],
  },
  { path: '/', redirect: '/training-app' },
  { path: '*', layout: false, component: './404' },
];
