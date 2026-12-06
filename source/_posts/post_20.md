---
title: 大数据与云计算：Hadoop、HBase 与 Spark
date: 2026-11-22 23:00:00
updated: 2026-12-06 23:00:00
categories:
  - 穷理
tags:
  - 大数据
  - Hadoop
  - HBase
  - Spark
  - 云计算
description: 按课程章节梳理大数据与云计算：Hadoop 平台、HDFS、MapReduce、HBase、Spark2 与云计算服务模式，附部署、命令与可运行示例
cover: /img/blog20.webp
---

## 大数据与云计算概述

### 大数据的基本特征

大数据指数据规模超出常规工具处理能力，需要分布式存储与并行计算的数据集合。常用四个维度描述：

| 维度 | 含义 | 影响 |
| :--- | :--- | :--- |
| 数据量大 | 单机难以存储与处理 | 需要分布式存储与并行计算 |
| 产生速度快 | 数据持续到达 | 需要流式处理与消息队列 |
| 类型多样 | 结构化、半结构化、非结构化并存 | 需要多模型存储与 schema-on-read |
| 价值密度低 | 有效信息占比低 | 需要全量处理与高效过滤 |

数据按结构分为结构化数据（订单、用户表）、半结构化数据（JSON、XML、日志）与非结构化数据（图片、音视频、自由文本）。按处理模式分为批处理与流处理：

| 维度 | 批处理 | 流处理 |
| :--- | :--- | :--- |
| 输入 | 有界数据集 | 无界数据流 |
| 延迟 | 分钟到小时 | 毫秒到秒 |
| 典型引擎 | MapReduce、Spark | Flink、Kafka Streams |
| 典型场景 | 离线报表、历史回算 | 实时监控、风控、报警 |

### 数据仓库、数据湖与湖仓一体

- **数据仓库**：存储清洗、转换、建模后的结构化数据，schema 在写入前确定，适合稳定报表与指标分析。
- **数据湖**：以原始格式存储海量数据，schema 在读取时确定，适合日志、图片与非结构化数据。
- **湖仓一体**：在数据湖上增加表格式、事务与元数据管理，使数据湖具备数据仓库的表管理能力。

分析型系统与业务交易系统分离。OLTP 系统承担交易，强调事务与并发；OLAP 系统承担分析，强调扫描与聚合。把分析查询直接压在业务库上会影响交易性能，因此需要把数据同步到分析系统。

### 云计算的定义与特征

云计算通过网络把虚拟化的计算、存储与网络资源以服务形式提供。它的基本思想是把计算能力集中到数据中心，用户按需获取，不必一次性购买硬件。

云计算通常具备五个特征：

- **基于网络**：服务通过网络交付，终端只需浏览器或客户端；
- **按需服务**：用户按实际使用量申请与付费，资源规模动态伸缩；
- **资源池化**：计算、存储与网络资源统一调度，用户不关心设备型号与位置；
- **资源可靠**：通过冗余、备份与安全管理保证服务连续性；
- **资源可控**：使用量可计量，便于计费与成本管理。

### 云计算的服务模式

| 模式 | 提供内容 | 用户负责 | 典型例子 |
| :--- | :--- | :--- | :--- |
| IaaS | 虚拟机、存储、网络等基础设施 | 操作系统、中间件、应用 | AWS EC2、阿里云 ECS |
| PaaS | 运行环境、数据库、部署与伸缩平台 | 应用代码与数据 | Google App Engine、Heroku |
| SaaS | 可直接使用的软件服务 | 仅使用软件 | 在线邮箱、在线文档、CRM |

IaaS 把计算资源虚拟化为资源池，用户可以按需创建与销毁虚拟机；PaaS 在 IaaS 之上提供开发与运行环境，用户只写业务代码；SaaS 直接提供应用，用户无需安装与维护。三者不是简单的替代关系，SaaS 通常构建在 PaaS 与 IaaS 之上。

### 云计算的部署模式

- **公有云**：面向互联网用户，资源由云服务商维护；
- **私有云**：面向企业内部，数据与资源由企业控制；
- **混合云**：核心数据放在私有云，弹性计算放在公有云，兼顾安全与成本。

虚拟化是 IaaS 的基础，把物理服务器划分为多个虚拟机；容器进一步把应用与依赖打包，启动更快、资源开销更小。Kubernetes 等容器编排系统负责调度、扩缩容与服务发现。

### 大数据与云计算的关系

大数据解决数据规模与计算并行问题，云计算解决资源交付与弹性问题。两者结合形成按需使用的大数据平台：

- 存储层使用对象存储或 HDFS，按需扩展容量；
- 计算层使用云上的 MapReduce、Spark、Flink 集群，任务结束后释放资源；
- 数据仓库与数据湖使用云数据库、对象存储与表格式；
- 运维层使用云监控、日志与权限管理。

云计算降低了大数据平台的初始投入，但也带来数据迁移、网络带宽、跨云一致性与成本控制问题。实际架构需要根据数据量、延迟与合规要求选择部署方式。

### 大数据平台分层

```text
数据采集：Flume、Kafka、Sqoop、DataX
数据存储：HDFS、HBase、对象存储、Hive 数仓
资源管理：YARN、Kubernetes
计算引擎：MapReduce、Spark、Flink
查询分析：Hive、Spark SQL、Presto/Trino
调度治理：Airflow、DolphinScheduler、Atlas
```

采集层负责把业务库、日志与设备数据汇入平台；存储层负责持久化；资源管理层分配 CPU 与内存；计算引擎执行任务；查询层提供 SQL 或交互式分析；调度与治理层负责任务编排、元数据与权限。

## Hadoop 平台

### Hadoop 的组成与演进

Hadoop 起源于 Google 的 GFS、MapReduce 与 Bigtable 论文，由 Doug Cutting 等人实现并开源。Hadoop 1.0 把 MapReduce 与集群资源管理合在一起；Hadoop 2.0 引入 YARN，把资源管理分离出来，使 MapReduce、Spark、Flink 等框架可以共享集群；Hadoop 3.0 引入纠删码、多 NameNode 高可用与更灵活的存储策略。

Hadoop 的核心组件如下：

