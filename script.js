const content = {
  zh: {
    nav: {
      projects: "项目",
      awards: "奖项",
      skills: "技能",
      contact: "联系",
    },
    hero: {
      eyebrow: "机器人算法 / 具身智能 / 视频 AI Agent / 控制工程",
      name: "阮章涛",
      role: "面向机器人抓取、VLA 复现、世界模型与视频 AI Agent 的算法实习生候选人。",
      summary:
        "具备机器人系统落地、模仿学习、视觉语言行动模型、视频理解与 Agent 工具开发能力，关注从数据采集、模型训练到真实部署的完整闭环。",
      primaryAction: "查看项目",
      resumeAction: "下载简历",
      panelTitle: "控制工程 · 2026",
      panelText: "求职方向：机器人算法 / 具身智能",
      metricOneValue: "RAG + Agent",
      metricOneLabel: "视频语义理解与工具编排",
      metricTwoValue: "TOEIC 960",
      metricTwoLabel: "学术英语与交流",
      skillPills: ["机器人算法", "VLA 复现", "世界模型", "视频 AI Agent", "控制工程"],
    },
    education: {
      eyebrow: "Education",
      title: "教育背景",
      items: [
        {
          school: "北京航空航天大学",
          logo: "assets/media/buaa-logo.png",
          meta: "控制工程 · 2026.09 至今",
          detail: "聚焦控制工程、机器人算法与具身智能方向。",
        },
        {
          school: "北京化工大学",
          logo: "assets/media/buct-logo.png",
          meta: "测控技术与仪器 · 2022.09 - 2026.06",
          detail:
            "加权平均分 83.68/100，专业排名 14/78；完成自动控制、现代控制、误差检测、嵌入式系统等核心课程。",
        },
      ],
    },
    projects: {
      eyebrow: "Selected Work",
      title: "核心项目",
      subtitle: "按简历叙事拆成“主要内容”和“负责工作”，用真实项目图展示算法链路与硬件落地。",
      items: [
        {
          title: "消防机器人火源检测及灭火决策",
          period: "2024.04 - 2025.10",
          role: "国家级大创项目核心成员",
          tags: ["YOLOv8n", "CBAM", "Bayesian Network", "Risk Reasoning"],
          blocks: [
            {
              title: "主要内容",
              body:
                "提出基于 YOLOv8n 与贝叶斯网络的协同算法，解决复杂火场环境下小目标火源漏检及传统静态决策低效的问题，为消防机器人提供从精准感知到自主决策的智能方案。",
            },
            {
              title: "负责工作",
              body:
                "在 Backbone 中嵌入 CBAM 注意力模块，通过通道与空间维度的双重加权增强小尺寸火焰特征提取能力；构建动态贝叶斯网络风险评估模型，设计火焰面积、置信度、亮度三输入拓扑结构，实现多维风险量化推理。",
            },
          ],
          outcomes: ["2025 年度国家级大创项目", "核心检测算法准确率 98%"],
          media: [
            {
              src: "assets/media/yolov8-visual.png",
              label: "YOLOv8 视觉检测基础",
              fit: "contain",
            },
            {
              src: "assets/media/bayesian-network.jpeg",
              label: "贝叶斯风险推理结构",
              fit: "contain",
            },
            {
              src: "assets/media/fire-detection-cases.png",
              label: "复杂火场检测样例",
              fit: "contain",
            },
          ],
        },
        {
          title: "双臂机器人分层抓取项目",
          period: "2026.01 - 2026.03",
          role: "杭州骅羲智能科技有限公司 · 机器人算法实习生",
          tags: ["RGB-D", "VLM API", "GraspNet", "MoveIt", "RealMan RM65"],
          blocks: [
            {
              title: "主要内容",
              body:
                "面向双臂机器人抓取任务，完成传统分层控制链路，将自然语言指令、视觉感知、工作区域理解、抓取姿态规划与机械臂执行串成可运行系统。",
            },
            {
              title: "负责工作",
              body:
                "负责用户语音/文本指令解析、RGB-D 采集与存储、VLM API 生成工作区域掩码、GraspNet 输出 6DoF 抓取姿态、坐标系标定与转换，并对接 MoveIt 和运动控制服务；同时完成松灵底盘、SO101、RealMan RM65 等硬件接入与调试。",
            },
          ],
          outcomes: ["完成分层抓取链路落地", "接入多型号机器人硬件"],
          media: [
            {
              src: "assets/media/service-robot.jpeg",
              label: "松灵移动机器人平台",
            },
            {
              src: "assets/media/grasp-system-pipeline.png",
              label: "分层控制抓取链路",
              fit: "contain",
            },
            {
              src: "assets/media/ego-data-capture.png",
              label: "真实抓取与感知场景",
            },
          ],
        },
        {
          title: "基于 LeRobot 的 VLA 模型复现",
          period: "2026.01 - 2026.03",
          role: "杭州骅羲智能科技有限公司 · 机器人算法实习生",
          tags: ["LeRobot", "OpenPI", "Pi0.5", "LoRA", "Hardware Inference"],
          blocks: [
            {
              title: "主要内容",
              body:
                "基于 LeRobot 与 OpenPI 复现前沿 VLA 模型，覆盖数据采集、模型训练、微调和硬件推理，验证视觉语言行动模型在真实机械臂任务中的落地路径。",
            },
            {
              title: "负责工作",
              body:
                "主导从数据采集、模型训练到硬件推理的完整闭环，复现 Pi0.5 等模型；基于 OpenPI 框架使用 LoRA 微调技术，有效降低训练中的显存需求，并将训练结果接入真实机械臂链路进行验证。",
            },
          ],
          outcomes: ["复现 LeRobot / OpenPI 模型链路", "完成训练到硬件推理闭环"],
          media: [
            {
              src: "assets/media/robot-arm-lab.png",
              label: "VLA 数据采集与机械臂现场",
            },
            {
              src: "assets/media/vla-framework.png",
              label: "基于 LeRobot 的 VLA 模型复现与硬件评估",
              fit: "contain",
            },
          ],
        },
        {
          title: "PNDbotics 半人形机器人遥操作与 Ego 数据",
          period: "2026.04 - 2026.06",
          role: "清华大学自动化系 · 科研实习生",
          tags: ["Meta Quest 3", "PNDbotics", "Ego Data", "SAM", "ACT / DP"],
          blocks: [
            {
              title: "主要内容",
              body:
                "围绕 PNDbotics 半人形机器人开展遥操作数据采集与人类第一视角演示数据构建，目标是让人类示范数据与真机数据在视觉分布上对齐，支撑后续模仿学习训练。",
            },
            {
              title: "负责工作",
              body:
                "使用 Meta Quest 3 遥操作 PNDbotics 半人形机器人采集数据并复现 beingbeyond h0.5；使用 AR 眼镜采集 ego 操作视频，基于 H2R 手部姿态估计，并通过 SAM + inpainting 将人手替换为渲染机械臂，将处理后的 ego 数据与真机数据按不同比例混合，在 ACT / DP 框架下进行后训练实验。",
            },
          ],
          outcomes: ["完成遥操作采集流程", "构建 ego 与真机混合训练数据"],
          media: [
            {
              src: "assets/media/humanoid-teleop.png",
              label: "遥操作采集数据",
            },
            {
              src: "assets/media/humanoid-closeup.png",
              label: "PNDbotics 半人形机器人",
            },
          ],
        },
        {
          title: "FastWAM 与 LeHome 叠衣任务",
          period: "2026.04 - 2026.06",
          role: "清华大学自动化系 · 科研实习生",
          tags: ["FastWAM", "LeHome", "SO101", "real2sim2real"],
          blocks: [
            {
              title: "主要内容",
              body:
                "基于 FastWAM 探索可变物体操作策略学习，通过未来物理特权监督增强 world latent 表征，并在 LeHome 叠衣任务上建立数据、训练与评估基线。",
            },
            {
              title: "负责工作",
              body:
                "围绕叠衣任务整理数据链路、训练配置与评估基线，完成 real2sim2real 实验闭环，并将策略部署到 SO101 机械臂真机上验证。",
            },
          ],
          outcomes: ["建立 LeHome 叠衣任务基线", "完成 SO101 真机部署验证"],
          media: [
            {
              src: "assets/media/fastwam-framework.png",
              label: "FastWAM 特权监督框架",
              fit: "contain",
            },
            {
              src: "assets/media/folding-task.png",
              label: "LeHome 叠衣任务",
            },
            {
              src: "assets/media/lerobot-vla-map.png",
              label: "LeHome 数据与模型训练流程",
              fit: "contain",
            },
          ],
        },
        {
          title: "轻象工业多模态知识理解系统",
          period: "2026.07 - 2026.08",
          role: "杭州轻象科技有限公司 · 算法实习生",
          tags: ["EfficientGEBD", "VLM", "OCR", "RAG", "Agent Tools", "SOP"],
          blocks: [
            {
              title: "主要内容",
              body:
                "面向工业场景的多模态知识理解系统，将操作视频与 SOP 文档转化为带时间戳、可检索、可溯源的结构化流程，服务于 RAG 与智能 Agent。",
            },
            {
              title: "负责工作",
              body:
                "负责视频语义切分与 Agent 工具开发。基于 EfficientGEBD 检测帧间视觉变化，再结合 VLM 提取动作、对象和状态语义，将视觉边界转化为真实操作事件，并封装 OCR、视频理解和时间戳定位等 Tools。",
            },
          ],
          outcomes: ["构建带时间戳的结构化流程", "封装 OCR / 视频理解 / 时间戳定位工具"],
          media: [
            {
              src: "assets/media/qingxiang-video-agent-review.png",
              label: "视频语义切分与时间戳审核工具",
              fit: "contain",
            },
          ],
        },
      ],
    },
    skills: {
      eyebrow: "Console",
      title: "技术栈命令行",
      subtitle: "点击命令查看对应技能说明。",
      windowTitle: "命令行",
      help: "可用命令：传统控制、ros2、vla、wam、yolov8、卡尔曼滤波与多传感器融合",
      commands: [
        {
          key: "traditional-control",
          command: "传统控制",
          title: "传统控制",
          lines: ["自动控制原理、现代控制理论基础扎实。", "能将 PID、状态空间、误差分析和执行器约束落到机器人控制链路里。"],
        },
        {
          key: "ros2",
          command: "ros2",
          title: "ROS2 / 机器人系统",
          lines: ["熟悉机器人感知、规划、控制服务之间的工程接口。", "能处理坐标系标定/转换、MoveIt 路径规划和真实硬件联调。"],
        },
        {
          key: "vla",
          command: "vla",
          title: "VLA / 模仿学习",
          lines: ["基于 LeRobot / OpenPI 复现 Pi0.5 等 VLA 模型。", "覆盖数据采集、模型训练、LoRA 微调到硬件推理闭环。"],
        },
        {
          key: "wam",
          command: "wam",
          title: "WAM / 世界模型",
          lines: ["基于 FastWAM 探索可变物体操作策略学习。", "使用未来物理特权监督增强 world latent 表征，并在 LeHome 任务上搭建训练与评估基线。"],
        },
        {
          key: "yolov8",
          command: "yolov8",
          title: "YOLOv8 / 视觉检测",
          lines: ["使用 YOLOv8n 进行轻量化目标检测与视觉感知实验。", "熟悉检测模型数据标注、训练、推理部署和注意力模块改造。"],
        },
        {
          key: "kalman-fusion",
          command: "卡尔曼滤波与多传感器融合",
          title: "卡尔曼滤波与多传感器融合",
          lines: ["具备误差检测与数据处理、多传感器信息融合的课程和工程基础。", "适合接入机器人状态估计、传感器标定、RGB-D/位姿数据融合等任务。"],
        },
      ],
    },
    awards: {
      eyebrow: "Awards",
      title: "获奖情况",
      items: [
        {
          title: "2025 年度国家级大创项目",
          detail: "国家级大学生创新创业训练计划立项",
          date: "2025",
        },
        {
          title: "全国第十七届大学生数学竞赛",
          detail: "省部级三等奖",
          date: "2025",
        },
        {
          title: "中国国际大学生创新大赛（北京赛区）",
          detail: "省部级三等奖",
          date: "2024",
        },
        {
          title: "美国大学生数学竞赛",
          detail: "Successful Participant",
          date: "2023",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "保持联系",
      summary: "欢迎交流机器人算法、具身智能、控制工程和科研实习机会。",
      emailLabel: "邮箱",
      phoneLabel: "电话",
      resumeLabel: "下载 PDF 简历",
      giteeLabel: "Gitee 主页",
      giteeUrl: "https://gitee.com/ysxooh",
      email: "2439161382@qq.com",
      phone: "18358122983",
    },
    footer: {
      line: "Built as a static bilingual portfolio from resume and project materials.",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      awards: "Awards",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Robotics Algorithms / Embodied AI / Video AI Agent / Control Engineering",
      name: "Ruan Zhangtao",
      role: "Robotics algorithm intern candidate focused on robotic grasping, VLA reproduction, world models, and video AI agents.",
      summary:
        "I work across robot system integration, imitation learning, vision-language-action models, video understanding, and agent-tool development, with an emphasis on full loops from data collection and training to real deployment.",
      primaryAction: "View projects",
      resumeAction: "Download resume",
      panelTitle: "Control Engineering · 2026",
      panelText: "Target roles: Robotics Algorithms / Embodied AI",
      metricOneValue: "RAG + Agent",
      metricOneLabel: "video semantic understanding and tool orchestration",
      metricTwoValue: "TOEIC 960",
      metricTwoLabel: "academic English and communication",
      skillPills: ["Robotics Algorithms", "VLA Reproduction", "World Models", "Video AI Agent", "Control Engineering"],
    },
    education: {
      eyebrow: "Education",
      title: "Education",
      items: [
        {
          school: "Beihang University",
          logo: "assets/media/buaa-logo.png",
          meta: "Control Engineering · 2026.09 - Present",
          detail: "Graduate study focused on control engineering, robotics algorithms, and embodied intelligence.",
        },
        {
          school: "Beijing University of Chemical Technology",
          logo: "assets/media/buct-logo.png",
          meta: "Measurement & Control Technology and Instrumentation · 2022.09 - 2026.06",
          detail:
            "Weighted average 83.68/100, ranked 14/78. Core coursework includes automatic control, modern control, error detection, embedded systems, C, and Python.",
        },
      ],
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Selected Projects",
      subtitle: "Resume-style project stories with real materials, focused on objectives, ownership, and hardware evidence.",
      items: [
        {
          title: "Fire-Source Detection and Extinguishing Decision System",
          period: "2024.04 - 2025.10",
          role: "Core member, national innovation project",
          tags: ["YOLOv8n", "CBAM", "Bayesian Network", "Risk Reasoning"],
          blocks: [
            {
              title: "Main Scope",
              body:
                "Proposed a YOLOv8n and Bayesian-network collaborative algorithm to reduce missed small fire detections and improve static decision making in complex fire scenes, giving the firefighting robot a pipeline from accurate perception to autonomous risk reasoning.",
            },
            {
              title: "My Work",
              body:
                "Embedded CBAM into the backbone to strengthen small flame feature extraction across channel and spatial dimensions; built a dynamic Bayesian risk model with flame area, confidence, and brightness as inputs for multi-factor risk inference.",
            },
          ],
          outcomes: ["2025 national innovation project", "98% core detection accuracy"],
          media: [
            {
              src: "assets/media/yolov8-visual.png",
              label: "YOLOv8 visual detection base",
              fit: "contain",
            },
            {
              src: "assets/media/bayesian-network.jpeg",
              label: "Bayesian risk reasoning graph",
              fit: "contain",
            },
            {
              src: "assets/media/fire-detection-cases.png",
              label: "Complex fire-scene samples",
              fit: "contain",
            },
          ],
        },
        {
          title: "Layered Dual-Arm Robotic Grasping",
          period: "2026.01 - 2026.03",
          role: "Robotics algorithm intern, Huxi Intelligence",
          tags: ["RGB-D", "VLM API", "GraspNet", "MoveIt", "RealMan RM65"],
          blocks: [
            {
              title: "Main Scope",
              body:
                "Built a traditional layered-control grasping workflow for dual-arm robotic tasks, connecting natural-language instructions, visual perception, workspace understanding, grasp-pose planning, and robot-arm execution.",
            },
            {
              title: "My Work",
              body:
                "Handled instruction parsing, RGB-D capture and storage, VLM API workspace-mask generation, GraspNet 6DoF grasp planning, coordinate calibration and conversion, MoveIt integration, and motion-service execution; also connected and debugged hardware including AgileX mobile base, SO101, and RealMan RM65.",
            },
          ],
          outcomes: ["Layered grasping pipeline deployed", "Multi-robot hardware integration"],
          media: [
            {
              src: "assets/media/service-robot.jpeg",
              label: "AgileX mobile robot platform",
            },
            {
              src: "assets/media/grasp-system-pipeline.png",
              label: "Layered grasping pipeline",
              fit: "contain",
            },
            {
              src: "assets/media/ego-data-capture.png",
              label: "Real grasping and perception scene",
            },
          ],
        },
        {
          title: "LeRobot-Based VLA Model Reproduction",
          period: "2026.01 - 2026.03",
          role: "Robotics algorithm intern, Huxi Intelligence",
          tags: ["LeRobot", "OpenPI", "Pi0.5", "LoRA", "Hardware Inference"],
          blocks: [
            {
              title: "Main Scope",
              body:
                "Reproduced frontier VLA models with LeRobot and OpenPI, covering data collection, model training, fine-tuning, and hardware inference to validate deployment paths on real robot arms.",
            },
            {
              title: "My Work",
              body:
                "Led the full loop from data collection and training to hardware inference, reproduced Pi0.5-style models, used LoRA fine-tuning in OpenPI to reduce memory requirements, and connected the trained policy back to the real robot-arm workflow.",
            },
          ],
          outcomes: ["LeRobot / OpenPI workflow reproduced", "Training-to-hardware inference loop completed"],
          media: [
            {
              src: "assets/media/robot-arm-lab.png",
              label: "VLA data collection and robot-arm setup",
            },
            {
              src: "assets/media/vla-framework.png",
              label: "LeRobot VLA reproduction and hardware evaluation",
              fit: "contain",
            },
          ],
        },
        {
          title: "PNDbotics Teleoperation and Ego Data",
          period: "2026.04 - 2026.06",
          role: "Research intern, Tsinghua Automation",
          tags: ["Meta Quest 3", "PNDbotics", "Ego Data", "SAM", "ACT / DP"],
          blocks: [
            {
              title: "Main Scope",
              body:
                "Built teleoperation data and first-person human demonstration data for PNDbotics humanoid experiments, aiming to align human ego demonstrations with real-robot visual distribution for imitation-learning training.",
            },
            {
              title: "My Work",
              body:
                "Used Meta Quest 3 to teleoperate the PNDbotics robot and reproduced beingbeyond h0.5; collected ego videos with AR glasses, estimated hand poses with H2R, replaced human hands with rendered robot arms using SAM and inpainting, then mixed ego and real-robot data for ACT / DP post-training experiments.",
            },
          ],
          outcomes: ["Teleoperation data pipeline", "Mixed ego and real-robot training data"],
          media: [
            {
              src: "assets/media/humanoid-teleop.png",
              label: "Teleoperation data collection",
            },
            {
              src: "assets/media/humanoid-closeup.png",
              label: "PNDbotics humanoid platform",
            },
          ],
        },
        {
          title: "FastWAM and LeHome Folding Task",
          period: "2026.04 - 2026.06",
          role: "Research intern, Tsinghua Automation",
          tags: ["FastWAM", "LeHome", "SO101", "real2sim2real"],
          blocks: [
            {
              title: "Main Scope",
              body:
                "Explored deformable-object manipulation with FastWAM, using future physical privileged supervision to strengthen world-latent representations, and built a baseline for LeHome folding.",
            },
            {
              title: "My Work",
              body:
                "Organized the data, training, and evaluation workflow for the folding task, completed the real2sim2real loop, and deployed the policy on a SO101 robot arm for real-world validation.",
            },
          ],
          outcomes: ["LeHome folding baseline", "SO101 real-robot deployment"],
          media: [
            {
              src: "assets/media/fastwam-framework.png",
              label: "FastWAM privileged-supervision framework",
              fit: "contain",
            },
            {
              src: "assets/media/folding-task.png",
              label: "LeHome folding task",
            },
            {
              src: "assets/media/lerobot-vla-map.png",
              label: "LeHome data and model-training workflow",
              fit: "contain",
            },
          ],
        },
        {
          title: "Qingxiang Multimodal Knowledge Understanding System",
          period: "2026.07 - 2026.08",
          role: "Algorithm intern, Hangzhou Qingxiang Technology",
          tags: ["EfficientGEBD", "VLM", "OCR", "RAG", "Agent Tools", "SOP"],
          blocks: [
            {
              title: "Main Scope",
              body:
                "Built a multimodal knowledge-understanding system for industrial workflows, converting operation videos and SOP documents into timestamped, searchable, and traceable structured procedures for RAG and intelligent agents.",
            },
            {
              title: "My Work",
              body:
                "Handled video semantic segmentation and agent-tool development. Used EfficientGEBD to detect inter-frame visual changes, combined VLM outputs to extract action, object, and state semantics, converted visual boundaries into real operation events, and wrapped OCR, video understanding, and timestamp-location tools.",
            },
          ],
          outcomes: ["Timestamped structured workflow extraction", "OCR / video understanding / timestamp tools"],
          media: [
            {
              src: "assets/media/qingxiang-video-agent-review.png",
              label: "Video semantic segmentation and timestamp review tool",
              fit: "contain",
            },
          ],
        },
      ],
    },
    skills: {
      eyebrow: "Console",
      title: "Skill Console",
      subtitle: "Click a command to inspect the matching skill track.",
      windowTitle: "Command Line",
      help: "Available commands: traditional control, ros2, vla, wam, yolov8, kalman fusion",
      commands: [
        {
          key: "traditional-control",
          command: "traditional control",
          title: "Traditional Control",
          lines: ["Solid background in automatic control and modern control theory.", "Able to connect PID, state-space thinking, error analysis, and actuator constraints to robot-control workflows."],
        },
        {
          key: "ros2",
          command: "ros2",
          title: "ROS2 / Robotic Systems",
          lines: ["Comfortable with perception-planning-control interfaces in robot systems.", "Experience with coordinate calibration, coordinate transforms, MoveIt planning, and real-hardware integration."],
        },
        {
          key: "vla",
          command: "vla",
          title: "VLA / Imitation Learning",
          lines: ["Reproduced Pi0.5-style VLA models with LeRobot and OpenPI.", "Covered data collection, model training, LoRA fine-tuning, and hardware inference."],
        },
        {
          key: "wam",
          command: "wam",
          title: "WAM / World Models",
          lines: ["Explored deformable-object manipulation with FastWAM.", "Used future physical privileged supervision to strengthen world-latent representations and built LeHome training/evaluation baselines."],
        },
        {
          key: "yolov8",
          command: "yolov8",
          title: "YOLOv8 / Vision Detection",
          lines: ["Used YOLOv8n for lightweight object detection and visual perception experiments.", "Familiar with annotation, training, inference deployment, and attention-module modification for detection models."],
        },
        {
          key: "kalman-fusion",
          command: "kalman fusion",
          title: "Kalman Filtering and Multi-Sensor Fusion",
          lines: ["Built foundation through error detection, data processing, and sensor-related coursework.", "Ready for robot state estimation, sensor calibration, and RGB-D / pose-data fusion tasks."],
        },
      ],
    },
    awards: {
      eyebrow: "Awards",
      title: "Awards and Outcomes",
      items: [
        {
          title: "2025 National Innovation Project",
          detail: "National Undergraduate Innovation and Entrepreneurship Training Program",
          date: "2025",
        },
        {
          title: "17th Chinese Mathematics Competition",
          detail: "Provincial/ministerial third prize",
          date: "2025",
        },
        {
          title: "China International College Students' Innovation Competition, Beijing",
          detail: "Provincial/ministerial third prize",
          date: "2024",
        },
        {
          title: "Mathematical Contest in Modeling",
          detail: "Successful Participant award",
          date: "2023",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's connect",
      summary: "Open to conversations around robotics algorithms, embodied intelligence, control engineering, and research internship opportunities.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      resumeLabel: "Download PDF resume",
      giteeLabel: "Gitee profile",
      giteeUrl: "https://gitee.com/ysxooh",
      email: "2439161382@qq.com",
      phone: "18358122983",
    },
    footer: {
      line: "Built as a static bilingual portfolio from resume and project materials.",
    },
  },
};

const state = {
  lang: localStorage.getItem("portfolio-lang") || "zh",
  activeSkill: "help",
};

function t(path) {
  return path.split(".").reduce((value, key) => value?.[key], content[state.lang]) ?? "";
}

function setTextBindings() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
}

function createTag(label) {
  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = label;
  return tag;
}

function renderContact() {
  const contact = content[state.lang].contact;
  const heroContact = document.querySelector("#hero-contact");
  const contactActions = document.querySelector("#contact-actions");
  heroContact.replaceChildren();
  contactActions.replaceChildren();

  [
    `${contact.emailLabel}: ${contact.email}`,
    `${contact.phoneLabel}: ${contact.phone}`,
  ].forEach((item) => {
    const pill = document.createElement("span");
    pill.className = "contact-pill";
    pill.textContent = item;
    heroContact.append(pill);
  });

  const email = document.createElement("a");
  email.className = "contact-link primary";
  email.href = `mailto:${contact.email}`;
  email.textContent = contact.email;

  const phone = document.createElement("a");
  phone.className = "contact-link";
  phone.href = `tel:${contact.phone}`;
  phone.textContent = contact.phone;

  const resume = document.createElement("a");
  resume.className = "contact-link";
  resume.href = "assets/docs/resume-ruan-zhangtao.pdf";
  resume.download = "";
  resume.textContent = contact.resumeLabel;

  const gitee = document.createElement("a");
  gitee.className = "contact-link";
  gitee.href = contact.giteeUrl;
  gitee.target = "_blank";
  gitee.rel = "noopener noreferrer";
  gitee.textContent = contact.giteeLabel;

  contactActions.append(email, phone, resume, gitee);
}

function renderHeroPills() {
  const pills = document.querySelector("#hero-skill-pills");
  pills.replaceChildren();
  content[state.lang].hero.skillPills.forEach((label) => {
    pills.append(createTag(label));
  });
}

function renderEducation() {
  const grid = document.querySelector("#education-grid");
  grid.replaceChildren();

  content[state.lang].education.items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "education-card";
    card.innerHTML = `
      <img src="${item.logo}" alt="" loading="lazy">
      <div>
        <h3>${item.school}</h3>
        <p><strong>${item.meta}</strong></p>
        <p>${item.detail}</p>
      </div>
    `;
    grid.append(card);
  });
}

function createMediaTile(media) {
  const tile = document.createElement("figure");
  tile.className = `media-tile ${media.fit === "contain" ? "contain" : ""}`;

  if (media.src.endsWith(".mp4")) {
    const video = document.createElement("video");
    video.src = media.src;
    video.controls = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";
    tile.append(video);
  } else {
    const img = document.createElement("img");
    img.src = media.src;
    img.alt = media.label;
    img.loading = "lazy";
    tile.append(img);
  }

  const caption = document.createElement("figcaption");
  caption.className = "media-label";
  caption.textContent = media.label;
  tile.append(caption);
  return tile;
}

function renderProjects() {
  const grid = document.querySelector("#project-grid");
  grid.replaceChildren();

  content[state.lang].projects.items.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const copy = document.createElement("div");
    copy.className = "project-copy";

    const meta = document.createElement("div");
    meta.className = "project-meta";
    [project.period, project.role, ...project.tags].forEach((label) => meta.append(createTag(label)));

    const title = document.createElement("h3");
    title.textContent = project.title;

    const body = document.createElement("div");
    body.className = "project-body-grid";
    project.blocks.forEach((block) => {
      const section = document.createElement("section");
      section.className = "project-info-block";
      const heading = document.createElement("h4");
      heading.textContent = block.title;
      const paragraph = document.createElement("p");
      paragraph.textContent = block.body;
      section.append(heading, paragraph);
      body.append(section);
    });

    const outcomes = document.createElement("div");
    outcomes.className = "project-outcomes";
    project.outcomes.forEach((item) => outcomes.append(createTag(item)));

    copy.append(meta, title, body, outcomes);

    card.append(copy);

    if (project.media?.length) {
      const media = document.createElement("div");
      media.className = `project-media-grid media-count-${project.media.length}`;
      project.media.forEach((item) => media.append(createMediaTile(item)));
      card.append(media);
    }

    grid.append(card);
  });
}

