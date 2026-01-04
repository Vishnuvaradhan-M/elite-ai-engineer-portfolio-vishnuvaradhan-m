export const PROFILE = {
  name: "Vishnuvaradhan M",
  role: "AI Engineer & Data Scientist",
  email: "vishnuvaradhan.m.eng@gmail.com",
  phone: "+91 94447 34812",
  location: "Chennai, India",
  summary: "Driven AI Engineer and Data Scientist with a passion for building high-performance, research-oriented AI solutions. Specialized in Deep Learning, Computer Vision, and scalable Backend systems. Committed to translating complex academic research into production-ready software.",
  socials: {
    github: "https://github.com/Vishnuvaradhan-M",
    linkedin: "https://linkedin.com/in/vishnuvaradhan-m",
  },
  experience: [
    {
      company: "Helyxon",
      role: "AI/ML Engineering Intern",
      period: "2023 - 2024",
      description: "Worked on physiological signal processing and computer vision for medical diagnostics.",
      outcomes: [
        "Optimized CNN-based cardiac monitoring models, improving inference speed by 30%.",
        "Developed custom image processing pipelines for diagnostic scan analysis.",
        "Integrated AI models into a real-time monitoring dashboard using Python and Flask."
      ]
    }
  ],
  projects: [
    {
      title: "Real-time Defect Detection",
      problem: "Identifying manufacturing defects in high-speed assembly lines is prone to human error.",
      approach: "Built a custom YOLOv8-based detection system with TensorRT optimization for edge deployment.",
      stack: ["Python", "PyTorch", "OpenCV", "TensorRT"],
      impact: "Achieved 98.2% mAP with <15ms latency per frame.",
      github: "#"
    },
    {
      title: "Bio-Signal Analysis Suite",
      problem: "Extracting meaningful patterns from noisy ECG/EEG sensor data.",
      approach: "Implemented Wavelet Transform for denoising and LSTM networks for sequence classification.",
      stack: ["SciPy", "TensorFlow", "Matplotlib", "NumPy"],
      impact: "Reduced false-positive alerts by 40% compared to baseline threshold methods.",
      github: "#"
    },
    {
      title: "Semantic Image Search Engine",
      problem: "Traditional keyword-based search fails for complex visual queries.",
      approach: "Utilized CLIP embeddings and FAISS vector database for sub-second similarity retrieval.",
      stack: ["PyTorch", "FAISS", "Docker", "FastAPI"],
      impact: "Scalable to 1M+ images with top-5 recall of 92%.",
      github: "#"
    },
    {
      title: "Distributed Pipeline Orchestrator",
      problem: "Difficulty in managing large-scale data preprocessing for LLM training.",
      approach: "Developed a custom task scheduler with Redis for distributed lock management.",
      stack: ["Go", "Redis", "gRPC", "PostgreSQL"],
      impact: "Reduced data preparation time by 60% through parallel stream processing.",
      github: "#"
    }
  ],
  skills: {
    "ML/DL": ["PyTorch", "TensorFlow", "Keras", "Scikit-Learn", "OpenCV", "YOLO", "LLMs"],
    "Backend/Data": ["Python", "Go", "FastAPI", "PostgreSQL", "Redis", "Docker", "Kubernetes"],
    "Tools": ["Git", "Linux", "MLflow", "WandB", "AWS", "Jupyter"]
  },
  education: [
    {
      school: "Amrita Vishwa Vidyapeetham",
      degree: "B.Tech in Computer Science & Engineering (AI)",
      period: "2021 - 2025",
      location: "Coimbatore, India"
    },
    {
      school: "S.B.O.A School & Junior College",
      degree: "Higher Secondary Education",
      period: "2019 - 2021",
      location: "Chennai, India"
    }
  ]
};