| 组件 | 作用 |
| :--- | :--- |
| HDFS | 分布式文件系统，负责数据存储与副本管理 |
| YARN | 集群资源管理与任务调度 |
| MapReduce | 批处理计算框架，提供 map 与 reduce 两阶段模型 |
| Hive | 基于 SQL 的数据仓库工具，把 SQL 转换为分布式任务 |
| HBase | 建立在 HDFS 之上的列式数据库，支持随机读写 |
| Spark | 基于内存的分布式计算引擎 |
| Flink | 流式优先的分布式计算引擎 |
| Kafka | 分布式消息队列，用于数据采集与流式管道 |
| ZooKeeper | 分布式协调服务 |
| Sqoop、Flume | 关系数据库导入导出与日志采集 |

HDFS 与 YARN 构成基础设施，MapReduce、Spark 与 Flink 是运行在其上的计算框架。Hive 提供 SQL 层，底层可以调用 MapReduce、Tez 或 Spark；HBase 提供随机读写；Spark 与 Flink 分别覆盖内存批处理与实时流处理。

### 伪分布式环境准备

课程实验使用 Linux 环境。本文以 Hadoop 3.3.x、JDK 11、Spark 3.5.x 为例。

| 组件 | 版本 | 说明 |
| :--- | :--- | :--- |
| JDK | 11 | Hadoop 3.3 与 Spark 3.5 均支持 |
| Hadoop | 3.3.x | 伪分布式部署 |
| Spark | 3.5.x | local 模式，附带 Spark SQL |
| 操作系统 | Linux | 命令以 bash 为准 |

配置本机 SSH 免密登录，Hadoop 启动脚本需要通过 SSH 启动进程：

```bash
ssh-keygen -t rsa -P "" -f ~/.ssh/id_rsa
cat ~/.ssh/id_rsa.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
ssh localhost
```

设置环境变量：

```bash
export HADOOP_HOME=/opt/hadoop
export HADOOP_CONF_DIR=$HADOOP_HOME/etc/hadoop
export PATH=$PATH:$HADOOP_HOME/bin:$HADOOP_HOME/sbin
export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64
```

在 `$HADOOP_HOME/etc/hadoop/hadoop-env.sh` 中显式设置 `JAVA_HOME`。

### 配置文件与启动

`core-site.xml` 指定默认文件系统与临时目录：

```xml
<configuration>
  <property>
    <name>fs.defaultFS</name>
    <value>hdfs://localhost:9000</value>
  </property>
  <property>
    <name>hadoop.tmp.dir</name>
    <value>/opt/hadoop/tmp</value>
  </property>
</configuration>
```

`hdfs-site.xml` 指定副本数与数据目录：

```xml
<configuration>
  <property>
    <name>dfs.replication</name>
    <value>1</value>
  </property>
  <property>
    <name>dfs.namenode.name.dir</name>
    <value>file:///opt/hadoop/data/name</value>
  </property>
  <property>
    <name>dfs.datanode.data.dir</name>
    <value>file:///opt/hadoop/data/data</value>
  </property>
</configuration>
```

`mapred-site.xml` 指定 MapReduce 运行在 YARN 上：

```xml
<configuration>
  <property>
    <name>mapreduce.framework.name</name>
    <value>yarn</value>
  </property>
  <property>
    <name>mapreduce.application.classpath</name>
    <value>$HADOOP_MAPRED_HOME/share/hadoop/mapreduce/*,$HADOOP_MAPRED_HOME/share/hadoop/mapreduce/lib/*</value>
  </property>
</configuration>
```

`yarn-site.xml` 指定 Shuffle 服务与环境变量白名单：

```xml
<configuration>
  <property>
    <name>yarn.nodemanager.aux-services</name>
    <value>mapreduce_shuffle</value>
  </property>
  <property>
    <name>yarn.nodemanager.env-whitelist</name>
    <value>JAVA_HOME,HADOOP_COMMON_HOME,HADOOP_HDFS_HOME,HADOOP_CONF_DIR,CLASSPATH_PREPEND_DISTCACHE,HADOOP_YARN_HOME,HADOOP_HOME,PATH,LANG,TZ,HADOOP_MAPRED_HOME</value>
  </property>
</configuration>
```

首次启动前格式化 NameNode，只执行一次：

```bash
hdfs namenode -format
start-dfs.sh
start-yarn.sh
jps
```

正常进程包括 `NameNode`、`DataNode`、`SecondaryNameNode`、`ResourceManager`、`NodeManager`。HDFS Web 界面为 `http://localhost:9870`，YARN 为 `http://localhost:8088`。停止集群：

```bash
stop-yarn.sh
stop-dfs.sh
```
## HDFS

### 设计目标

HDFS 是 Hadoop 的分布式文件系统，设计目标包括：

- **硬件故障是常态**：集群由大量普通服务器组成，必须自动检测故障并恢复数据；
- **流式数据访问**：适合一次写入、多次顺序读取，而不是随机修改；
- **大规模数据集**：单文件可达 GB 到 TB 级，集群容量可扩展到 PB 级；
- **简单一致性**：采用一次写入、多次读取模型，简化并发控制；
- **移动计算而不是移动数据**：把计算任务调度到数据所在节点，减少网络传输；
- **异构环境**：可以在不同硬件与操作系统上运行。

HDFS 不适合低延迟随机读写、大量小文件与频繁修改。需要随机读写的场景应使用 HBase；小文件问题通过合并、归档或列式格式缓解。

### 体系结构

HDFS 采用主从架构：

```text
客户端
  |
  v
NameNode（命名空间、文件与块的映射、副本位置）
  |
  +--> DataNode 1（块 1、块 2）
  +--> DataNode 2（块 1 副本、块 3）
  +--> DataNode 3（块 2 副本、块 3 副本）
```

- **NameNode**：管理文件系统命名空间与块映射，元数据常驻内存，并持久化为 fsimage 与 edit log；
- **DataNode**：存储实际数据块，定期发送心跳与块报告；
- **SecondaryNameNode**：定期合并 fsimage 与 edit log，降低 NameNode 重启恢复时间。它不是 NameNode 的热备节点。

