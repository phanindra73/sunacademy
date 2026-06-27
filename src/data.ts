import { AcademicPillar, TriviaQuestion } from './types';

export const ACADEMIC_PILLARS: AcademicPillar[] = [
  {
    id: 'solaris-ai',
    title: 'Solaris AI & Neural Architectures',
    subtitle: 'Deep Learning & Foundation Models',
    description: 'Master the next generation of artificial intelligence. Discover how to architect, train, and optimize massive-scale foundation models on specialized parallel silicon clusters.',
    iconName: 'Cpu',
    curriculum: [
      'Transformer Architecture & Attention Mechanisms',
      'Distributed Model Training (Pipeline & Tensor Parallelism)',
      'Neural Architecture Search (NAS) & Parameter-Efficient Tuning',
      'Reinforcement Learning from Human & AI Feedback (RLHF/RLAIF)',
      'Inference Engine Engineering & FlashAttention Kernels'
    ],
    highlights: [
      'Access to a simulated 10,000-H100 cluster environment',
      'Train a custom 7B parameter vision-language model from scratch',
      'Optimize latency to sub-10ms for state-of-the-art token throughput'
    ],
    durationWeeks: 12,
    level: 'Advanced'
  },
  {
    id: 'helios-hpc',
    title: 'Helios High-Performance Systems',
    subtitle: 'Concurrency, Hardware & Compilers',
    description: 'Push hardware to its absolute limits. Dive deep into concurrent systems, low-latency execution, hardware-software co-design, and building custom compilers.',
    iconName: 'Zap',
    curriculum: [
      'CPU Cache Optimization & Lock-Free Data Structures',
      'Custom Compiler Backends & LLVM Optimization Passes',
      'Linux Kernel Internals, eBPF & Custom System Calls',
      'GPU Programming with CUDA, ROCm & Metal',
      'Deterministic Concurrency & High-Frequency Stream Processing'
    ],
    highlights: [
      'Write a compiler that outputs hand-optimized assembly',
      'Build a real-time order matching engine processing 10M+ events/sec',
      'Implement custom kernel-level ring buffers for zero-copy IPC'
    ],
    durationWeeks: 14,
    level: 'Elite Vanguard'
  },
  {
    id: 'corona-mesh',
    title: 'Corona Distributed Networks',
    subtitle: 'Fault Tolerance & Decentralized Web',
    description: 'Design global-scale software that never sleeps. Learn the protocols and algorithms that power planet-scale mesh networks, consensus, and fault-tolerant architectures.',
    iconName: 'Globe',
    curriculum: [
      'Consensus Protocols (Raft, Paxos, Byzantine Fault Tolerance)',
      'Distributed Hash Tables (DHT) & Peer-to-Peer Topologies',
      'Conflict-Free Replicated Data Types (CRDTs) & Eventual Consistency',
      'Global Service Meshes & High-Availability Traffic Ingress',
      'Cryptography Foundations: Zero-Knowledge Proofs & Multi-Party Compute'
    ],
    highlights: [
      'Build an offline-first collaborative canvas using state-of-the-art CRDTs',
      'Deploy a simulated global network spanning 50 nodes and handle partition events',
      'Implement custom gossip-based network health monitoring systems'
    ],
    durationWeeks: 10,
    level: 'Foundational'
  },
  {
    id: 'raytrace-sim',
    title: 'Raytracing & Simulator Physics',
    subtitle: 'Spatial Mathematics & Rendering Engines',
    description: 'Simulate reality. Build highly detailed physical simulation models, raytracing rendering pipelines, and explore the mathematical foundations of real-time physics.',
    iconName: 'Layers',
    curriculum: [
      'Spatial Data Structures: BVH (Bounding Volume Hierarchies) & Octrees',
      'Ray-Object Intersection Math & Monte Carlo Path Tracing',
      'Fluid Dynamics & Particle Systems on the GPU',
      'Geometric Algebra & Quaternions for 3D Rotations',
      'Subsurface Scattering & Physically Based Rendering (PBR)'
    ],
    highlights: [
      'Write a CPU/GPU path tracer from scratch in C++/Rust styled on WebGL',
      'Implement real-time fluid solvers with Navier-Stokes equations',
      'Create custom shader modules for atmosphere scattering and volumetric fog'
    ],
    durationWeeks: 12,
    level: 'Advanced'
  }
];

export const TRIVIA_QUESTIONS: TriviaQuestion[] = [
  {
    id: 'q1',
    question: 'Which scheduling policy or algorithm is commonly used in distributed systems to balance loads while keeping data locality?',
    options: [
      'Consistent Hashing with Bounded Loads',
      'Round-Robin with Strict Partitioning',
      'First-In First-Out (FIFO)',
      'Static Hash-Modulo Routing'
    ],
    correctIndex: 0,
    explanation: 'Consistent Hashing with Bounded Loads ensures that when nodes are added or removed, only a minimal fraction of keys need to be re-mapped, while capping the maximum load on any individual node.',
    field: 'Distributed Systems'
  },
  {
    id: 'q2',
    question: 'In deep learning training, what is the primary purpose of mixed-precision training (using FP16 or BF16 alongside FP32)?',
    options: [
      'To increase model parameter size without changing performance',
      'To reduce memory footprint and accelerate training speed with specialized tensor cores',
      'To avoid vanishing gradients in deeper network layers',
      'To enforce absolute mathematical precision for scientific computations'
    ],
    correctIndex: 1,
    explanation: 'Mixed-precision training keeps master weights in FP32 but does forward/backward passes in FP16/BF16, cutting GPU memory usage in half and accelerating tensor core computations significantly.',
    field: 'Artificial Intelligence'
  },
  {
    id: 'q3',
    question: 'Which of the following describes the difference between Raft and Paxos consensus algorithms?',
    options: [
      'Raft is leader-based and decomposes consensus into leader election, log replication, and safety; Paxos is traditionally symmetric.',
      'Paxos is only applicable to wireless networks, while Raft is designed for optical fibers.',
      'Raft does not support fault tolerance, whereas Paxos supports up to 100% node failure.',
      'Raft relies on synchronous network clocks, whereas Paxos is fully asynchronous and requires zero communication.'
    ],
    correctIndex: 0,
    explanation: 'Raft was explicitly designed to be more understandable than Paxos, using a strong leader-based paradigm that clearly separates leader election, log replication, and state machine commitments.',
    field: 'Systems Engineering'
  },
  {
    id: 'q4',
    question: 'What is a "B-Tree" or "LSM-Tree" primary trade-off in modern high-performance databases?',
    options: [
      'B-Trees are optimized for write-heavy workloads, whereas LSM-Trees are optimized for random read workloads.',
      'B-Trees offer fast random reads but slower random writes; LSM-Trees offer extremely fast writes but require background compaction.',
      'B-Trees can only run on magnetic tapes, while LSM-Trees are built exclusively for SSDs.',
      'There is no trade-off; B-Trees are superior in all database operations.'
    ],
    correctIndex: 1,
    explanation: 'B-Trees support direct in-place updates making them excellent for low-latency point reads. LSM-Trees append data sequentially in memory/active files, leading to high-speed writes at the cost of read amplification resolved via background compactions.',
    field: 'High Performance Computing'
  }
];
