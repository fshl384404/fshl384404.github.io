---
title: Java 企业级开发
date: 2026-12-27 23:00:00
updated: 2026-12-27 23:00:00
categories:
  - 穷理
tags:
  - Java
  - Spring Boot
  - MyBatis
  - Redis
description: 从 Java Web 与 Servlet 基础开始，逐步学习 Spring Boot、数据库访问、缓存、安全与部署，建立完整的企业级应用开发知识结构。
cover: /img/blog25.webp
---

## Java 企业级开发的技术体系

### Java SE、Java EE 与 Jakarta EE

| 名词 | 定位 | 包含什么 | 现状 |
|---|---|---|---|
| **Java SE**（Standard Edition） | Java 平台的核心规范 | 语言、虚拟机、集合、I/O、并发、JDBC 等 | 企业应用运行所依赖的平台 |
| **Java EE**（Enterprise Edition） | 企业应用规范集合 | Servlet、JSP、EJB、JPA、JMS、JAX-RS、CDI 等 | 已由 Eclipse 基金会接续维护 |
| **Jakarta EE** | Java EE 的后续规范体系 | 企业应用 API 与兼容性规范 | Java EE 移交后采用的名称 |

Java EE 与 Jakarta EE 定义企业应用 API 和行为规范，不是单一框架。以 Servlet 为例：

- 规范由 Jakarta EE 定义接口（`jakarta.servlet.Servlet`）；
- Tomcat 是 Servlet 容器，Jetty 和 Undertow 也提供 Servlet 容器实现；
- 应用按规范编写后，可部署到实现相同规范的容器。实际兼容性还取决于规范版本、容器版本及应用依赖。

Jakarta EE 9 对 Jakarta EE API 的包名进行了迁移，Servlet API 从 `javax.servlet.*` 改为 `jakarta.servlet.*`。迁移影响 Java 源码、依赖库和部署容器，不能只替换 import。Spring Boot、Servlet API 与 Tomcat 的兼容关系应按项目所选版本核对官方兼容说明。

### 企业级 Java 技术的发展

```
早期企业应用主要依赖 Java EE 规范及应用服务器提供的容器服务。
Spring 将依赖注入、面向切面编程和模块化应用开发整合为框架方案，逐渐成为企业 Java 开发的重要技术路线。
Spring Boot 在 Spring 基础上提供自动配置、依赖管理和内嵌 Web 容器，简化应用创建与部署。
Java EE 移交 Eclipse 基金会后，以 Jakarta EE 名称继续演进。Spring 与 Jakarta EE 并行发展，应用可按项目需求选择相应技术。
```

本教程以 Java SE、HTTP、Servlet 和 JDBC 为基础，主体讲解 Spring Boot 单体应用，再介绍微服务与部署。Jakarta EE 规范用于理解 Java 企业应用 API 的来源和边界。

### Java EE 与 Jakarta EE 核心规范

| 规范 | 作用 | 常见用途 |
|---|---|---|
| **Servlet** | HTTP 请求处理 API、过滤器和监听器 | Java Web 请求处理基础（第 3 章） |
| **JSP / EL / JSTL** | 服务端页面渲染技术 | 维护传统 Java Web 应用 |
| **JDBC** | 关系型数据库访问 API | 直接访问数据库或作为上层数据访问库的基础 |
| **JPA** | 对象关系映射规范 | 使用 Hibernate、EclipseLink 等实现时 |
| **JTA** | 事务管理 API | 应用服务器或事务管理器集成场景 |
| **JAX-RS** | RESTful Web 服务规范 | 使用 Jersey、RESTEasy 等实现时 |
| **CDI** | 依赖注入规范 | Jakarta EE 应用中的 Bean 管理 |
| **JMS** | 消息传递 API | 通过消息中间件实现异步通信 |
| **WebSocket** | 双向通信协议及 API | 实时消息和交互式应用 |

### 教程示例的技术基线

- 示例以 JDK 17 或 21、Maven、Spring Boot、MySQL、Redis 为主要技术栈。
- Spring、Spring Boot、驱动及扩展组件的具体版本应在同一项目中按兼容矩阵锁定。本文中需要依赖版本的代码以项目实际配置为准。
- 微服务、容器编排和大模型接入属于扩展主题，不是学习 Servlet 与 Spring Boot 的前置条件。


## Java SE 后端基础

本章回顾集合、异常、I/O、并发、反射、注解、动态代理和 JVM 等知识。重点是理解这些机制在 Web 应用与 Spring 框架中的用途。若已掌握，可按需查阅。

### 集合与泛型

集合用于组织查询结果、请求数据和缓存内容。选择时应根据访问方式、顺序要求和并发条件确定。

| 需求 | 常用类型 | 说明 |
|---|---|---|---|
| 按键查找或去重 | `HashMap` / `HashSet` | 哈希查找平均为常数时间，具体性能取决于哈希分布 |
| 保持插入顺序 | `LinkedHashMap` | 按插入顺序或访问顺序遍历；LRU 还需配置访问顺序并实现淘汰策略 |
| 排序与范围查询 | `TreeMap` | 基于有序树结构，支持范围视图 |
| 并发访问映射 | `ConcurrentHashMap` | 提供并发读写支持，复合业务操作仍需设计原子性 |
| 线程间任务传递 | `BlockingQueue` 实现 | 提供阻塞式放入和取出操作 |

**HashMap 的基本机制**：

1. 哈希表使用数组存储桶，冲突时使用链表；在满足实现条件时，链表桶可转换为红黑树。阈值属于 JDK 实现细节。
2. 容量和负载因子影响扩容时机。键对象应保持 `equals` 与 `hashCode` 的一致性。
3. `HashMap` 不支持并发修改。多线程场景应使用并发容器或在外部进行同步。

```java
// 根据预期元素数量设置初始容量，减少扩容次数
Map<String, Student> cache = new HashMap<>(2048);
```

泛型可以用于类、接口和方法。通配符 `? extends T` 适合从结构中读取 `T` 类型数据，`? super T` 适合向结构中写入 `T` 类型数据。泛型类型信息在运行时会受到类型擦除规则影响。