文件被切分为固定大小的块。HDFS 1.0 默认块大小 64MB，HDFS 2.0 起默认 128MB。每个块保存多个副本，默认副本数为 3。块大小较大可以减少 NameNode 元数据与寻址开销，但会增加小文件的浪费。

### 副本、机架感知与集群均衡

HDFS 的副本放置采用机架感知策略。默认策略通常把一个副本放在本地节点，一个放在同一机架的其它节点，一个放在不同机架。这样既能容忍节点故障，也能容忍机架故障，同时减少跨机架带宽消耗。

NameNode 通过心跳检测 DataNode 状态。DataNode 定期发送块报告，NameNode 根据副本数量决定是否补充副本。集群长期运行后可能出现数据分布不均，使用 `hdfs balancer` 在 DataNode 之间迁移块，使各节点使用率接近。

### 数据完整性与错误恢复

HDFS 为每个块计算校验和，DataNode 在读取与后台扫描时校验数据。若发现块损坏，NameNode 会从其它副本复制一份健康块，并标记损坏副本。

错误恢复分为三类：

- **NameNode 出错**：SecondaryNameNode 只能通过合并 fsimage 与 edit log 缩短恢复时间，不能自动接管。生产环境使用 NameNode 高可用，配置 Active/Standby 两个 NameNode，通过 JournalNode 共享 edit log，由 ZooKeeper 协调主备切换。
- **DataNode 出错**：NameNode 在心跳超时后把该节点标记为失效，并把它持有的块加入待复制队列，从其它副本重新复制，恢复副本数。
- **数据出错**：读取时校验和不匹配，客户端向 NameNode 报告坏块，NameNode 从其它副本恢复，并安排重新复制。

### 读写流程

写入流程：

```text
客户端请求创建文件
  -> NameNode 检查权限与目录
  -> NameNode 返回可用的 DataNode 列表
  -> 客户端把数据切分为块，写入第一个 DataNode
  -> 第一个 DataNode 把块复制给第二个，第二个复制给第三个
  -> 各 DataNode 返回确认
  -> 客户端继续写下一块
```

读取流程：

```text
客户端请求读取文件
  -> NameNode 返回块位置与副本所在 DataNode
  -> 客户端选择最近的 DataNode
  -> 直接从 DataNode 读取数据块
  -> 校验和验证，拼接为完整文件
```

NameNode 只参与元数据查询，不承担数据传输。客户端直接与 DataNode 交换数据，避免 NameNode 成为带宽瓶颈。

### 常用命令

```bash
hdfs dfs -mkdir -p /user/$USER/input
hdfs dfs -put words.txt /user/$USER/input/
hdfs dfs -ls /user/$USER/input
hdfs dfs -cat /user/$USER/input/words.txt
hdfs dfs -get /user/$USER/input/words.txt ./words.copy
hdfs dfs -rm -r /user/$USER/input
```

查看集群状态与文件系统使用情况：

```bash
hdfs dfsadmin -report
hdfs dfs -df -h /
hdfs dfs -du -h /user/$USER
hdfs fsck /user/$USER/input -files -blocks -locations
```

`fsck` 用于检查文件与块的完整性、副本位置与缺失块；`dfsadmin -report` 显示 DataNode 数量、容量与使用率。

### Java API 示例

HDFS 提供 Java API，实验课通常要求完成文件上传、读取与目录遍历。下面是一个最小示例：

```java
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.FSDataInputStream;
import org.apache.hadoop.fs.FSDataOutputStream;
import org.apache.hadoop.fs.FileSystem;
import org.apache.hadoop.fs.Path;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

public class HdfsDemo {
    public static void main(String[] args) throws Exception {
        Configuration conf = new Configuration();
        conf.set("fs.defaultFS", "hdfs://localhost:9000");
        FileSystem fs = FileSystem.get(conf);

        Path dir = new Path("/user/hadoop/demo");
        if (!fs.exists(dir)) {
            fs.mkdirs(dir);
        }

        Path file = new Path(dir, "hello.txt");
        try (FSDataOutputStream out = fs.create(file, true)) {
            out.write("hello hdfs\n".getBytes(StandardCharsets.UTF_8));
        }

        try (FSDataInputStream in = fs.open(file);
             BufferedReader reader = new BufferedReader(
                     new InputStreamReader(in, StandardCharsets.UTF_8))) {
            String line;
            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        }

        fs.close();
    }
}
```

编译时需要把 Hadoop 依赖加入类路径：

```bash
javac -classpath "$(hadoop classpath)" HdfsDemo.java
java -classpath "$(hadoop classpath):." HdfsDemo
```

`FileSystem.get(conf)` 根据 `fs.defaultFS` 选择文件系统实现；`create` 创建文件并返回输出流；`open` 打开输入流；`listStatus` 可以遍历目录。生产代码应处理权限、异常与资源关闭，示例使用 try-with-resources 简化资源管理。
## MapReduce

### 编程模型

MapReduce 把计算抽象为两个阶段：

- **Map 阶段**：读取输入记录，把每条记录转换为若干键值对；
- **Reduce 阶段**：把相同键的值聚集在一起，计算并输出结果。

```text
map:    (K1, V1) -> list(K2, V2)
reduce: (K2, list(V2)) -> list(K3, V3)
```

框架负责输入切分、任务调度、数据传输、排序、容错与输出。开发者只需实现 map 与 reduce 函数，但所有计算都必须表示为两阶段的键值聚合。

### 执行流程与 Shuffle

```text
HDFS 输入文件
  -> InputFormat 切分为 InputSplit
  -> RecordReader 逐条读取
  -> Mapper 输出 (K2, V2)
  -> 环形缓冲区：分区、排序、合并
  -> 溢写到本地磁盘并归并
  -> Reducer 拉取对应分区
  -> 归并排序并按 Key 分组
  -> Reducer 输出
  -> OutputFormat 写入 HDFS
```

输入切分大小通常与 HDFS 块大小一致，一个切分对应一个 Map 任务。Map 输出先写入内存环形缓冲区，达到阈值后按分区排序并溢写；溢写前可以执行 Combiner 做局部聚合。