function renderSkills() {
  const skills = content[state.lang].skills;
  const commandText = document.querySelector("#terminal-command");
  const output = document.querySelector("#terminal-output");
  const commandGrid = document.querySelector("#skill-command-grid");

  commandGrid.replaceChildren();
  output.replaceChildren();

  const active = skills.commands.find((item) => item.key === state.activeSkill);
  const current = active ?? null;

  commandText.textContent = current ? current.command : "help";

  if (current) {
    const title = document.createElement("h3");
    title.textContent = current.title;
    output.append(title);
    current.lines.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      output.append(p);
    });
  } else {
    const p = document.createElement("p");
    p.textContent = skills.help;
    output.append(p);
  }

  const help = document.createElement("button");
  help.type = "button";
  help.dataset.command = "help";
  help.className = `terminal-command ${state.activeSkill === "help" ? "is-active" : ""}`;
  help.textContent = "help";
  help.addEventListener("click", () => {
    state.activeSkill = "help";
    renderSkills();
  });
  commandGrid.append(help);

  skills.commands.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.command = item.key;
    button.className = `terminal-command ${state.activeSkill === item.key ? "is-active" : ""}`;
    button.textContent = item.command;
    button.addEventListener("click", () => {
      state.activeSkill = item.key;
      renderSkills();
    });
    commandGrid.append(button);
  });
}

function renderAwards() {
  const list = document.querySelector("#awards-list");
  list.className = "awards-list";
  list.replaceChildren();

  content[state.lang].awards.items.forEach((item) => {
    const row = document.createElement("article");
    row.className = "award-item";
    row.innerHTML = `<strong>${item.title}</strong><span>${item.detail}</span><em>${item.date}</em>`;
    list.append(row);
  });
}

function render() {
  setTextBindings();
  renderContact();
  renderHeroPills();
  renderEducation();
  renderProjects();
  renderSkills();
  renderAwards();
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === state.lang);
  });
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    state.lang = button.dataset.lang;
    localStorage.setItem("portfolio-lang", state.lang);
    render();
  });
});

render();