### 异常处理

```
Throwable
├── Error（JVM 层：OutOfMemoryError/StackOverflowError）——程序不该捕获
└── Exception
    ├── RuntimeException（非受检）——编码失误，应尽早暴露
    │     NPE、IllegalArgumentException、IndexOutOfBoundsException
    └── 受检异常（编译器强制处理）——外部不确定性
          IOException、SQLException、ClassNotFoundException
```

服务端应区分程序错误与可恢复的业务或外部错误，并在合适的边界记录上下文、转换异常或返回错误响应：

1. 可定义带错误码的业务异常，并在统一异常处理层转换为 HTTP 响应。
2. 捕获异常后应处理、记录或继续抛出，避免静默忽略。
3. 是否使用受检异常或运行时异常，应根据调用方是否能够恢复来决定。
4. 通过 `try-with-resources` 管理实现 `AutoCloseable` 的资源：

```java
// JDBC 写法预告（第 3 章正式展开）：资源关闭顺序与声明顺序相反
try (Connection conn = ds.getConnection();
     PreparedStatement ps = conn.prepareStatement(sql)) {
    ps.setString(1, "2026");
    try (ResultSet rs = ps.executeQuery()) { /* ... */ }
}
```

### I/O 与 NIO

- 字节流 `InputStream`、`OutputStream` 用于二进制数据；字符流 `Reader`、`Writer` 用于文本。读写文本时应显式指定字符集。
- NIO 提供 `Channel`、`Buffer` 和 `Selector` 等 API。`Selector` 可在一个线程中等待多个非阻塞通道的就绪事件。框架会结合操作系统能力封装网络 I/O。
- 文件操作可优先使用 `Files` 等标准库 API，并根据文件大小和访问方式选择流式或整体读取。

### 并发基础

`synchronized` 可用于互斥访问并建立内存可见性关系。`volatile` 保证特定读写的可见性和有序性，但不保证复合操作的原子性，因此 `i++` 不能仅凭 `volatile` 实现线程安全。

```java
// volatile 不会使复合操作成为原子操作
private volatile int count = 0;
count++; // 读-改-写三步，多线程下丢更新

// 使用 AtomicInteger 执行原子递增
private final AtomicInteger count = new AtomicInteger();
count.incrementAndGet();

// 示例：创建执行器和并发映射
ExecutorService pool = Executors.newFixedThreadPool(8);          // 线程池
ConcurrentHashMap<String, AtomicInteger> stats = new ConcurrentHashMap<>();
```

线程池通过线程复用和任务队列控制并发执行。核心线程数、最大线程数、队列容量和拒绝策略应结合任务类型、延迟目标及资源上限设置。

```java
new ThreadPoolExecutor(
    4,                                      // 核心线程数
    16,                                     // 最大线程数
    60L, TimeUnit.SECONDS,                  // 非核心线程空闲存活时间
    new ArrayBlockingQueue<>(100),          // 有界任务队列
    new ThreadPoolExecutor.CallerRunsPolicy() // 调用线程执行被拒绝的任务
);
// 拒绝策略应符合业务对任务丢弃、调用方限速和错误反馈的要求
```

并发程序还需要理解 happens-before 关系、锁、原子类、线程安全容器和线程池。JVM 锁实现会随版本演进，不宜把某一版本的锁优化过程视为固定的语言语义。

### 反射、注解与动态代理

Spring 等框架会使用反射读取类型信息、解析注解，并通过代理实现部分横切功能。以下示例用于说明基本机制。

**反射**可在运行时读取类、构造器、方法和字段等信息，并按访问规则创建对象或调用成员。

```java
Class<?> clazz = Class.forName("com.example.Student");
Object obj = clazz.getDeclaredConstructor().newInstance();   // 相当于 new，但类名是字符串
Method m = clazz.getDeclaredMethod("setName", String.class);
m.invoke(obj, "小明");                                        // 调用方法
Field f = clazz.getDeclaredField("id");
        f.setAccessible(true);                                        // 按运行时访问规则尝试访问字段
f.set(obj, 1L);
```

**注解**为程序元素提供结构化元数据。运行时读取的注解需要采用 `RUNTIME` 保留策略。

```java
@Target(ElementType.METHOD)              // 注解能贴在哪
@Retention(RetentionPolicy.RUNTIME)      // RUNTIME 才能被反射读到（CLASS/SOURCE 不行）
public @interface LogAround {
    String value() default "";
}

// 解析端
for (Method m : clazz.getDeclaredMethods()) {
    LogAround ann = m.getAnnotation(LogAround.class);
    if (ann != null) System.out.println("方法 " + m.getName() + " 需要日志: " + ann.value());
}
```

**动态代理**可在调用目标对象前后执行附加逻辑。JDK 动态代理以接口为基础，类代理库则可通过生成子类等方式实现代理。

- JDK 动态代理通过 `Proxy.newProxyInstance` 创建代理对象，并由 `InvocationHandler` 处理方法调用。
- Spring AOP 的代理方式受 Spring 配置、代理目标和版本影响。类代理通常通过生成子类实现，目标类或方法的限制也会影响可代理性。

```java
Object proxy = Proxy.newProxyInstance(
    clazz.getClassLoader(),
    new Class<?>[]{StudentService.class},
    (proxyObj, method, args) -> {
        System.out.println("before " + method.getName());   // 横切逻辑：事务/日志/鉴权
        Object ret = method.invoke(realService, args);       // 调用真实对象
        System.out.println("after");
        return ret;
    });
```

代理可在目标调用周围加入事务、日志或权限检查等逻辑。Spring 的不同功能可能采用代理、拦截器或其他机制，不能将它们都归结为单一实现。

### Lambda、Stream 与 Optional