Reducer 通过 Shuffle 拉取属于自己的分区数据，归并排序后把相同键的值组织为迭代器。Shuffle 是 MapReduce 中开销最大的阶段，涉及大量磁盘读写与网络传输。

分区决定 Map 输出交给哪个 Reducer，默认对键的哈希值取模。同一键必然进入同一分区。Reducer 数量由 `job.setNumReduceTasks(n)` 指定，默认为 1。每个分区内部按键排序。

Combiner 在 Map 端做局部聚合，输入输出类型与 Reducer 一致。框架不保证 Combiner 被执行，也不保证执行次数，因此 Combiner 必须满足结合律与交换律。求和、求最大值可以使用，求平均值不能直接复用 Reducer。

### WordCount

输入 `words.txt`：

```text
hello hadoop hello
hello spark
hadoop spark
hello world
```

程序实现：

```java
import java.io.IOException;
import java.util.StringTokenizer;

import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.Mapper;
import org.apache.hadoop.mapreduce.Reducer;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

public class WordCount {

    public static class TokenizerMapper
            extends Mapper<Object, Text, Text, IntWritable> {

        private static final IntWritable ONE = new IntWritable(1);
        private final Text word = new Text();

        @Override
        public void map(Object key, Text value, Context context)
                throws IOException, InterruptedException {
            StringTokenizer tokenizer = new StringTokenizer(value.toString());
            while (tokenizer.hasMoreTokens()) {
                word.set(tokenizer.nextToken());
                context.write(word, ONE);
            }
        }
    }

    public static class IntSumReducer
            extends Reducer<Text, IntWritable, Text, IntWritable> {

        private final IntWritable result = new IntWritable();

        @Override
        public void reduce(Text key, Iterable<IntWritable> values, Context context)
                throws IOException, InterruptedException {
            int sum = 0;
            for (IntWritable value : values) {
                sum += value.get();
            }
            result.set(sum);
            context.write(key, result);
        }
    }

    public static void main(String[] args) throws Exception {
        Configuration conf = new Configuration();
        Job job = Job.getInstance(conf, "word count");
        job.setJarByClass(WordCount.class);
        job.setMapperClass(TokenizerMapper.class);
        job.setCombinerClass(IntSumReducer.class);
        job.setReducerClass(IntSumReducer.class);
        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(IntWritable.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}
```

编译与运行：

```bash
mkdir -p classes
javac -classpath "$(hadoop classpath)" -d classes WordCount.java
jar -cvf wordcount.jar -C classes/ .
hdfs dfs -mkdir -p /user/$USER/input
hdfs dfs -put words.txt /user/$USER/input/
hadoop jar wordcount.jar WordCount /user/$USER/input /user/$USER/output
hdfs dfs -cat /user/$USER/output/part-r-00000
```

输出按键的字典序排列：

```text
hadoop  2
hello   4
spark   2
world   1
```

### 平均成绩

输入格式为每行 `姓名 成绩`：

```text
张三 80
张三 90
李四 70
张三 100
```

Mapper 以姓名为键、成绩为值；Reducer 对每个姓名的成绩求和并除以课程数：

```java
import java.io.IOException;

import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.DoubleWritable;
import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.Mapper;
import org.apache.hadoop.mapreduce.Reducer;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

public class AverageScore {

    public static class ScoreMapper
            extends Mapper<Object, Text, Text, IntWritable> {

        private final Text name = new Text();
        private final IntWritable score = new IntWritable();

        @Override
        public void map(Object key, Text value, Context context)
                throws IOException, InterruptedException {
            String[] parts = value.toString().trim().split("\\s+");
            if (parts.length < 2) {
                return;
            }
            name.set(parts[0]);
            score.set(Integer.parseInt(parts[1]));
            context.write(name, score);
        }
    }

    public static class AvgReducer
            extends Reducer<Text, IntWritable, Text, DoubleWritable> {

        private final DoubleWritable result = new DoubleWritable();

        @Override
        public void reduce(Text key, Iterable<IntWritable> values, Context context)
                throws IOException, InterruptedException {
            int sum = 0;
            int count = 0;
            for (IntWritable value : values) {
                sum += value.get();
                count++;
            }
            result.set((double) sum / count);
            context.write(key, result);
        }
    }

    public static void main(String[] args) throws Exception {
        Configuration conf = new Configuration();
        Job job = Job.getInstance(conf, "average score");
        job.setJarByClass(AverageScore.class);
        job.setMapperClass(ScoreMapper.class);
        job.setReducerClass(AvgReducer.class);
        job.setMapOutputKeyClass(Text.class);
        job.setMapOutputValueClass(IntWritable.class);
        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(DoubleWritable.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));
        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}
```

输出：

```text
张三    90.0
李四    70.0
```

注意整数除法会截断小数，计算平均值时应先转换为 `double`。Reducer 的输入值只保证是同一键的集合，不保证顺序；求和与计数与顺序无关，适合并行。

### 排序

MapReduce 的 Shuffle 会自动按键排序。利用这一特性，可以把待排序的数值作为键、空值作为值，Reducer 按 key 顺序输出：

```java
import java.io.IOException;

import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.NullWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.Mapper;
import org.apache.hadoop.mapreduce.Reducer;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

public class NumberSort {

    public static class SortMapper
            extends Mapper<Object, Text, IntWritable, NullWritable> {

        private final IntWritable number = new IntWritable();

        @Override
        public void map(Object key, Text value, Context context)
                throws IOException, InterruptedException {
            for (String token : value.toString().split("[,\\s]+")) {
                if (!token.isEmpty()) {
                    number.set(Integer.parseInt(token));
                    context.write(number, NullWritable.get());
                }
            }
        }
    }

    public static class SortReducer
            extends Reducer<IntWritable, NullWritable, IntWritable, NullWritable> {

        @Override
        public void reduce(IntWritable key, Iterable<NullWritable> values, Context context)
                throws IOException, InterruptedException {
            for (NullWritable value : values) {
                context.write(key, NullWritable.get());
            }
        }
    }

    public static void main(String[] args) throws Exception {
        Configuration conf = new Configuration();
        Job job = Job.getInstance(conf, "number sort");
        job.setJarByClass(NumberSort.class);
        job.setMapperClass(SortMapper.class);
        job.setReducerClass(SortReducer.class);
        job.setMapOutputKeyClass(IntWritable.class);
        job.setMapOutputValueClass(NullWritable.class);
        job.setOutputKeyClass(IntWritable.class);
        job.setOutputValueClass(NullWritable.class);

        job.setNumReduceTasks(1);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));
        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}
```

