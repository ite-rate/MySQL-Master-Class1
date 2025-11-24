import { Module, LessonType } from './types';

export const courseData: Module[] = [
  {
    id: 'index-deep-dive',
    title: '深度: 索引底层原理 (B+ Tree)',
    lessons: [
      {
        id: 'bst-b-tree',
        title: '从二叉树到 B+ Tree 的演进',
        duration: '20 min',
        blocks: [
          {
            type: LessonType.TEXT,
            content: `## 为什么数据库索引如此重要？
数据库最昂贵的操作是 **磁盘 I/O**。索引设计的核心目标，就是**用最少的 I/O 次数找到我们需要的数据**。

让我们模拟一下数据结构的演进过程：

### 1. 二叉搜索树 (BST) 的困境
如果我们将数据存入 BST，在极端情况下（例如按顺序插入 1, 2, 3, 4, 5），树会退化成一个**链表**。
- **时间复杂度**: O(N)
- **问题**: 查询性能极不稳定。

### 2. 平衡二叉树 (AVL / 红黑树) 的局限
为了解决退化问题，我们引入了平衡树。虽然查询稳定在 O(logN)，但对于数据库来说，它依然不够好。
- **问题**: 每个节点只能存一个数据。如果有 1000 万行数据，树的高度会非常高（例如 20 层）。
- **I/O 代价**: 每一层访问都需要一次磁盘 I/O。访问一条数据需要 20 次 I/O，这是不可接受的。

### 3. B-Tree (多路平衡树)
为了降低树高，我们决定让**一个节点存储多个数据**（比如一个磁盘页 16KB，可以存很多个 Key）。
- **改进**: 树变“胖”了，变“矮”了。
- **遗留问题**: B-Tree 的每个节点都存储 Key + 完整数据 (Data)。这导致每个节点能存的 Key 变少了，树依然不够扁平。且 B-Tree 不擅长范围查询 (Range Scan)。`
          },
          {
            type: LessonType.TEXT,
            content: `### 4. B+ Tree (MySQL 的最终选择)
B+ Tree 是 B-Tree 的变种，它做了两个核心改动，使其成为数据库的神器：

1.  **非叶子节点不存数据**：只存 Key 和指针。这使得一个 16KB 的页可以存储成千上万个索引指针。这让树的高度通常维持在 **2~3 层** (即可容纳千万级数据)。
2.  **叶子节点由双向链表连接**：所有数据都在叶子节点。这使得 \`SELECT * FROM table WHERE id > 100\` 这种范围查询极其高效——找到 100 后顺着链表取即可，不用回溯。`
          },
          {
            type: LessonType.DIAGRAM_B_PLUS_TREE,
            content: "Visual Representation of B+ Tree Structure"
          },
          {
            type: LessonType.QUIZ,
            quizData: {
              question: "为什么 B+ Tree 比 B-Tree 更适合做数据库索引？",
              options: [
                { id: 'a', text: 'B+ Tree 支持二分查找', isCorrect: false },
                { id: 'b', text: 'B+ Tree 叶子节点有链表适合范围查询，且非叶子节点扇出率更高（树更矮）', isCorrect: true },
                { id: 'c', text: 'B+ Tree 写入速度更快', isCorrect: false },
                { id: 'd', text: 'B+ Tree 占用内存更小', isCorrect: false }
              ],
              explanation: "B+ Tree 的核心优势在于范围查询（通过叶子链表）和更矮胖的树结构（非叶子节点不存数据，增加了扇出率），从而最大程度减少磁盘 IO。"
            }
          }
        ]
      },
      {
        id: 'index-cluster',
        title: '聚集索引与回表 (Clustered Index)',
        duration: '25 min',
        labInitialSql: `CREATE TABLE user (
  id INT PRIMARY KEY, -- 聚集索引 (Clustered)
  name VARCHAR(20),
  age INT,
  INDEX idx_name (name) -- 二级索引 (Secondary)
);

-- 场景 1: 走聚集索引 (极快)
EXPLAIN SELECT * FROM user WHERE id = 1;

-- 场景 2: 走二级索引 + 回表
EXPLAIN SELECT * FROM user WHERE name = 'Alice';

-- 场景 3: 覆盖索引 (Covering Index, 不回表)
EXPLAIN SELECT id FROM user WHERE name = 'Alice';`,
        blocks: [
          {
            type: LessonType.TEXT,
            content: `## 数据的物理存储：聚集索引

在 InnoDB 中，**数据即索引，索引即数据**。这主要体现在**聚集索引 (Clustered Index)** 上。

### 1. 聚集索引
- **定义**: 每一个 InnoDB 表都有且仅有一个聚集索引。
- **选取规则**: 优先使用 \`PRIMARY KEY\`。如果没有，使用第一个 \`UNIQUE NOT NULL\`。如果还没有，InnoDB 会生成一个隐藏列 \`DB_ROW_ID\`。
- **结构**: 叶子节点存储的是**完整的行数据 (Row Data)**。

### 2. 二级索引 (Secondary Index)
- **定义**: 我们平时 \`CREATE INDEX\` 创建的普通索引。
- **结构**: 叶子节点存储的是 **索引列的值 + 主键 ID**。**注意，不包含其他列的数据**。

### 3. 核心概念：回表 (Key Lookup)
当你执行 \`SELECT * FROM user WHERE name = 'Alice'\` 时，引擎会做两件事：
1.  **搜索 idx_name 树**: 找到 name='Alice' 的节点，拿到对应的主键 \`id = 10\`。
2.  **回表**: 拿着 \`id = 10\` 去**聚集索引树**中再次查找，为了获取 \`age\` 等其他字段。

> **优化 Tip**: 如果你的 SQL 是 \`SELECT id FROM user WHERE name = 'Alice'\`，因为 \`id\` 已经在二级索引树里了，就不需要回表了。这叫**覆盖索引 (Covering Index)**，性能极高。`
          }
        ]
      }
    ]
  },
  {
    id: 'mvcc-isolation',
    title: '深度: 事务与隔离级别 (MVCC)',
    lessons: [
      {
        id: 'isolation-levels',
        title: '交互实验: RC 与 RR 的本质区别',
        duration: '30 min',
        blocks: [
          {
            type: LessonType.TEXT,
            content: `## 事务隔离级别：你看到的数据是真的吗？

并发事务会带来三个经典问题：**脏读**、**不可重复读**、**幻读**。MySQL 提供了四种隔离级别来解决它们。最常用的是 **RC (Read Committed)** 和 **RR (Repeatable Read)**。

### 核心差异：ReadView 的生成时机
InnoDB 使用 MVCC (多版本并发控制) 来实现非阻塞读。核心组件是 **ReadView (快照)**。

- **Read Committed (RC)**:
  - 每次执行 \`SELECT\` 语句时，都会**重新生成**一个新的 ReadView。
  - **后果**: 如果其他事务在两次查询之间提交了修改，你能看到最新的修改。（导致不可重复读）

- **Repeatable Read (RR)** (MySQL 默认):
  - 事务开启后，第一次执行 \`SELECT\` 时生成 ReadView。
  - 之后整个事务期间，**复用**这个 ReadView。
  - **后果**: 无论其他事务怎么改、怎么提交，你看到的永远是事务刚开始时的样子。（实现了可重复读）

👇 **在下方的交互实验中，切换 RC/RR 模式，观察 Transaction A 两次读取结果的变化。**`
          },
          {
            type: LessonType.DIAGRAM_ISOLATION,
            content: "Interactive Isolation Level Timeline"
          }
        ]
      },
      {
        id: 'undo-log-chain',
        title: 'MVCC 底层: Undo Log 版本链',
        duration: '25 min',
        blocks: [
          {
            type: LessonType.TEXT,
            content: `## MVCC 是如何实现的？

InnoDB 表中的每一行数据，其实都有两个隐藏字段：
1.  **\`DB_TRX_ID\`**: 最后一次修改该行的事务 ID。
2.  **\`DB_ROLL_PTR\`**: 回滚指针，指向 Undo Log 中该行的上一个版本。

### 版本链 (Version Chain)
当你 \`UPDATE\` 一行数据时，旧数据不会立即删除，而是被复制到 Undo Log 中，并由 \`DB_ROLL_PTR\` 串联成一个链表。

### 可见性算法 (Visibility)
当一个事务去读数据时，它会拿到当前的 ReadView（包含活跃事务列表 \`m_ids\`），然后顺着版本链一个一个找：
- 这行数据的 \`TRX_ID\` 已经提交了吗？
- 如果 \`TRX_ID\` 在 \`m_ids\` 里，说明还没提交，**不可见**，继续找下一个版本。
- 如果 \`TRX_ID\` 小于 \`min_trx_id\`，说明早就在我启动前提交了，**可见**，返回这个数据。`
          },
          {
            type: LessonType.DIAGRAM_MVCC,
            content: "MVCC Undo Log Chain Visualization"
          }
        ]
      }
    ]
  },
  {
    id: 'optimizer-join',
    title: '深度: SQL 优化与执行器',
    lessons: [
      {
        id: 'join-algorithm',
        title: 'JOIN 的底层算法详解',
        duration: '20 min',
        blocks: [
           {
             type: LessonType.TEXT,
             content: `## MySQL 是怎么执行 JOIN 的？

理解 JOIN 的原理对于优化至关重要。MySQL 主要使用 **Nested-Loop Join (NLJ)** 及其变种。

### 1. Index Nested-Loop Join (Index NLJ) - 性能好
当被驱动表（连接字段）有索引时：
- 驱动表取出 1 行数据 (R1)。
- 拿着 R1 的连接字段，去被驱动表的 **B+ Tree 索引** 中查找。
- 复杂度接近 O(M * logN)。

### 2. Simple Nested-Loop Join (SNLJ) - 性能极差
如果被驱动表没有索引：
- 驱动表取出 1 行。
- **全表扫描** 被驱动表。
- 如果驱动表 100 行，被驱动表 1000 行，要扫描 100 * 1000 = 10 万行！

### 3. Block Nested-Loop Join (BNL) - 内存优化
为了缓解无索引时的全表扫描，MySQL 会申请一块内存 \`join_buffer\`。
- 一次性把驱动表的一批数据读入内存。
- 扫描被驱动表每一行，跟内存里的这一批数据做对比。
- 大幅减少了访问被驱动表的 IO 次数。

👇 **下图展示了最理想的 Index Nested-Loop Join 过程。**`
           },
           {
             type: LessonType.DIAGRAM_JOIN,
             content: "NLJ Visualization"
           },
           {
             type: LessonType.CODE,
             language: 'sql',
             content: `-- 强制优化器使用 BNL (仅做测试)
EXPLAIN SELECT /*+ BNL(t2) */ * FROM t1 JOIN t2 ON t1.c1 = t2.c1;

-- 最佳实践: 永远给被驱动表的连接列加索引 (Index NLJ)`
           }
        ]
      },
      {
        id: 'explain-tool',
        title: 'Explain 实战分析',
        duration: '15 min',
        labInitialSql: `EXPLAIN SELECT * FROM tb_user WHERE id = 1;`,
        blocks: [
          {
            type: LessonType.TEXT,
            content: `## EXPLAIN 字段速查

- **type**: 访问类型。
  - \`const\`: 主键等值查询 (最快)。
  - \`ref\`: 二级索引等值查询。
  - \`range\`: 索引范围 (\`>\`, \`IN\`)。
  - \`index\`: 扫描整个索引树 (慢)。
  - \`all\`: 全表扫描 (最慢，必须优化)。

- **key**: 实际使用的索引。
- **rows**: 预计扫描行数。
- **Extra**:
  - \`Using index\`: 覆盖索引 (好)。
  - \`Using filesort\`: 需要额外的排序操作 (坏)。
  - \`Using temporary\`: 需要临时表 (坏)。`
          }
        ]
      }
    ]
  },
  {
    id: 'innodb-arch',
    title: '架构: InnoDB 内存与磁盘',
    lessons: [
       {
        id: 'arch-overview',
        title: 'Buffer Pool 与 Redo Log',
        duration: '15 min',
        blocks: [
            {
                type: LessonType.TEXT,
                content: `## 为什么 MySQL 更新这么快？

通常我们认为写磁盘很慢，但 MySQL 的更新操作（Update/Insert）却非常快，为什么？
关键在于 **WAL (Write-Ahead Logging)** 技术。

### 1. Buffer Pool (内存)
MySQL 不会直接修改磁盘上的 \`.ibd\` 文件。它会先修改内存池 (Buffer Pool) 中的页。这时内存页叫 "Dirty Page" (脏页)。

### 2. Redo Log (重做日志)
为了防止宕机导致内存脏页丢失，MySQL 会先把修改记录写到 Redo Log 中。
- **关键点**: 写 Redo Log 是**顺序写**磁盘，速度极快（类似写日志文件）。
- 而直接刷脏页到磁盘是**随机写**，速度慢。

所以，MySQL 的更新过程是：**先写日志 (Redo Log)，再写内存 (Buffer Pool)**。之后后台线程会慢慢把脏页刷回磁盘。`
            },
            {
                type: LessonType.DIAGRAM_INNODB,
                content: "InnoDB Architecture"
            }
        ]
       }
    ]
  }
];