```java
// Stream 示例：筛选、排序并提取成绩合格学生的姓名
List<String> names = students.stream()
    .filter(s -> s.getScore() >= 60)                 // 中间操作（惰性）
    .sorted(Comparator.comparing(Student::getScore).reversed())
    .map(Student::getName)
    .distinct()
    .limit(10)
    .collect(Collectors.toList());                    // 终止操作（触发执行）

// 统计：average/summingInt/groupingBy/partitioningBy 直接出结果
Map<Boolean, Long> passCount = students.stream()
    .collect(Collectors.partitioningBy(s -> s.getScore() >= 60, Collectors.counting()));

// Optional 可用于明确表示查询结果可能不存在
public Optional<Student> findById(Long id) { return Optional.ofNullable(map.get(id)); }
findById(1L).filter(s -> s.getScore() > 0).ifPresent(System.out::println);
```

Stream 适合表达集合数据的转换和聚合。若操作包含副作用或 I/O，应评估执行顺序、异常处理和资源管理。并行流使用公共线程池等默认执行设施，不宜直接用于阻塞型任务。

### JVM 运行时与诊断

- 运行时数据区包括堆、方法区、虚拟机栈、本地方法栈和程序计数器等。堆与方法区由线程共享，虚拟机栈和程序计数器按线程创建。具体实现细节由 JVM 实现决定。
- 垃圾收集器根据对象可达性回收内存。不同收集器采用不同分代策略和停顿目标，不能用单一的代际流程概括所有实现。
- JVM 参数应根据运行环境、内存限制和服务目标设定。堆转储等诊断选项可用于分析内存问题，生产环境还需评估磁盘空间和敏感数据暴露风险。
- 可使用 JDK 提供的进程、垃圾收集和堆分析工具检查运行状态。具体工具和参数应以所用 JDK 版本的文档为准。

### 常用 Java 语言与平台特性

| 特性 | 用途 | 说明 |
|---|---|---|
| Lambda、Stream、Optional、新日期时间 API | 函数式操作、集合处理和日期时间处理 | 适用于表达清晰的数据转换和可空结果 |
| 局部变量类型推断 `var`、模块系统 | 简化局部声明、组织模块依赖 | `var` 只用于局部变量，声明类型仍由编译器推断 |
| 标准 HTTP 客户端 | 发起 HTTP 请求 | 使用前按所需 JDK 版本确认 API 可用性 |
| `record`、模式匹配、密封类 | 建模数据载体和受限类型层次 | 具体语法能力取决于 JDK 版本 |
| 虚拟线程 | 支持大量以阻塞等待为主的并发任务 | 不会自动提升 CPU 密集任务吞吐，也不能替代数据库连接池等资源限制 |

```java
// record 用于声明以数据为中心的类
public record StudentDTO(Long id, String name, Integer score) {}

String level = score >= 90 ? "优秀" : score >= 60 ? "合格" : "待提高";
```

本章学习后，应能够根据访问需求选择集合，使用 `try-with-resources` 管理资源，说明 `volatile` 的保证范围，并阅读常见反射、注解和 Stream 代码。


## Java Web、Servlet 与 JDBC

本章介绍 HTTP 请求处理、Servlet 生命周期、过滤器、会话和 JDBC。示例用于说明容器与 API 的职责，完整应用还需要补充输入校验、错误处理和项目配置。

### HTTP 请求与响应

HTTP 客户端向服务器发送请求，服务器返回响应。请求和响应由起始行、首部、空行及可选消息体构成。消息体可以是 HTML、JSON 或其他媒体类型。

设计和调试 Web 接口时需要理解以下 HTTP 概念：

- 方法语义：`GET` 用于获取资源，`POST` 常用于提交或创建，`PUT` 表示创建或替换目标资源，`PATCH` 用于部分修改，`DELETE` 用于删除。安全性与幂等性是协议语义，具体接口仍需遵循一致的资源设计。
- 报文结构：请求行 + 请求头（Host/User-Agent/Cookie/Content-Type/Authorization…）+ 空行 + 请求体；响应：状态行 + 响应头 + 响应体。
- 状态码语义：`2xx` 成功（200/201/204）、`3xx` 重定向（301 永久/302 临时/304 缓存命中）、`4xx` 客户端错（400 参数错/401 未认证/403 无权限/404/409 冲突/422 语义错）、`5xx` 服务端错（500/502 网关错/503 过载/504 超时）。**区分 4xx 与 5xx 是故障定位第一课**。
- 会话状态：HTTP 请求之间没有自动共享的应用状态。应用可通过 Cookie 标识会话，再由服务器维护状态；也可使用令牌方案，但令牌的撤销、过期和存储需要单独设计。
- HTTPS 在 HTTP 连接上使用 TLS 提供传输机密性、完整性和服务器身份验证。HTTP/2 在 HTTP 层支持多个流复用，但底层 TCP 丢包仍可能影响同一连接上的数据传输。WebSocket 提供建立连接后的双向通信能力。

以下命令可用于观察 HTTP 请求与响应：

```bash
# 发送 POST 请求并查看请求与响应报文
curl -v -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{"studentId":1,"item":"50 米跑","score":8.62}'
```

### Servlet 容器与生命周期

Servlet API 与容器版本必须匹配。使用 Jakarta 命名空间的项目应选择支持相应 Servlet API 的容器；`javax.*` 与 `jakarta.*` 不是可直接互换的包名。开发前应核对依赖和容器的兼容说明。

下面展示依赖声明的结构。Servlet API 通常由部署容器提供，因此依赖范围设为 `provided`。具体 API 版本应与选定容器保持一致。

```xml
<packaging>war</packaging>
<dependencies>
  <dependency>
    <groupId>jakarta.servlet</groupId>
    <artifactId>jakarta.servlet-api</artifactId>
    <version>${servlet-api.version}</version>
    <scope>provided</scope>   <!-- 容器自带，只编译不打包 -->
  </dependency>
</dependencies>
```

`src/main/java/com/example/StudentServlet.java`：