设置一个 Reducer 才能保证全局有序。多个 Reducer 时每个分区内部有序，但分区之间不保证顺序。若需要去重，Reducer 对每个 key 只输出一次；若需要保留重复值，则按 values 的个数逐个输出。

### 合并与去重

把每行作为键、空值作为值，Reducer 对每个键只输出一次，即可完成多文件合并与去重：

```java
public static class MergeMapper
        extends Mapper<Object, Text, Text, NullWritable> {

    @Override
    public void map(Object key, Text value, Context context)
            throws IOException, InterruptedException {
        context.write(value, NullWritable.get());
    }
}

public static class MergeReducer
        extends Reducer<Text, NullWritable, Text, NullWritable> {

    @Override
    public void reduce(Text key, Iterable<NullWritable> values, Context context)
            throws IOException, InterruptedException {
        context.write(key, NullWritable.get());
    }
}
```

驱动类把 Mapper、Reducer 的输出类型设为 `Text` 与 `NullWritable`，输入路径可以指向多个文件或目录。Combiner 可以复用 Reducer，因为去重满足幂等性。

### 计数器与分区器

计数器用于统计作业运行中的事件，例如格式错误的记录：

```java
if (parts.length != 2) {
    context.getCounter("ETL", "MALFORMED").increment(1);
    return;
}
```

计数器按组名与名称组织，作业结束后在统计信息中输出。计数器适合监控数据质量，不适合作为业务数据的主要存储。

自定义分区器可以控制键到 Reducer 的映射：

```java
public class InitialPartitioner extends Partitioner<Text, IntWritable> {
    @Override
    public int getPartition(Text key, IntWritable value, int numPartitions) {
        char initial = Character.toLowerCase(key.toString().charAt(0));
        return Math.abs(initial) % numPartitions;
    }
}
```

分区器必须保证同一个键始终映射到同一个分区，否则聚合结果会被拆分到多个 Reducer。
## HBase

### HBase 的定位

HBase 是建立在 HDFS 之上的分布式列式数据库，参考 Google Bigtable 设计。它支持按行键随机读写、海量稀疏数据存储与水平扩展，适合需要低延迟点查与随机写入的场景。

HBase 与传统关系数据库的差异如下：

| 维度 | 关系数据库 | HBase |
| :--- | :--- | :--- |
| 数据模型 | 表、行、列，schema 固定 | 行键、列族、列限定符、时间戳 |
| 扩展方式 | 垂直扩展为主 | 水平扩展，按 Region 分片 |
| 事务 | 完整 ACID | 单行原子性，无跨行事务 |
| 查询 | SQL、连接、聚合 | 按行键点查、Scan、过滤器 |
| 适用场景 | 事务型业务 | 海量稀疏数据、随机读写 |

HBase 不适合复杂连接与全表聚合。这类任务应使用 Hive 或 Spark SQL，把 HBase 作为明细存储，分析结果写入数据仓库。

### 数据模型

HBase 的数据按四维坐标定位：

- **行键（Row Key）**：行的唯一标识，按字典序排序；
- **列族（Column Family）**：列的集合，创建表时定义，物理上存储在一起；
- **列限定符（Qualifier）**：列族内的具体列；
- **时间戳（Timestamp）**：单元格的版本号，默认取写入时间。

一个单元格由行键、列族、列限定符与时间戳唯一确定，可以保存多个版本。表是稀疏的，未写入的列不占空间。

概念视图可以理解为：

```text
Row Key     score:English    score:Math    score:Computer
zhangsan    69               86            77
lisi        75               90            88
```

物理视图按列族存储。同一列族的数据存放在同一个 HFile 中，不同列族可能位于不同文件。列族不宜过多，否则会增加存储与刷写开销。

行键设计直接影响性能。行键按字典序排列，连续写入会导致热点集中在最后一个 Region。常用方法包括加盐、哈希前缀、反转时间戳与预分区。

### 体系结构

HBase 采用主从架构：

| 组件 | 作用 |
| :--- | :--- |
| HMaster | 管理 Region 分配、负载均衡、表结构变更 |
| RegionServer | 管理多个 Region，处理读写请求 |
| Region | 表按行键范围切分后的分片 |
| ZooKeeper | 维护集群状态、选主与元数据 |
| HDFS | 持久化 HFile 与预写日志 |

表按行键范围划分为多个 Region，每个 Region 由一个 RegionServer 管理。Region 过大时自动分裂，HMaster 负责把新 Region 分配到负载较低的节点。

### 读写流程

写入流程：

1. 客户端从 ZooKeeper 获取 Meta 表位置，再查 Meta 表找到目标 RegionServer；
2. 写入先追加到 HLog（预写日志），保证故障恢复；
3. 数据写入 MemStore（内存）；
4. MemStore 达到阈值后刷写为 HFile；
5. 多个 HFile 通过合并（Compaction）减少文件数量。

读取流程：

1. 客户端定位目标 RegionServer；
2. 先查 MemStore 与 BlockCache；
3. 未命中时读取 HFile，按时间戳合并版本；
4. 返回最新版本或指定版本。

HBase 采用 LSM 树结构，写入以顺序追加为主，读取需要合并内存与磁盘中的多个版本。Compaction 会影响读写性能，生产环境需要根据负载调整策略。

### Shell 命令

进入 HBase Shell：

```bash
hbase shell
```

常用命令：

```text
create 'student', 'score'
list
put 'student', 'zhangsan', 'score:English', '69'
put 'student', 'zhangsan', 'score:Math', '86'
get 'student', 'zhangsan', 'score:English'
scan 'student'
count 'student'
describe 'student'
delete 'student', 'zhangsan', 'score:English'
disable 'student'
drop 'student'
```

`put` 写入单元格，`get` 按行键读取，`scan` 扫描表，`count` 统计行数。删除表前必须先 `disable`，否则会报错。

