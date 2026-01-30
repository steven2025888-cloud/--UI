// 演示数据：刻意使用不同内容，避免与其他示例雷同

export const timeSlots = [
  '07:30-09:00',
  '09:10-10:40',
  '10:50-12:20',
  '13:30-15:00',
  '15:10-16:40'
]

// 两列：日期 + 时段
export const dayAndShift = [
  ['2026-02-01', '2026-02-02', '2026-02-03', '2026-02-04', '2026-02-05'],
  ['早班', '中班', '晚班']
]

// 三列：仓库-库区-货架
export const warehouse = [
  ['北仓', '南仓', '东仓', '西仓'],
  ['A区', 'B区', 'C区', 'D区'],
  ['01架', '02架', '03架', '04架', '05架']
]

// 四列：年月日时（纯展示，不做日期校验）
export const simpleDateTime = [
  ['2025', '2026', '2027'],
  ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'],
  ['01', '05', '10', '15', '20', '25', '30'],
  ['09:00', '10:30', '13:00', '15:30', '18:00']
]

// 联动：设备分类 -> 品类 -> 型号
export const deviceTree = [
  {
    text: '摄影设备',
    value: 'cam',
    children: [
      { text: '相机', value: 'camera', children: [
        { text: 'ZC-100', value: 'zc100' },
        { text: 'ZC-200', value: 'zc200' },
        { text: 'ZC-300', value: 'zc300' }
      ]},
      { text: '镜头', value: 'lens', children: [
        { text: '35mm', value: '35mm' },
        { text: '50mm', value: '50mm' },
        { text: '85mm', value: '85mm' }
      ]}
    ]
  },
  {
    text: '灯光设备',
    value: 'light',
    children: [
      { text: '常亮灯', value: 'solid', children: [
        { text: 'SL-60', value: 'sl60' },
        { text: 'SL-100', value: 'sl100' }
      ]},
      { text: '闪光灯', value: 'flash', children: [
        { text: 'FX-1', value: 'fx1' },
        { text: 'FX-2', value: 'fx2' }
      ]}
    ]
  }
]
