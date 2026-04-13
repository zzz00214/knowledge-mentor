import type { KnowledgeBase } from './types';

export const knowledgeBases: KnowledgeBase[] = [
  {
    id: 'python-basics',
    title: 'Python 编程基础',
    description: '从零开始学习 Python 编程，包括基础语法、数据类型、控制流等',
    difficulty: 'beginner',
    chapters: [
      {
        id: 1,
        title: 'Python 简介与环境搭建',
        segments: [
          {
            content: `Python 是一种高级编程语言，由 Guido van Rossum 于 1991 年创建。它以简洁易读的语法著称，非常适合编程初学者。

Python 的主要特点：
1. 简单易学 - 语法简洁，类似英语
2. 功能强大 - 标准库丰富，应用广泛
3. 跨平台 - 支持 Windows、Mac、Linux
4. 动态类型 - 无需声明变量类型
5. 面向对象 - 支持多种编程范式`,
            shouldQuiz: true
          },
          {
            content: `在开始编程之前，我们需要搭建 Python 开发环境。

安装 Python：
1. 访问 python.org 下载最新版本
2. 运行安装程序，勾选 "Add Python to PATH"
3. 打开终端，输入 python --version 验证安装

推荐的代码编辑器：
- VS Code（免费，功能强大）
- PyCharm（专业 IDE）
- Jupyter Notebook（适合数据科学）`,
            shouldQuiz: true
          }
        ],
        quiz: [
          {
            question: 'Python 是由谁创建的？',
            options: ['James Gosling', 'Guido van Rossum', 'Dennis Ritchie', 'Bjarne Stroustrup'],
            correctIndex: 1,
            explanation: 'Python 由荷兰程序员 Guido van Rossum 于 1991 年创建。'
          },
          {
            question: '如何验证 Python 是否安装成功？',
            options: ['python install', 'python --version', 'python check', 'python verify'],
            correctIndex: 1,
            explanation: '在终端输入 python --version 可以查看 Python 版本，验证安装是否成功。'
          }
        ]
      },
      {
        id: 2,
        title: 'Python 基础语法',
        segments: [
          {
            content: `让我们开始学习 Python 的基础语法。

变量与数据类型：
Python 中不需要声明变量类型，直接赋值即可创建变量。

示例：
\`\`\`python
name = "张三"      # 字符串
age = 25           # 整数
height = 1.75      # 浮点数
is_student = True  # 布尔值
\`\`\`

注意：Python 使用缩进表示代码块，通常使用 4 个空格。`,
            shouldQuiz: true
          },
          {
            content: `基本运算：

算术运算：
- 加法: 5 + 3  = 8
- 减法: 5 - 3  = 2
- 乘法: 5 * 3  = 15
- 除法: 5 / 3  = 1.666...
- 整除: 5 // 3 = 1
- 取余: 5 % 3  = 2
- 幂运算: 5 ** 3 = 125

字符串操作：
\`\`\`python
name = "Python"
print(name.upper())    # PYTHON
print(name.lower())    # python
print(name[0])          # P
print(name[0:3])       # Pyt
\`\`\``,
            shouldQuiz: true
          }
        ],
        quiz: [
          {
            question: 'Python 中如何定义一个整数变量？',
            options: ['int x = 10', 'x: int = 10', 'x = 10', 'var x = 10'],
            correctIndex: 2,
            explanation: 'Python 是动态类型语言，直接使用 x = 10 即可创建整数变量。'
          },
          {
            question: '5 // 3 的结果是？',
            options: ['1.666...', '1', '2', '1.5'],
            correctIndex: 1,
            explanation: '// 是整除运算符，返回商的整数部分，5 // 3 = 1。'
          }
        ]
      },
      {
        id: 3,
        title: '条件判断与循环',
        segments: [
          {
            content: `条件判断语句 (if-elif-else)：

Python 使用 if、elif、else 关键字进行条件判断。

示例：
\`\`\`python
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "D"

print(f"你的等级是: {grade}")
\`\`\`

注意：条件后要加冒号 (:)，代码块要缩进。`,
            shouldQuiz: true
          },
          {
            content: `循环语句：

1. for 循环 - 用于遍历序列
\`\`\`python
fruits = ["苹果", "香蕉", "橙子"]
for fruit in fruits:
    print(fruit)
\`\`\`

2. while 循环 - 条件为真时重复执行
\`\`\`python
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\`

3. range() 函数
\`\`\`python
for i in range(5):    # 0, 1, 2, 3, 4
for i in range(1, 6): # 1, 2, 3, 4, 5
for i in range(0, 10, 2): # 0, 2, 4, 6, 8
\`\`\``,
            shouldQuiz: true
          }
        ],
        quiz: [
          {
            question: '以下哪个是 Python 条件判断的正确语法？',
            options: ['if score > 60 { print("及格") }', 'if score > 60: print("及格")', 'if (score > 60) print("及格")', 'if score > 60 then print("及格")'],
            correctIndex: 1,
            explanation: 'Python 使用冒号 (:) 结束条件语句，代码块通过缩进表示。'
          },
          {
            question: 'range(1, 10, 2) 会生成哪些数字？',
            options: ['1, 2, 3, 4, 5, 6, 7, 8, 9', '1, 3, 5, 7, 9', '0, 2, 4, 6, 8', '1, 2'],
            correctIndex: 1,
            explanation: 'range(1, 10, 2) 表示从 1 开始，到 10 结束（不包含），步长为 2，所以是 1, 3, 5, 7, 9。'
          }
        ]
      }
    ]
  },
  {
    id: 'data-structures',
    title: '数据结构与算法',
    description: '系统学习常见数据结构（数组、链表、树等）和基础算法',
    difficulty: 'intermediate',
    chapters: [
      {
        id: 1,
        title: '数组与链表',
        segments: [
          {
            content: `数组 (Array) 是最基础的数据结构。

特点：
1. 连续内存存储 - 访问元素 O(1)
2. 固定大小（大多数语言）
3. 插入/删除效率低 - O(n)

Python 列表：
\`\`\`python
arr = [1, 2, 3, 4, 5]
print(arr[0])      # 访问 - O(1)
arr.append(6)      # 末尾添加 - O(1)
arr.insert(0, 0)   # 插入 - O(n)
\`\`\`

适用场景：需要频繁随机访问元素时。`,
            shouldQuiz: true
          },
          {
            content: `链表 (Linked List) 由节点组成，每个节点包含数据和指向下一个节点的指针。

单向链表节点结构：
\`\`\`python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
\`\`\`

特点：
1. 动态大小
2. 插入/删除 - O(1)
3. 访问元素 - O(n)

与数组对比：
- 数组：查询快，插入慢
- 链表：插入快，查询慢`,
            shouldQuiz: true
          }
        ],
        quiz: [
          {
            question: '数组的主要优点是什么？',
            options: ['插入效率高', '删除效率高', '随机访问效率高', '内存利用率高'],
            correctIndex: 2,
            explanation: '数组在内存中连续存储，可以通过索引直接计算地址访问元素，时间复杂度为 O(1)。'
          },
          {
            question: '在链表头部插入节点的时间复杂度是？',
            options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
            correctIndex: 0,
            explanation: '链表头部插入只需要修改新节点的 next 指针指向原头部，无需遍历，时间复杂度为 O(1)。'
          }
        ]
      },
      {
        id: 2,
        title: '栈与队列',
        segments: [
          {
            content: `栈 (Stack) - 后进先出 (LIFO)

常用操作：
- push(e) - 入栈
- pop() - 出栈
- peek() - 查看栈顶
- isEmpty() - 是否为空

应用场景：
- 函数调用栈
- 撤销操作
- 表达式求值

Python 实现：
\`\`\`python
stack = []
stack.append(1)    # push
stack.pop()        # pop
stack[-1]          # peek
\`\`\``,
            shouldQuiz: true
          },
          {
            content: `队列 (Queue) - 先进先出 (FIFO)

常用操作：
- enqueue(e) - 入队
- dequeue() - 出队
- front() - 查看队首
- isEmpty() - 是否为空

应用场景：
- 任务调度
- 广度优先搜索 (BFS)
- 消息队列

Python 实现：
\`\`\`python
from collections import deque
queue = deque()
queue.append(1)    # enqueue
queue.popleft()    # dequeue
queue[0]           # front
\`\`\``,
            shouldQuiz: true
          }
        ],
        quiz: [
          {
            question: '栈的特点是什么？',
            options: ['FIFO', 'LIFO', '随机存取', '无特点'],
            correctIndex: 1,
            explanation: '栈是后进先出（Last In First Out）的数据结构，最后入栈的元素最先出栈。'
          },
          {
            question: '广度优先搜索 (BFS) 应该使用哪种数据结构？',
            options: ['栈', '队列', '数组', '链表'],
            correctIndex: 1,
            explanation: 'BFS 需要按照层次顺序访问节点，先访问的节点先处理，因此使用队列（先进先出）。'
          }
        ]
      }
    ]
  },
  {
    id: 'economics',
    title: '经济学原理',
    description: '学习供求关系、消费者行为、市场结构等核心经济学概念',
    difficulty: 'intermediate',
    chapters: [
      {
        id: 1,
        title: '供求关系',
        segments: [
          {
            content: `需求 (Demand) 是经济学的基础概念。

需求定义：消费者在某一价格水平下愿意且能够购买的商品数量。

需求定律：
- 价格上升 → 需求量下降
- 价格下降 → 需求量上升

需求曲线特点：
- 向右下方倾斜
- 表示价格与需求量的负相关关系

需求的影响因素：
1. 商品价格
2. 消费者收入
3. 替代品价格
4. 互补品价格
5. 消费者偏好
6. 预期`,
            shouldQuiz: true
          },
          {
            content: `供给 (Supply) 与需求相对应。

供给定义：生产者在某一价格水平下愿意且能够出售的商品数量。

供给定律：
- 价格上升 → 供给量增加
- 价格下降 → 供给量减少

供给曲线特点：
- 向右上方倾斜
- 表示价格与供给量的正相关关系

供给的影响因素：
1. 商品价格
2. 生产成本
3. 技术水平
4. 预期
5. 厂商数量

市场均衡：供给与需求相等时的价格和数量。`,
            shouldQuiz: true
          }
        ],
        quiz: [
          {
            question: '需求定律表明，价格和需求量的关系是？',
            options: ['正相关', '负相关', '无关', '先正后负'],
            correctIndex: 1,
            explanation: '需求定律表明，在其他条件不变的情况下，商品价格上升会导致需求量下降，两者呈负相关关系。'
          },
          {
            question: '当供给曲线与需求曲线相交时，形成什么？',
            options: ['均衡价格', '最高价格', '最低价格', '市场价格'],
            correctIndex: 0,
            explanation: '供给曲线与需求曲线的交点表示市场均衡，此时的 价格和数量称为均衡价格和均衡数量。'
          }
        ]
      }
    ]
  },
  {
    id: 'psychology',
    title: '心理学入门',
    description: '了解认知心理学、发展心理学和社会心理学的基本概念',
    difficulty: 'beginner',
    chapters: [
      {
        id: 1,
        title: '认知心理学基础',
        segments: [
          {
            content: `认知心理学研究人的心理过程，包括注意、记忆、思维、语言等。

注意 (Attention)：
- 选择性注意：聚焦相关信息
- 持续注意：保持警觉
- 分配注意：同时处理多项任务

注意的特征：
1. 有限的认知资源
2. 可以被分配和转移
3. 受到情感和动机影响

应用：广告设计、用户体验、安全生产`,
            shouldQuiz: true
          },
          {
            content: `记忆 (Memory) 是认知心理学的核心主题。

记忆的三阶段模型：
1. 感觉记忆 - 极短时（毫秒级）
2. 短时记忆 - 短时（秒到分钟），容量 7±2
3. 长期记忆 - 持久（年到终身），容量无限

遗忘曲线 (艾宾浩斯)：
- 信息随时间递减
- 初期遗忘最快
- 需要重复巩固

提高记忆的方法：
- 复述
- 精细加工
- 联想
- 间隔重复`,
            shouldQuiz: true
          }
        ],
        quiz: [
          {
            question: '短时记忆的容量大约是多少？',
            options: ['3±2', '5±2', '7±2', '9±2'],
            correctIndex: 2,
            explanation: '根据米勒定律，短时记忆的容量约为 7±2 个组块。'
          },
          {
            question: '根据艾宾浩斯遗忘曲线，信息遗忘最快的时期是？',
            options: ['1天后', '2天后', '刚学习后', '1周后'],
            correctIndex: 2,
            explanation: '艾宾浩斯遗忘曲线显示，信息在学习后立即开始遗忘，初期的遗忘速度最快。'
          }
        ]
      }
    ]
  }
];