### Java API 示例

HBase 2.x 使用 `Connection`、`Admin` 与 `Table` 接口：

```java
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.hbase.HBaseConfiguration;
import org.apache.hadoop.hbase.TableName;
import org.apache.hadoop.hbase.client.*;
import org.apache.hadoop.hbase.util.Bytes;

import java.io.IOException;

public class HBaseDemo {
    public static void main(String[] args) throws IOException {
        Configuration conf = HBaseConfiguration.create();
        conf.set("hbase.rootdir", "hdfs://localhost:9000/hbase");

        try (Connection connection = ConnectionFactory.createConnection(conf);
             Admin admin = connection.getAdmin()) {

            TableName tableName = TableName.valueOf("student");
            if (!admin.tableExists(tableName)) {
                TableDescriptor descriptor = TableDescriptorBuilder
                        .newBuilder(tableName)
                        .setColumnFamily(ColumnFamilyDescriptorBuilder
                                .newBuilder(Bytes.toBytes("score"))
                                .build())
                        .build();
                admin.createTable(descriptor);
            }

            try (Table table = connection.getTable(tableName)) {
                Put put = new Put(Bytes.toBytes("zhangsan"));
                put.addColumn(Bytes.toBytes("score"),
                        Bytes.toBytes("English"),
                        Bytes.toBytes("69"));
                table.put(put);

                Get get = new Get(Bytes.toBytes("zhangsan"));
                get.addColumn(Bytes.toBytes("score"), Bytes.toBytes("English"));
                Result result = table.get(get);
                byte[] value = result.getValue(Bytes.toBytes("score"),
                        Bytes.toBytes("English"));
                System.out.println(Bytes.toString(value));
            }
        }
    }
}
```

编译时需要加入 HBase 依赖：

```bash
javac -classpath "$(hbase classpath)" HBaseDemo.java
java -classpath "$(hbase classpath):." HBaseDemo
```

`ConnectionFactory` 创建连接，`Admin` 管理表结构，`Table` 执行读写。`Put` 写入一个或多个列，`Get` 按行键读取，`Scan` 遍历区间。生产代码应复用连接，避免每次请求创建连接。

### 适用场景与限制

HBase 适合按行键快速查询、随机写入、海量稀疏数据与时间序列。典型场景包括用户画像、消息索引、日志明细与物联网数据。

HBase 的限制包括：不支持复杂 SQL 与多表连接，跨行事务能力有限，行键设计不当会产生热点，Compaction 会带来读写抖动。需要聚合分析时，通常把 HBase 数据导出到 Hive 或 Spark SQL，或者使用 Phoenix 提供 SQL 层。
## Spark

### 概述与生态

Spark 是 2009 年由加州大学伯克利分校 AMPLab 开发的基于内存的分布式计算框架，2010 年开源，2013 年进入 Apache 基金会。它用统一的技术栈覆盖批处理、交互式查询、流处理、机器学习与图计算。

Spark 的生态包括：

| 组件 | 作用 |
| :--- | :--- |
| Spark Core | RDD、任务调度、内存管理、容错 |
| Spark SQL | 结构化数据与 SQL 查询 |
| Spark Streaming | 微批流处理 |
| Structured Streaming | 基于 DataFrame 的流处理 |
| MLlib | 机器学习算法库 |
| GraphX | 图计算 |

Spark 的核心优势是内存计算与 DAG 调度。MapReduce 每个作业都把中间结果写入磁盘，迭代算法需要串联多个作业；Spark 把中间结果缓存到内存，并用 DAG 合并多个转换，减少落盘与调度开销。

### 架构与运行模型

Spark 采用 Driver 与 Executor 分离的结构：

- **Driver**：解析程序，构建 DAG，划分阶段，调度任务，收集结果；
- **Executor**：在工作节点上运行任务，缓存数据，向 Driver 汇报状态；
- **Cluster Manager**：分配资源，可以是 Standalone、YARN 或 Kubernetes。

作业触发后，Driver 根据 RDD 血缘构建 DAG，按 Shuffle 边界划分阶段，每个阶段包含一组可并行执行的任务，任务数量等于分区数量。

Spark 采用惰性求值。`map`、`filter`、`reduceByKey` 等转换只记录计算关系，遇到 `count`、`collect`、`saveAsTextFile` 等行动操作才真正执行。惰性求值使 Spark 可以合并转换、优化执行计划。

### RDD

RDD（Resilient Distributed Dataset）是 Spark 的核心数据抽象，具有三个特征：

- **不可变**：RDD 创建后不能修改，转换会生成新的 RDD；
- **分区**：数据按分区分布，分区是并行计算的基本单位；
- **血缘**：记录由哪些父 RDD 经过哪些转换得到，分区丢失时可以重新计算。

创建 RDD 的两种常用方式：

```scala
val rdd1 = sc.parallelize(Array(1, 2, 3, 4, 5))
val rdd2 = sc.textFile("hdfs://localhost:9000/user/root/input/words.txt")
```

`parallelize` 从本地集合创建 RDD，适合实验与小数据；`textFile` 从 HDFS 或本地文件系统读取文本，每行是一个元素。

### 转换操作

转换操作返回新的 RDD，是惰性的。

| 操作 | 作用 | 示例 |
| :--- | :--- | :--- |
| `map(func)` | 对每个元素应用函数 | `rdd.map(x => x + 10)` |
| `filter(func)` | 保留满足条件的元素 | `rdd.filter(x => x > 2)` |
| `flatMap(func)` | 每个元素返回 0 到多个结果并展平 | `lines.flatMap(_.split(" "))` |
| `union(other)` | 合并两个 RDD，不去重 | `rdd1.union(rdd2)` |
| `distinct()` | 去重 | `rdd.distinct()` |
| `intersection(other)` | 交集并去重 | `rdd1.intersection(rdd2)` |
| `subtract(other)` | 差集 | `rdd1.subtract(rdd2)` |
| `groupByKey()` | 按 key 分组 | `pairs.groupByKey()` |
| `reduceByKey(func)` | 按 key 聚合，Map 端预聚合 | `pairs.reduceByKey(_ + _)` |
| `sortByKey()` | 按 key 排序 | `pairs.sortByKey(true)` |
| `join(other)` | 按 key 连接 | `pairs1.join(pairs2)` |