```java
@WebServlet("/api/scores")
public class StudentServlet extends HttpServlet {

    // Servlet 生命周期由容器管理。请求处理可能并发执行，
    // 因此不应将单次请求的数据保存在 Servlet 实例字段中。
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {
        resp.setContentType("application/json;charset=UTF-8");
        resp.getWriter().write("{\"items\":[]}");
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {
        // 此示例仅读取请求体。实际应用应使用 JSON 库、校验输入并保存数据。
        StringBuilder body = new StringBuilder();
        try (BufferedReader r = req.getReader()) {
            String line; while ((line = r.readLine()) != null) body.append(line);
        }
        resp.setStatus(HttpServletResponse.SC_CREATED);   // 201
        resp.setContentType("application/json;charset=UTF-8");
        resp.getWriter().write("{\"accepted\":true}");
    }
}
```

Servlet 容器负责创建请求与响应对象，并调用 Servlet 的处理方法。Servlet 的实例可能处理并发请求，因此请求数据应保存在方法局部变量或请求对象中。路由、参数转换、JSON 编解码和异常映射通常由上层框架提供。

`web.xml` 可用于声明 Servlet、映射和过滤器。较新的 Servlet 应用也可以使用注解或编程式配置。

### 会话、过滤器与监听器

```java
// 示例过滤器：检查请求头是否包含令牌
@WebFilter("/api/*")
public class AuthFilter implements Filter {
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain)
            throws IOException, ServletException {
        HttpServletRequest r = (HttpServletRequest) req;
        String token = r.getHeader("Authorization");
        if (token == null || !token.startsWith("Bearer ")) {
            ((HttpServletResponse) res).sendError(401, "未登录");
            return;                                    // 不放行 = 拦截
        }
        chain.doFilter(req, res);                      // 放行给下一个 Filter / Servlet
    }
}

// Session 用于在多个请求之间保存服务端会话状态
HttpSession session = req.getSession();
session.setAttribute("user", "teacher01");           // 响应自动带 Set-Cookie: JSESSIONID=xxx
Object user = session.getAttribute("user");
```

监听器可接收应用上下文、请求或会话生命周期事件。其具体接口和可监听事件由 Servlet API 版本决定。

JSP 是服务端页面技术，容器会将 JSP 转换为 Servlet 执行。表达式语言用于读取页面数据，JSTL 提供常见模板标签。项目可根据服务端渲染或前后端分离的架构需求选择页面技术。

### JDBC 与连接池

JDBC 提供关系型数据库访问 API。典型流程包括获取连接、创建语句、执行 SQL、读取结果，并关闭使用的资源。现代 JDBC 驱动通常通过服务提供机制自动注册，无需显式加载驱动类。

```java
String url = "jdbc:mysql://localhost:3306/fitness?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai";
try (Connection conn = DriverManager.getConnection(url, "root", "secret");
     PreparedStatement ps = conn.prepareStatement(
             "SELECT sc.id, s.name, sc.item, sc.score FROM score sc " +
             "JOIN student s ON s.id = sc.student_id " +
             "WHERE s.class_no = ? AND sc.score >= ?")) {
    ps.setString(1, "202601");
    ps.setInt(2, 60);
    try (ResultSet rs = ps.executeQuery()) {
        List<ScoreRow> list = new ArrayList<>();
        while (rs.next()) {
            ScoreRow row = new ScoreRow();
            row.setId(rs.getLong("id"));
            row.setName(rs.getString("name"));
            row.setItem(rs.getString("item"));
            row.setScore(rs.getBigDecimal("score"));
            list.add(row);
        }
    }
}
```

使用 JDBC 时应重点处理以下问题：

1. 对外部输入使用参数化查询，例如 `PreparedStatement` 的占位符。动态表名或排序字段不能通过普通参数绑定，应通过白名单校验。
2. 同一连接上的多条 SQL 可组成事务。应用需要根据执行结果提交或回滚，并确保连接归还前恢复必要状态。框架通常提供声明式事务管理。
3. 连接池复用数据库连接，减少连接建立开销。池大小、等待超时和连接寿命应结合数据库承载能力及应用并发量配置，不存在适用于所有系统的固定计算公式。

常见数据库访问方式包括直接使用 JDBC、使用 `JdbcTemplate` 简化资源管理、使用 MyBatis 编写 SQL 并映射结果，或使用 JPA 实现进行对象关系映射。不同方案在 SQL 控制、抽象层次和项目生态方面各有取舍。

### MVC 请求分发原理

MVC 框架通常根据路由选择控制器方法，再完成参数绑定、方法调用和响应序列化。以下结构仅用于说明主要步骤，不是可直接运行的完整实现。

```java
@Target(ElementType.METHOD) @Retention(RetentionPolicy.RUNTIME)
public @interface Route { String value(); }                 // @Route("/api/students")

public class DispatcherServlet extends HttpServlet {
    private final Map<String, Method> routes = new HashMap<>();
    private final Map<String, Object> controllers = new HashMap<>();

    @Override public void init() {
        // 初始化阶段扫描并注册控制器及路由。
    }

    @Override protected void service(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {
        Method m = routes.get(req.getPathInfo());
        if (m == null) { resp.sendError(404); return; }
        // 后续需要完成参数绑定、类型转换、控制器调用和响应序列化。
    }
}
```

该结构省略了包扫描、参数解析、异常处理、内容协商和安全检查等实现。它用于展示请求分发的基本职责，不能视为完整 MVC 框架。

### 本章要点

- HTTP 定义客户端与服务器之间的请求和响应语义。
- Servlet API 定义请求处理接口，容器负责生命周期与请求分发。
- JDBC 提供数据库访问基础，参数化 SQL、事务和资源管理是实现数据访问时的关键内容。

下一章将在这些基础上介绍 Spring Boot 项目结构、依赖注入和 Web 接口开发。


## Spring Boot 单体应用

本章围绕体测成绩管理示例介绍 Spring 容器、Web 接口、数据访问、事务、缓存和安全。各代码片段展示关键结构，项目使用前仍需补充依赖、数据模型和错误处理。

### Spring 容器、依赖注入与代理

- **控制反转（IoC）**：对象的创建和依赖组装由容器管理。
- **依赖注入（DI）**：容器根据配置向对象提供其依赖。构造器注入能显式表达必需依赖，也便于在单元测试中构造对象。
- **面向切面编程（AOP）**：将事务、日志等横切逻辑与业务方法分开组织。Spring 的部分 AOP 功能通过代理实现，调用路径和代理限制需要结合具体配置理解。