`groupByKey` 把同一 key 的全部 value 原样传输，容易造成内存压力；`reduceByKey` 在 Map 端先做局部聚合，传输量更小。聚合类计算应优先使用 `reduceByKey`。

键值对 RDD 的常用操作：

```scala
val pairs = sc.parallelize(Array((1, 2), (2, 3), (2, 6), (3, 8)))
pairs.reduceByKey(_ + _).collect().foreach(println)
pairs.groupByKey().collect().foreach(println)
pairs.sortByKey(true).collect().foreach(println)
```

### 行动操作

行动操作触发作业执行并返回结果或写入存储。

| 操作 | 作用 |
| :--- | :--- |
| `count()` | 返回元素个数 |
| `first()` | 返回第一个元素 |
| `take(n)` | 返回前 n 个元素 |
| `top(n)` | 返回最大的 n 个元素 |
| `reduce(func)` | 聚合全部元素 |
| `fold(zero)(func)` | 带初始值的聚合 |
| `aggregate(zero)(seqOp, combOp)` | 分区内与分区间使用不同聚合函数 |
| `collect()` | 把全部元素拉回 Driver |
| `foreach(func)` | 对每个元素执行操作 |
| `countByKey()` | 统计每个 key 的元素个数 |
| `saveAsTextFile(path)` | 写入文件系统 |

`collect` 会把全部数据拉到 Driver，只适合结果较小的场景。大结果应使用 `take` 抽样或直接写入分布式存储。

### 持久化与共享变量

RDD 默认不保存中间结果，每次行动操作都会从头计算。需要重复使用时调用 `cache` 或 `persist`：

```scala
val cached = logs.cache()
cached.count()
cached.filter(_.contains("ERROR")).count()
```

`cache` 等价于 `persist(StorageLevel.MEMORY_ONLY)`。内存不足时部分分区会被丢弃并按血缘重算。不再使用时调用 `unpersist` 释放。

广播变量把小数据集分发到每个 Executor，避免每个任务重复传输：

```scala
val blocked = sc.broadcast(Set("10.0.0.3"))
val allowed = logs.filter(line => !blocked.value.contains(line.split(" ")(0)))
```

累加器用于统计事件，只能在行动操作中可靠使用：

```scala
val badLines = sc.longAccumulator("badLines")
logs.foreach(line => if (line.split(" ").length < 10) badLines.add(1))
println(badLines.value)
```

### Spark Shell 与 WordCount

启动 Spark Shell：

```bash
spark-shell --master local[*]
```

Scala 版本：

```scala
val lines = sc.textFile("hdfs://localhost:9000/user/root/input/words.txt")
val counts = lines
  .flatMap(_.split("\\s+"))
  .filter(_.nonEmpty)
  .map(word => (word, 1))
  .reduceByKey(_ + _)
counts.sortByKey().collect().foreach(println)
```

输出：

```text
(hadoop,2)
(hello,4)
(spark,2)
(world,1)
```

Python 版本使用 `pyspark`：

```python
lines = sc.textFile("hdfs://localhost:9000/user/root/input/words.txt")
counts = lines.flatMap(lambda line: line.split()) \
              .map(lambda word: (word, 1)) \
              .reduceByKey(lambda a, b: a + b)
for item in counts.sortByKey().collect():
    print(item)
```

保存结果：

```scala
counts.saveAsTextFile("hdfs://localhost:9000/user/root/output-spark")
```

输出目录必须不存在；重复运行前需要删除或更换路径。

### 前 N 名成绩

假设每个班级的成绩文件格式为 `姓名 成绩`，文件位于同一目录。读取全部文件，按成绩降序取前 N 名：

```scala
val scores = sc.textFile("hdfs://localhost:9000/user/root/scores/*")
val topN = scores
  .map(line => line.trim.split("\\s+"))
  .filter(parts => parts.length >= 2)
  .map(parts => (parts(0), parts(1).toInt))
  .sortBy(pair => pair._2, ascending = false)
  .take(10)

topN.foreach(println)
```

`sortBy` 会触发 Shuffle，`take(10)` 只把前 10 条结果拉回 Driver。若数据量很大，可以使用 `top(10)(Ordering.by(_._2))` 减少传输，但 `top` 仍需在每个分区维护候选集。

### Spark SQL

Spark SQL 在 RDD 之上提供带 schema 的 DataFrame。读取 CSV 并注册临时视图：

```scala
val orders = spark.read
  .option("header", "true")
  .option("inferSchema", "true")
  .csv("hdfs://localhost:9000/user/root/input/orders.csv")

orders.createOrReplaceTempView("orders")

spark.sql("""
  SELECT category, ROUND(SUM(amount), 2) AS gmv
  FROM orders
  GROUP BY category
  ORDER BY gmv DESC
""").show()
```

DataFrame 会经过 Catalyst 优化器生成执行计划，支持列裁剪与谓词下推。结构化数据的聚合、连接与 SQL 分析优先使用 DataFrame；需要精细控制分区与自定义对象时使用 RDD。

### 编译打包与提交

Scala 程序可以用 sbt 打包。`build.sbt`：

```scala
name := "SparkApp"
version := "1.0"
scalaVersion := "2.12.18"
libraryDependencies += "org.apache.spark" %% "spark-core" % "3.5.1"
```

执行：

```bash
sbt package
spark-submit \
  --class com.example.SparkApp \
  --master yarn \
  --deploy-mode client \
  target/scala-2.12/sparkapp_2.12-1.0.jar
```

`spark-submit` 把程序提交到集群，Driver 在客户端或集群中运行，Executor 由 YARN 分配。提交前应确认 `HADOOP_CONF_DIR` 指向 Hadoop 配置目录，否则 Spark 无法连接 YARN 与 HDFS。

### Spark 与 MapReduce 的对比

| 维度 | MapReduce | Spark |
| :--- | :--- | :--- |
| 执行模型 | 两阶段，作业间落盘 | DAG，多阶段流水线 |
| 中间结果 | 写入磁盘 | 可缓存到内存 |
| 延迟 | 高 | 中到低 |
| 迭代计算 | 串联多个作业 | 内存缓存，适合迭代 |
| 编程接口 | Map 与 Reduce | RDD、DataFrame、SQL |
| 容错 | 任务重试与副本 | 血缘重算与检查点 |

Spark 不取代 MapReduce 的全部场景。超大规模、一次性的批处理仍可使用 MapReduce；迭代算法、交互式分析与机器学习更适合 Spark。
## 其它生态组件

课程重点是 Hadoop、HDFS、MapReduce、HBase 与 Spark。实际平台还会使用 Hive、Flink、Kafka 与 NoSQL 系统，下面简要说明其定位。

**Hive** 提供类 SQL 的 HQL，把查询转换为 MapReduce、Tez 或 Spark 任务。Hive 的 Metastore 保存库、表、分区与列信息，数据存放在 HDFS。分区与分桶可以减少扫描量，适合离线数据仓库与报表。

**Flink** 是流式优先的计算引擎，支持事件时间、水位线、窗口、状态与检查点。它适合实时风控、实时指标与事件驱动应用，能够提供端到端的精确一次处理。

**Kafka** 是分布式消息队列，按 Topic 与 Partition 组织消息，分区内有序，副本保证可靠性。Kafka 把数据生产与消费解耦，常作为日志采集与流式管道的缓冲层。

**NoSQL** 按数据模型分为键值（Redis）、文档（MongoDB）、列族（HBase）与图（Neo4j）。NoSQL 通常以灵活 schema 与水平扩展换取强一致性或复杂事务能力，选型时应先明确查询模式与一致性要求。

## 技术选型与实验流程

### 存储与计算引擎的选择

| 需求 | 推荐工具 | 说明 |
| :--- | :--- | :--- |
| 海量文件存储 | HDFS、对象存储 | 顺序读写、副本容错 |
| 随机读写与点查 | HBase | 按行键快速定位 |
| 离线 SQL 分析 | Hive、Spark SQL | 分区裁剪、列式存储 |
| 批处理与迭代计算 | Spark | 内存缓存、DAG |
| 超大规模一次性批处理 | MapReduce | 成熟稳定、磁盘为主 |
| 实时流处理 | Flink、Kafka Streams | 低延迟、事件时间 |
| 消息缓冲与采集 | Kafka | 解耦生产与消费 |

批处理与流处理不是互斥关系。实时指标由流处理计算，历史回算与全量校对由批处理完成；两层结果在查询层合并。

### 一次完整的实验流程

课程实验可以按以下顺序完成：

1. 启动 HDFS 与 YARN，用 `jps` 检查进程；
2. 用 `hdfs dfs -put` 上传成绩或文本数据；
3. 编写并提交 MapReduce 作业，完成词频、平均分、排序或去重；
4. 启动 HBase，用 Shell 建表、插入与查询学生成绩；
5. 启动 Spark Shell，读取 HDFS 数据，用 RDD 完成前 N 名统计；
6. 用 Spark SQL 对结构化数据做聚合，结果写回 HDFS。

每一步都应检查输入路径、输出目录与日志。MapReduce 与 Spark 的输出目录必须不存在，重复运行前需要删除。

### 性能要点

- **分区数量**：通常设置为总核心数的 2 到 4 倍；分区过少并行度不足，分区过多调度开销大。
- **Shuffle**：优先使用 `reduceByKey` 而不是 `groupByKey`；小表使用广播连接；合理设置 `spark.sql.shuffle.partitions`。
- **缓存**：只缓存重复使用的 RDD；缓存占用 Executor 内存，不再使用时 `unpersist`。
- **数据倾斜**：观察 Spark UI 中任务耗时分布，对热点键加盐、拆分或广播小表。
- **文件格式**：分析型数据使用 Parquet 或 ORC，配合压缩与列裁剪；避免大量小文件。
- **资源分配**：Executor 内存与核数要与集群容量匹配，避免资源碎片与频繁 GC。

## 常见错误

| 现象 | 常见原因 | 处理 |
| :--- | :--- | :--- |
| `Connection refused` | HDFS、YARN 或 HBase 未启动 | 用 `jps` 检查进程与端口 |
| `FileAlreadyExistsException` | 输出目录已存在 | 删除旧目录或更换路径 |
| `ClassNotFoundException` | jar 未包含目标类或主类名错误 | 用 `jar tf` 检查，核对类名 |
| `JAVA_HOME is not set` | `hadoop-env.sh` 未配置 | 显式设置 `JAVA_HOME` |
| `winutils.exe` 缺失 | Windows 缺少 Hadoop 本地库 | 使用 Linux 或配置 winutils |
| `OutOfMemoryError` | Executor 或 Driver 内存不足 | 调整内存，避免 `collect` 全量数据 |
| `NoSuchMethodError` | Spark 与 Scala 版本不匹配 | 使用对应 Scala 版本重新编译 |
| `Permission denied` | HDFS 或 HBase 用户权限不足 | 使用对应用户或调整权限 |
| Region 热点 | 行键连续或单调递增 | 加盐、哈希前缀、预分区 |
| Compaction 抖动 | HFile 过多、写入量大 | 调整 Compaction 策略与 Region 大小 |

## 结语

大数据平台的基础是分布式存储与并行计算。HDFS 通过块、副本与主从元数据提供可靠存储；YARN 把资源管理从计算框架中分离；MapReduce 用 map 与 reduce 解决大规模聚合；HBase 在 HDFS 之上提供随机读写；Spark 用内存缓存与 DAG 提升迭代与交互式分析的效率。

云计算为这些组件提供弹性资源与按需交付。IaaS 提供虚拟机与存储，PaaS 提供运行环境，SaaS 直接提供应用。大数据平台通常部署在云上或混合云中，存储、计算与查询分层组合。

课程实验覆盖了从 HDFS 上传、MapReduce 编程、HBase 读写到 Spark RDD 统计的完整链路。掌握这些组件的职责边界与数据流，比记住单个命令更重要；命令会随版本变化，分片、副本、Shuffle、Region 与 RDD 血缘这些机制相对稳定。