```java
@Service
public class StudentService {
    private final StudentMapper mapper;          // 构造器注入显式声明该类的依赖
    public StudentService(StudentMapper mapper) { this.mapper = mapper; }
}
// 构造器注入便于在创建对象时提供依赖
```

Bean 的生命周期包括实例化、依赖注入、初始化回调、使用和销毁等阶段。容器可通过 `BeanPostProcessor` 等扩展点处理 Bean。代理创建时机和生命周期细节受配置及框架版本影响。

常用组件注解包括 `@Component`、`@Service`、`@Repository`、`@Controller` 和 `@RestController`。`@Configuration` 与 `@Bean` 可用于声明配置类和第三方对象。组件扫描范围由配置决定，Bean 命名冲突和循环依赖应通过明确依赖关系解决。

### Spring Boot 项目结构与自动配置

用 [start.spring.io](https://start.spring.io) 或 IDE 插件生成：Java 17/21、Maven、依赖选 `Spring Web`、`MyBatis Plus`、`MySQL Driver`、`Redis`、`Validation`、`Lombok`。

```xml
<!-- 以下为依赖管理片段，版本属性应在项目的 <properties> 中定义。 -->
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>${spring-boot.version}</version>
</parent>
```

Spring Boot 的主要机制包括：

1. **Starter 依赖**：按功能引入一组相互兼容的库和自动配置。Web、校验、数据库等能力应按需加入相应依赖。
2. **自动配置**：根据类路径、已有 Bean 和配置属性启用条件化配置。自动配置元数据的组织方式可能随 Spring Boot 主版本变化。
3. **Actuator**：提供健康状态和运行指标等端点。对外暴露哪些端点应结合访问控制进行配置。

```yaml
# application.yml（配置分层：profile、环境变量覆盖、敏感信息用 ${DB_PASSWORD} 注入）
server:
  port: 8080
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/fitness?useSSL=false&serverTimezone=Asia/Shanghai&characterEncoding=utf8
    username: root
    password: ${DB_PASSWORD:secret}
    hikari:
      maximum-pool-size: 10
  data:
    redis:
      host: localhost
      port: 6379
  jackson:
    date-format: yyyy-MM-dd HH:mm:ss
    time-zone: Asia/Shanghai
mybatis-plus:
  configuration:
    map-underscore-to-camel-case: true      # class_no -> classNo
    log-impl: org.apache.ibatis.logging.slf4j.Slf4jImpl
  global-config:
    banner: false
logging:
  level:
    com.example.fitness: debug
```

开发阶段可使用 `mvn spring-boot:run` 启动应用，也可打包后通过 `java -jar` 运行可执行归档。部署前需配置外部环境参数、日志和数据服务连接。

### Web 分层与接口设计

```
HTTP → [Controller: 参数校验、权限、组装响应]  ——  薄
     → [Service: 业务规则、事务边界]            ——  厚
     → [Mapper: SQL 与映射]                    ——  薄
     → MySQL / Redis
```

- Controller 负责 HTTP 参数与响应转换，Service 组织业务规则，Mapper 负责持久化操作。具体职责应由项目边界决定。
- DTO、响应对象与数据库实体可以分别建模，避免将不应公开的字段直接返回给客户端。`record` 可用于不可变数据载体，使用前应确认项目 JDK 版本。

```java
@RestController
@RequestMapping("/api/students")
@Validated
public class StudentController {
    private final StudentService service;
    public StudentController(StudentService s) { this.service = s; }

    @GetMapping("/{id}")
    public Result<StudentVO> get(@PathVariable("id") Long id) { return Result.ok(service.get(id)); }

    @PostMapping
    public Result<Long> create(@RequestBody @Valid StudentCreateDTO dto) {
        return Result.ok(service.create(dto));
    }
}

// 统一返回 + 全局异常（第 3 章手写版的标准化）
public record Result<T>(int code, String msg, T data) {
    public static <T> Result<T> ok(T data) { return new Result<>(0, "ok", data); }
    public static <T> Result<T> fail(int code, String msg) { return new Result<>(code, msg, null); }
}

@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(BusinessException.class)
    public Result<Void> biz(BusinessException e) { return Result.fail(e.getCode(), e.getMessage()); }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public Result<Void> valid(MethodArgumentNotValidException e) {
        String msg = e.getBindingResult().getFieldErrors().stream()
                .map(f -> f.getField() + " " + f.getDefaultMessage())
                .collect(Collectors.joining("; "));
        return Result.fail(400, msg);
    }
    // 还应定义未预期异常的处理方式，并避免向客户端返回内部敏感信息。
}
```

### MyBatis-Plus 与 MySQL 数据访问

MyBatis 支持在 XML 或注解中编写 SQL，并将参数映射到预编译语句。MyBatis-Plus 在其上提供通用 CRUD 接口和扩展能力。复杂查询仍需检查生成 SQL 与执行计划。

示例使用两张表。`student` 保存学生信息，`score` 保存学生各项目的成绩。该结构用于贯穿 JDBC、Mapper 和统计查询。

```sql
CREATE TABLE student (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    class_no VARCHAR(32) NOT NULL,
    deleted TINYINT NOT NULL DEFAULT 0
);

CREATE TABLE score (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id BIGINT NOT NULL,
    item VARCHAR(64) NOT NULL,
    score DECIMAL(8, 2) NOT NULL,
    CONSTRAINT fk_score_student FOREIGN KEY (student_id) REFERENCES student(id),
    INDEX idx_score_student_item (student_id, item)
);
```

```java
@Data @TableName("student")
public class Student {
    @TableId(type = IdType.AUTO) private Long id;
    private String name;
    private String classNo;
    @TableLogic private Integer deleted;        // 逻辑删除：UPDATE ... SET deleted=1
}

@Data @TableName("score")
public class Score {
    @TableId(type = IdType.AUTO) private Long id;
    private Long studentId;
    private String item;
    private BigDecimal score;
}

public interface StudentMapper extends BaseMapper<Student> {
}

public interface ScoreMapper extends BaseMapper<Score> {
    @Select("SELECT s.class_no, AVG(sc.score) AS avg_score " +
            "FROM score sc JOIN student s ON s.id = sc.student_id " +
            "WHERE s.deleted = 0 GROUP BY s.class_no")
    List<ClassAvgVO> selectClassAvg();
}

// Service：分页插件自动拦截
public Page<Score> page(int pageNo, int size) {
    return scoreMapper.selectPage(new Page<>(pageNo, size),
            Wrappers.<Score>lambdaQuery().ge(Score::getScore, BigDecimal.valueOf(60))
                    .orderByDesc(Score::getScore));
}
```

**Oracle 与 MySQL 的部分差异**：

| 主题 | Oracle | MySQL（InnoDB, 8.x） |
|---|---|---|
| 自增主键 | 序列 `SEQUENCE` / 触发器 | `AUTO_INCREMENT`（或 MP 的 `IdType.AUTO`） |
| 分页 | `ROWNUM` / `OFFSET FETCH`（12c+） | `LIMIT offset, size`（简洁） |
| 空字符串 | `'' IS NULL` = true | `''` 与 `NULL` 严格区分 |
| 默认隔离级别 | 读已提交（RC） | **可重复读（RR）**，MVCC 快照读 |
| 存储过程/函数 | PL/SQL（强） | 相对弱，业务尽量放应用层 |
| 大小写 | 表名默认大写 | Linux 下表名**区分大小写**（lower_case_table_names） |
| 常用函数 | `NVL/TO_CHAR/SYSDATE` | `IFNULL/DATE_FORMAT/NOW()` |
| 驱动与方言 | `ojdbc` / OracleDialect | `mysql-connector-j` / MySQLDialect |

### 声明式事务

```java
@Transactional(rollbackFor = Exception.class)   // 显式指定此方法遇到 Exception 时回滚
public void importScores(List<ScoreDTO> list) {
    for (ScoreDTO d : list) {
        // 事务代理模式下，同一对象内部的自调用不会经过代理拦截。
        mapper.upsert(d);
    }
    if (list.size() > 1000) throw new BusinessException(400, "单次最多 1000 条"); // 触发回滚
}
```

事务行为取决于代理方式、事务管理器和数据库能力。常见检查项包括调用是否经过代理、异常是否触发回滚规则、事务是否跨越异步线程，以及目标数据源和存储引擎是否支持事务。

常见传播行为包括 `REQUIRED`（加入现有事务，否则新建）和 `REQUIRES_NEW`（挂起现有事务并新建事务）。只读属性主要用于向事务管理器和底层资源提供只读意图，实际效果取决于实现。

### 参数校验、日志与测试

- **Bean Validation**：`@NotNull/@Size/@Min/@Pattern` 标 DTO，`@Valid` 触发；分组校验（`@Validated(Create.class)`）解决同一 DTO 不同场景。
- **日志**：SLF4J 门面 + Logback 实现；`log.info("导入 {} 条，耗时 {}ms", n, ms)` 占位符替代拼接；MDC 塞 traceId 贯穿异步线程。
- **测试**：`@SpringBootTest` + `MockMvc`（不打真实端口测 HTTP 层）+ `@MockBean` 隔离 Mapper；Testcontainers 跑真 MySQL（Docker 化测试，见第 5 章）。

### MySQL 索引、查询计划与事务读取

InnoDB 常用 B+Tree 索引组织键值，适合多种等值与范围查找。索引能否用于具体查询取决于索引列顺序、表达式、数据类型、统计信息和优化器选择。前导通配符或对列应用函数通常会限制索引利用方式。

```sql
-- 联合索引 (class_no, score)：以下三种能用上 / 用不上
WHERE class_no = '202601' AND score >= 60          -- 用上（最左 + 范围）
WHERE class_no = '202601'                          -- 用上（最左）
WHERE score >= 60                                  -- 用不上（断了最左列）
```

- `EXPLAIN` 看执行计划：`type`（const > ref > range > index > ALL）、`key`、`rows`、是否 `Using filesort/Using temporary`。
- 慢查询分析应从慢查询记录和 `EXPLAIN` 入手，再结合数据分布评估 SQL、索引和表结构。
- InnoDB 使用多版本并发控制（MVCC）支持一致性读。普通一致性读与 `SELECT ... FOR UPDATE` 等锁定读的语义不同；具体快照可见性受隔离级别和事务执行过程影响。


### Redis 数据结构、缓存与分布式锁

Redis 提供内存数据结构、过期策略、持久化和消息流等能力。单条命令的执行具有原子性，但多个命令组成的业务操作需要事务、脚本或其他并发控制。Redis 可用于缓存、计数、集合运算和轻量消息处理，是否用于锁或队列需结合可靠性要求设计。

常见数据类型及用途如下：

| 类型 | 一句话 | 典型场景 |
|---|---|---|
| String | 字符串/整数/JSON | 缓存对象、计数器 `INCR`、分布式锁 |
| Hash | field-value 小表 | 对象字段级更新、购物车 |
| List | 双端队列 | 时间线、`LPUSH+BRPOP` 简单队列 |
| Set | 去重集合 | 共同好友、黑白名单 |
| ZSet | 带分数有序 | 排行榜、延迟队列（score=执行时间戳） |
| Stream | 持久消息流 | 轻量事件溯源（`XADD/XREADGROUP`） |
| Bitmap / HyperLogLog / GEO | 位图 / 基数估算 / 地理位置 | 签到、UV 统计、附近的人 |

Spring Data Redis 提供 `RedisTemplate` 和 `StringRedisTemplate` 等访问接口。缓存设计需考虑不存在数据的重复查询、热点数据失效和大量键同时过期等情况。

```java
// 对不存在的数据可采用短时负缓存，并按需要使用布隆过滤器
String val = ops.get(key);
if (val == null) {
    Student s = mapper.selectById(id);
    ops.set(key, s == null ? "NULL" : toJson(s), s == null ? 60 : 3600, TimeUnit.SECONDS);
}

// 热点数据失效时可考虑互斥重建或逻辑过期等策略
// 互斥策略需要使用唯一令牌并保证释放操作具备原子性
if (val == null) {
    if (ops.setIfAbsent("lock:" + key, "1", 30, TimeUnit.SECONDS)) {
        try { /* 回源 DB，重建缓存 */ }
        finally { /* 使用校验令牌的原子操作释放锁 */ }
    }
}

// 大量缓存键同时过期时，可分散过期时间并保护后端数据源。
```

Spring Cache 提供声明式缓存注解。缓存键、过期策略和失效规则需由应用配置：

```java
@Cacheable(cacheNames = "student", key = "#id")       // 有则取缓存，无则执行方法并回填
@CacheEvict(cacheNames = "student", key = "#student.id")  // 写操作清缓存
public Student get(Long id) { return mapper.selectById(id); }
```

基于代理的缓存注解在自调用等场景中可能不生效。数据库与缓存之间不存在自动的一致性保证，更新顺序、删除失败、并发重建和最终一致性都应纳入设计。

分布式锁需要处理锁归属、租约到期、进程暂停和业务幂等等问题。Redisson 提供相应抽象，但使用时仍需确认锁范围和故障语义：

```java
// Redisson 的锁实现提供租约和释放机制，具体行为取决于调用参数和客户端配置。
RLock lock = redissonClient.getLock("lock:import:2026");
try {
    if (lock.tryLock(0, 30, TimeUnit.SECONDS)) {
        // 同一批体测成绩只允许一个节点导入，防止重复
    }
} finally { if (lock.isHeldByCurrentThread()) lock.unlock(); }
```

### 体测成绩管理案例

案例功能包括成绩导入、学生与班级查询、统计分析、预警、排行榜和访问控制。下面列出主要组件之间的职责关系：

1. 导入流程先校验数据，再在明确的事务边界内写入。大文件处理可拆分为异步任务，并设计任务状态与失败恢复机制。
2. 统计接口可使用数据库聚合语句。应检查查询计划和数据量，避免在循环中重复执行查询。
3. 排行榜可用 Redis 有序集合维护分数和排名，需定义数据更新、重建和过期规则。
4. 预警规则可在导入后执行，结果持久化后再通过站内通知或实时通信推送。
5. 缓存策略应根据数据更新频率、一致性要求和数据库负载制定。

```java
// 按班级查询成绩及学生信息的示例
@Select("SELECT st.class_no, st.name, sc.item, sc.score " +
        "FROM score sc JOIN student st ON st.id = sc.student_id " +
        "WHERE st.class_no = #{classNo} AND st.deleted = 0")
List<ScoreRowVO> selectByClass(String classNo);
```

### 身份认证与访问控制

- **身份认证**确认请求主体，**访问控制**判断主体是否有权执行操作。
- Session 可由服务端保存会话状态。JWT 是一种令牌格式，服务端可验证签名和声明；撤销、密钥轮换、过期时间、客户端存储及权限更新需要单独设计。
- Spring Security 使用过滤器链处理认证与授权。具体过滤器顺序取决于安全配置，JWT 并非所有应用都需要采用的方案。

```java
// 过滤器逻辑示意，令牌验证应交由经过审查的安全库实现
String token = req.getHeader("Authorization");
if (token != null && token.startsWith("Bearer ") && jwtUtil.validate(token)) {
    var user = jwtUtil.parse(token);                 // 解析出 userId/roles
    var auth = new UsernamePasswordAuthenticationToken(user, null, user.authorities());
    SecurityContextHolder.getContext().setAuthentication(auth);   // 后续 @PreAuthorize 可用
}
filterChain.doFilter(req, res);
```

- 方法级授权可使用如 `@PreAuthorize` 的注解，并按项目配置启用。
- 密码应使用专用密码哈希算法保存。还需配置访问来源策略、登录保护、密钥管理和依赖更新流程。

### 本章小结

- Spring 容器管理对象及依赖，Web 分层用于组织接口、业务规则和数据访问。
- 数据访问应明确 SQL、事务边界、索引和异常处理。
- Redis 可承担缓存和数据结构服务，使用时需设计失效、一致性与故障处理策略。
- 单体应用适合许多业务场景。是否拆分服务应根据部署、团队和运行约束评估。


## 微服务与应用部署

微服务将应用拆分为可独立开发、部署或扩展的服务，同时引入远程调用、故障处理、配置管理和数据一致性等问题。拆分前应先明确服务边界与独立部署需求。

### Spring Cloud Alibaba 微服务

拆分评估可考虑模块是否需要独立发布、资源需求是否差异明显、团队是否能够独立负责服务，以及系统能否承担分布式调用和运维成本。

体测系统可按业务边界划分为以下服务：

```
单体 fitness-app
 ├── 网关 gateway            （路由、限流、鉴权、跨域，对外唯一入口）
 ├── 用户中心 user-service    （登录/权限，独立数据表）
 ├── 成绩服务 score-service   （导入/查询，核心读写）
 ├── 统计服务 stats-service   （报表/排行榜，重计算，可独立扩容）
 └── AI 服务 ai-service       （问答/预警解释，模型调用）
```

**核心组件（Spring Cloud Alibaba 与国内生态）**：

| 关注点 | 组件 | 干什么 | 对应单体里的谁 |
|---|---|---|---|
| 注册发现 | Nacos 等注册中心 | 管理服务实例并支持服务发现 | 静态地址配置 |
| 配置管理 | 配置中心 | 管理多环境配置及其更新 | 分散的本地配置 |
| 远程调用 | OpenFeign 等 HTTP 客户端 | 封装服务间请求 | 进程内方法调用 |
| 流量治理 | Sentinel 等组件 | 提供限流、熔断等能力 | 单体内部的资源保护 |
| 分布式事务 | Seata 等方案 | 协调跨服务的数据一致性 | 单数据库事务 |
| 消息传递 | RocketMQ 等消息系统 | 支持异步解耦和消息消费 | 同步调用或进程内队列 |
| 网关 | Spring Cloud Gateway 等 | 统一路由和边缘请求处理 | 应用入口 |

```java
@FeignClient(name = "score-service", fallback = ScoreClientFallback.class)
public interface ScoreClient {
    @GetMapping("/api/scores/{id}")
    Result<ScoreVO> get(@PathVariable("id") Long id);   // 像调本地方法一样调远程
}
```

微服务需要处理跨进程故障、超时、重试、幂等、配置变更和分布式数据一致性。日志、指标和调用链追踪有助于定位问题。组件版本应按各自兼容矩阵统一管理。

**版本对齐（血泪坑）**：Spring Cloud / Spring Cloud Alibaba / Spring Boot 三者的版本关系由 BOM 管理，混用会启动即炸。参考官方 `spring-cloud-alibaba/wiki/版本说明`，选型固定一套组合后再动工。

### Docker、Kubernetes 与 CI/CD

**Docker**：镜像包含应用运行所需的文件系统层，容器是镜像创建的隔离运行环境。容器共享宿主机内核，其隔离能力与配置相关。

```dockerfile
# Dockerfile（多阶段构建：构建与运行分离，产物更小更安全）
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn -q dependency:go-offline
COPY src ./src
RUN mvn -q package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/fitness.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java","-XX:MaxRAMPercentage=75","-jar","app.jar"]
```

```yaml
# docker-compose.yml（本地一键起全栈：应用 + MySQL + Redis）
services:
  app:
    build: .
    ports: ["8080:8080"]
    environment:
      DB_PASSWORD: secret
      REDIS_HOST: redis
    depends_on: [mysql, redis]
  mysql:
    image: mysql:8
    environment:
      MYSQL_ROOT_PASSWORD: secret
      MYSQL_DATABASE: fitness
    volumes: ["mysqldata:/var/lib/mysql"]
  redis:
    image: redis:7
    command: redis-server --appendonly yes
    volumes: ["redisdata:/data"]
volumes: { mysqldata: {}, redisdata: {} }
```

`docker compose up -d` → 全栈启动。常用命令：`docker build -t fitness:1.0 .`、`docker run -p 8080:8080 fitness:1.0`、`docker logs/exec/inspect`。

**Kubernetes** 管理集群中的容器化工作负载。用户声明期望状态，控制器持续协调实际状态。核心对象包括：

- **Pod**：最小调度单元（一个/多个共享网络的容器）；
- **Deployment**：管理 Pod 副本数、滚动更新、回滚；
- **Service**：为一组 Pod 提供稳定虚拟 IP 与负载均衡（ClusterIP/NodePort/LoadBalancer）；
- **Ingress**：HTTP 层路由（域名/路径 → Service），配 TLS；
- **ConfigMap/Secret**：配置与敏感信息外置；
- **StatefulSet + PVC**：有状态服务（MySQL）的正确姿势；
- **HPA**：按 CPU/自定义指标（QPS、队列长度）自动扩缩容。

```yaml
# deployment.yaml 骨架
apiVersion: apps/v1
kind: Deployment
metadata: { name: fitness }
spec:
  replicas: 2
  selector: { matchLabels: { app: fitness } }
  template:
    metadata: { labels: { app: fitness } }
    spec:
      containers:
        - name: app
          image: registry.example.com/fitness:1.0
          ports: [{ containerPort: 8080 }]
          readinessProbe: { httpGet: { path: /actuator/health, port: 8080 }, periodSeconds: 5 }
          livenessProbe:  { httpGet: { path: /actuator/health, port: 8080 }, periodSeconds: 10 }
          resources:
            requests: { memory: "512Mi", cpu: "250m" }   # 调度依据
            limits:   { memory: "1Gi",   cpu: "500m" }
```

`/actuator/health` 此刻兑现价值（见 4.2）。入门路径：本地 `minikube` 或 `kind` 起集群 → `kubectl apply -f k8s/` → `kubectl get pods/logs/describe` 排障。

**持续集成与持续交付**可将代码检查、构建、测试和制品发布组织为自动化流程。部署阶段应管理凭据、环境差异、审批规则和回滚策略。GitOps 工具可根据仓库声明同步目标环境。

```yaml
# .github/workflows/deploy.yml（GitHub Actions；GitLab CI 语法为 .gitlab-ci.yml，Jenkins 用 Jenkinsfile——思想一致）
name: deploy
on: { push: { branches: [main] } }
jobs:
  build-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: "21", cache: maven }
      - run: mvn -B verify                     # 编译+单测+集成测试（Testcontainers 起真 MySQL）
      - run: docker build -t registry.example.com/fitness:${{ github.sha }} .
      - run: docker push registry.example.com/fitness:${{ github.sha }}
      - run: kubectl set image deploy/fitness app=registry.example.com/fitness:${{ github.sha }}
```

流水线可包含质量检查、制品归档、环境晋级和回滚机制。生产凭据应通过受控的密钥管理方式提供，避免写入代码仓库。

### AI 能力集成概述

Spring AI 与 LangChain4j 等库可封装模型调用、向量检索和工具调用。它们降低了应用侧的接入工作量，但依赖版本、模型服务和 API 仍需按项目组合核对。本教程将 AI 集成作为扩展主题，不将其作为 Java 企业级开发的基础环节。

常见能力包括：

- **模型调用**：应用构造请求并处理文本或结构化响应。应设置超时、并发限制和异常处理，并将密钥保存在受控配置中。
- **检索增强生成**：文档经过解析、分段和向量化后存入检索系统。请求到达时先检索相关内容，再将结果交给模型生成回答。引用信息仍需由应用保存和展示，检索本身不能保证回答正确。
- **工具调用**：模型可提出调用应用已注册的函数，应用负责参数校验、权限检查和实际执行。不得将模型输出直接视为可信指令。
- **对话状态**：多轮应用需明确历史记录的保存范围、访问权限和过期策略。

将模型用于成绩分析等场景时，应由数据库提供原始数据，由确定性代码计算关键指标，并对生成内容进行校验。模型输出不应直接决定成绩、权限或其他关键业务结果。


